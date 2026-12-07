'use server'

import { and, eq, sql } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db } from '@/lib/db'
import { rateLimit } from '@/lib/cache'
import { requireCommunityAdmin } from '@/lib/community/access'
import { communityMembers, communityLists, communityListMembers, communityPrograms, communityInvites, communityPosts, communityQuestions, communitySubmissions, communityAudit } from '@/lib/community/schema'
import { uuid, programInput, listInput, postInput, todayBrazil, httpsUrl } from '@/lib/community/validation'

const base = '/administracao/comunidade'
function refresh() { revalidatePath(base, 'layout'); revalidatePath('/comunidade', 'layout') }
async function admin() {
  const identity = await requireCommunityAdmin()
  if (!(await rateLimit(`community-admin:${identity.userId}`)).success) redirect(`${base}?erro=limite`)
  return identity
}
async function audit(userId: string, action: string, entityId: string) { await db.insert(communityAudit).values({ actorId: userId, action, entityId }) }
function ids(form: FormData) { return z.array(uuid).min(1).max(200).safeParse([...new Set(form.getAll('memberIds'))]) }

export async function reviewCommunityMember(form: FormData) {
  const identity = await admin()
  const parsed = z.object({ memberId: uuid, status: z.enum(['pending', 'approved', 'paused', 'declined']), feedback: z.string().trim().max(2000), internalNotes: z.string().trim().max(5000), tags: z.string().trim().max(500) }).safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect(`${base}?erro=dados`)
  const { memberId, tags, ...values } = parsed.data
  const updated = await db.update(communityMembers).set({ ...values, tags: [...new Set(tags.split(',').map(t => t.trim()).filter(Boolean))].slice(0, 12), reviewedBy: identity.userId, reviewedAt: new Date(), updatedAt: new Date() }).where(and(eq(communityMembers.id, memberId), sql`${communityMembers.status} <> 'withdrawn'`)).returning({ id: communityMembers.id })
  if (!updated.length) redirect(`${base}?erro=indisponivel`)
  await audit(identity.userId, `member:${values.status}`, memberId)
  refresh()
  redirect(`${base}/pessoas/${memberId}?ok=revisao`)
}

export async function createCommunityList(form: FormData) {
  const identity = await admin()
  const parsed = listInput.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect(`${base}?erro=dados`)
  const [list] = await db.insert(communityLists).values({ ...parsed.data, createdBy: identity.userId }).returning({ id: communityLists.id })
  refresh()
  redirect(`${base}?list=${list!.id}&ok=lista`)
}

export async function addMembersToList(form: FormData) {
  const identity = await admin()
  const listId = uuid.safeParse(form.get('listId')), members = ids(form)
  if (!listId.success || !members.success) redirect(`${base}?erro=selecao`)
  await db.execute(sql`INSERT INTO community_list_members (list_id,member_id)
    SELECT l.id,m.id FROM community_lists l CROSS JOIN community_members m
    WHERE l.id = ${listId.data}::uuid AND m.id IN (${sql.join(members.data.map(id => sql`${id}::uuid`), sql`, `)}) AND m.status <> 'withdrawn'
    ON CONFLICT (list_id,member_id) DO NOTHING`)
  await audit(identity.userId, 'list:add_members', listId.data)
  refresh()
  redirect(`${base}?list=${listId.data}&ok=adicionados`)
}

export async function removeMemberFromList(form: FormData) {
  await admin()
  const listId = uuid.safeParse(form.get('listId')), memberId = uuid.safeParse(form.get('memberId'))
  if (!listId.success || !memberId.success) redirect(base)
  await db.delete(communityListMembers).where(and(eq(communityListMembers.listId, listId.data), eq(communityListMembers.memberId, memberId.data)))
  refresh()
  redirect(`${base}?list=${listId.data}&ok=removido`)
}

export type ProgramState = { error?: string }
export async function saveCommunityProgram(_previous: ProgramState, form: FormData): Promise<ProgramState> {
  const identity = await admin()
  const parsed = programInput.safeParse({ ...Object.fromEntries(form), niches: form.getAll('niches'), platforms: form.getAll('platforms') })
  const existing = form.get('programId')
  if (!parsed.success || parsed.data.deadline < todayBrazil()) return { error: 'Confira os campos. Informe as condições completas, ao menos um nicho e uma rede, links HTTPS e um prazo a partir de hoje.' }
  if (existing) {
    const id = uuid.safeParse(existing)
    if (!id.success) redirect(`${base}/oportunidades?erro=dados`)
    const updated = await db.update(communityPrograms).set({ ...parsed.data, updatedAt: new Date() }).where(and(eq(communityPrograms.id, id.data), eq(communityPrograms.status, 'draft'))).returning({ id: communityPrograms.id })
    if (!updated.length) redirect(`${base}/oportunidades?erro=publicada`)
    refresh(); redirect(`${base}/oportunidades/${id.data}?ok=salvo`)
  }
  const [program] = await db.insert(communityPrograms).values({ ...parsed.data, createdBy: identity.userId }).returning({ id: communityPrograms.id })
  refresh(); redirect(`${base}/oportunidades/${program!.id}?ok=rascunho`)
}

export async function updateCommunityInvite(form: FormData) {
  const identity = await admin()
  const input = z.object({ inviteId: uuid, programId: uuid, affiliateUrl: httpsUrl, trackingUrl: httpsUrl, operationalNotes: z.string().trim().max(2000), sampleStage: z.enum(['not_required','preparing','shipped','received']) }).safeParse(Object.fromEntries(form))
  if (!input.success) redirect(`${base}/oportunidades?erro=dados`)
  const { inviteId, programId, ...values } = input.data
  const updated = await db.update(communityInvites).set(values).where(and(eq(communityInvites.id, inviteId), eq(communityInvites.programId, programId), eq(communityInvites.status, 'accepted'))).returning({ id: communityInvites.id })
  if (!updated.length) redirect(`${base}/oportunidades/${programId}?erro=indisponivel`)
  await audit(identity.userId, 'invite:operations', inviteId)
  refresh(); redirect(`${base}/oportunidades/${programId}?ok=salvo`)
}

export async function changeCommunityProgramStatus(form: FormData) {
  const identity = await admin()
  const id = uuid.safeParse(form.get('programId')), decision = z.enum(['open','closed']).safeParse(form.get('status'))
  if (!id.success || !decision.success) redirect(`${base}/oportunidades?erro=dados`)
  const result = await db.update(communityPrograms).set({ status: decision.data, updatedAt: new Date() }).where(and(eq(communityPrograms.id, id.data), decision.data === 'open' ? and(eq(communityPrograms.status, 'draft'), sql`${communityPrograms.deadline} >= ${todayBrazil()}`) : eq(communityPrograms.status, 'open'))).returning({ id: communityPrograms.id })
  if (!result.length) redirect(`${base}/oportunidades/${id.data}?erro=indisponivel`)
  await audit(identity.userId, `program:${decision.data}`, id.data)
  refresh(); redirect(`${base}/oportunidades/${id.data}?ok=status`)
}

export async function inviteCommunityMembers(form: FormData) {
  const identity = await admin()
  const id = uuid.safeParse(form.get('programId')), listId = uuid.safeParse(form.get('listId')), members = ids(form)
  if (!id.success || (!listId.success && !members.success)) redirect(`${base}/oportunidades?erro=selecao`)
  const filter = members.success
    ? sql`m.id IN (${sql.join(members.data.map(id => sql`${id}::uuid`), sql`, `)})`
    : sql`EXISTS (SELECT 1 FROM community_list_members lm WHERE lm.list_id = ${listId.success ? listId.data : ''}::uuid AND lm.member_id = m.id)`
  const result = await db.execute(sql`INSERT INTO community_invites (program_id,member_id,invited_by)
    SELECT p.id,m.id,${identity.userId} FROM community_programs p CROSS JOIN community_members m
    WHERE p.id = ${id.data}::uuid AND p.status = 'open' AND p.deadline >= ${todayBrazil()}
      AND m.status = 'approved' AND m.availability = 'available' AND ${filter}
    ON CONFLICT (program_id,member_id) DO NOTHING RETURNING id`)
  await audit(identity.userId, 'program:invite', id.data)
  refresh(); redirect(`${base}/oportunidades/${id.data}?ok=convites&total=${result.rows.length}`)
}

export async function reviewCommunitySubmission(form: FormData) {
  const identity = await admin()
  const input = z.object({ submissionId: uuid, programId: uuid, status: z.enum(['approved','changes_requested']), feedback: z.string().trim().min(5).max(2000) }).safeParse(Object.fromEntries(form))
  if (!input.success) redirect(`${base}/oportunidades?erro=dados`)
  const { submissionId, programId, status, feedback } = input.data
  const result = await db.execute(sql`UPDATE community_submissions s SET status = ${status}, feedback = ${feedback}
    FROM community_invites i WHERE s.id = ${submissionId}::uuid AND s.invite_id = i.id AND i.program_id = ${programId}::uuid RETURNING s.id`)
  if (!result.rows.length) redirect(`${base}/oportunidades/${programId}?erro=indisponivel`)
  await audit(identity.userId, `submission:${status}`, submissionId)
  refresh(); redirect(`${base}/oportunidades/${programId}?ok=revisao`)
}

export async function publishCommunityPost(form: FormData) {
  const identity = await admin()
  const parsed = postInput.safeParse({ ...Object.fromEntries(form), pinned: form.get('pinned') === 'on' })
  if (!parsed.success) redirect(`${base}/mural?erro=dados`)
  await db.insert(communityPosts).values({ ...parsed.data, createdBy: identity.userId })
  refresh(); redirect(`${base}/mural?ok=publicado`)
}
export async function archiveCommunityPost(form: FormData) {
  await admin()
  const id = uuid.safeParse(form.get('postId'))
  if (id.success) await db.update(communityPosts).set({ status: 'archived' }).where(eq(communityPosts.id, id.data))
  refresh(); redirect(`${base}/mural?ok=arquivado`)
}
export async function answerCommunityQuestion(form: FormData) {
  const identity = await admin()
  const input = z.object({ questionId: uuid, answer: z.string().trim().min(10).max(3000) }).safeParse(Object.fromEntries(form))
  if (!input.success) redirect(`${base}/mural?erro=dados`)
  await db.update(communityQuestions).set({ answer: input.data.answer, answeredBy: identity.userId, answeredAt: new Date() }).where(eq(communityQuestions.id, input.data.questionId))
  refresh(); redirect(`${base}/mural?ok=resposta`)
}
