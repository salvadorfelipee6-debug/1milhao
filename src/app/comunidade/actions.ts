'use server'

import { and, eq, sql } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { rateLimit } from '@/lib/cache'
import { requireMember, requireCommunityIdentity, getOwnMembership } from '@/lib/community/access'
import { communityMembers, communityLessonProgress, communityQuestions } from '@/lib/community/schema'
import { parseMembershipForm, submissionInput, TERMS_VERSION, todayBrazil, uuid } from '@/lib/community/validation'
import { LESSONS } from '@/lib/community/content'

export type MembershipState = { error?: string, fields?: Record<string, string[] | undefined> }
function refresh() { revalidatePath('/comunidade', 'layout'); revalidatePath('/administracao/comunidade', 'layout') }

export async function saveMembership(_previous: MembershipState, form: FormData): Promise<MembershipState> {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fcomunidade%2Fparticipar')
  if (!identity.emails.length) return { error: 'Verifique o e-mail da sua conta antes de enviar sua inscrição.' }
  if (!(await rateLimit(`community-enroll:${identity.userId}`)).success) return { error: 'Muitas tentativas em sequência. Aguarde um minuto e tente novamente.' }
  const parsed = parseMembershipForm(form)
  if (!parsed.success) return { error: 'Confira os campos destacados. Escolha suas áreas e informe ao menos uma rede social ou portfólio.', fields: parsed.error.flatten().fieldErrors }
  const { adult: _adult, terms: _terms, ...values } = parsed.data
  const [profile] = await db.select({ id: schema.blocks.id }).from(schema.blocks).where(and(eq(schema.blocks.userId, identity.userId), eq(schema.blocks.status, 'active'))).limit(1)
  try {
    await db.insert(communityMembers).values({ ...values, userId: identity.userId, email: identity.emails[0]!, blockId: profile?.id, termsVersion: TERMS_VERSION })
      .onConflictDoUpdate({ target: communityMembers.userId, set: { ...values, email: identity.emails[0]!, blockId: profile?.id, termsVersion: TERMS_VERSION, consentedAt: new Date(), updatedAt: new Date(), status: sql`CASE WHEN ${communityMembers.status} IN ('declined','withdrawn') THEN 'pending' ELSE ${communityMembers.status} END` } })
  } catch {
    return { error: 'Não foi possível salvar agora. Seus dados continuam no formulário. Tente novamente.' }
  }
  refresh()
  redirect('/comunidade/painel?ok=inscricao')
}

export async function respondToInvite(form: FormData) {
  const { identity, member } = await requireMember()
  const id = uuid.safeParse(form.get('inviteId'))
  const decision = z.enum(['accepted', 'declined']).safeParse(form.get('decision'))
  const response = z.string().trim().max(1000).safeParse(form.get('response') ?? '')
  if (!id.success || !decision.success || !response.success) redirect('/comunidade/painel?erro=dados')
  if (decision.data === 'accepted' && form.get('agree') !== 'on') redirect('/comunidade/painel?erro=aceite')
  if (!(await rateLimit(`community-response:${identity.userId}`)).success) redirect('/comunidade/painel?erro=limite')
  const result = await db.execute(sql`
    UPDATE community_invites i SET status = ${decision.data}, response = ${response.data}, responded_at = now()
    FROM community_members m, community_programs p
    WHERE i.id = ${id.data}::uuid AND i.member_id = m.id AND m.id = ${member.id}::uuid
      AND m.user_id = ${identity.userId} AND m.status = 'approved' AND i.status = 'invited'
      AND p.id = i.program_id AND p.status = 'open' AND p.deadline >= ${todayBrazil()}
    RETURNING i.program_id
  `)
  refresh()
  redirect(`/comunidade/oportunidades/${result.rows[0]?.program_id ?? ''}${result.rows.length ? '?ok=resposta' : '?erro=indisponivel'}`.replace('/oportunidades/?', '/painel?'))
}

export async function submitCommunityContent(form: FormData) {
  const { identity, member } = await requireMember()
  const parsed = submissionInput.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect('/comunidade/painel?erro=dados')
  if (!(await rateLimit(`community-submit:${identity.userId}`)).success) redirect('/comunidade/painel?erro=limite')
  const { inviteId, url, notes } = parsed.data
  const result = await db.execute(sql`
    INSERT INTO community_submissions (invite_id,url,notes)
    SELECT i.id,${url},${notes} FROM community_invites i
    JOIN community_members m ON m.id = i.member_id JOIN community_programs p ON p.id = i.program_id
    WHERE i.id = ${inviteId}::uuid AND m.id = ${member.id}::uuid AND m.user_id = ${identity.userId}
      AND m.status = 'approved' AND i.status = 'accepted' AND p.status = 'open' AND p.deadline >= ${todayBrazil()}
      AND (SELECT count(*) FROM community_submissions WHERE invite_id = i.id) < 30
    RETURNING (SELECT program_id FROM community_invites WHERE id = invite_id) AS program_id
  `)
  refresh()
  if (!result.rows.length) redirect('/comunidade/painel?erro=indisponivel')
  redirect(`/comunidade/oportunidades/${result.rows[0]!.program_id}?ok=entrega`)
}

export async function completeLesson(form: FormData) {
  const { member } = await requireMember()
  const lessonId = String(form.get('lessonId') ?? '')
  if (!LESSONS.some(l => l.id === lessonId)) redirect('/comunidade/aprender')
  await db.insert(communityLessonProgress).values({ memberId: member.id, lessonId }).onConflictDoNothing()
  refresh()
  redirect(`/comunidade/aprender/${lessonId}?ok=concluida`)
}

export async function askCommunityQuestion(form: FormData) {
  const { identity, member } = await requireMember()
  const body = z.string().trim().min(15).max(2000).safeParse(form.get('body'))
  if (!body.success) redirect('/comunidade/mural?erro=dados')
  if (!(await rateLimit(`community-question:${identity.userId}`)).success) redirect('/comunidade/mural?erro=limite')
  await db.insert(communityQuestions).values({ memberId: member.id, body: body.data })
  refresh()
  redirect('/comunidade/mural?ok=pergunta')
}

export async function leaveCommunity(form: FormData) {
  const { identity, member } = await requireMember()
  if (form.get('confirm') !== 'SAIR') redirect('/comunidade/participar?erro=confirmacao')
  await db.update(communityMembers).set({ status: 'withdrawn', contactConsent: false, shareConsent: false, updatedAt: new Date() }).where(and(eq(communityMembers.id, member.id), eq(communityMembers.userId, identity.userId)))
  refresh()
  redirect('/comunidade?ok=saida')
}

export async function deleteMembership(form: FormData) {
  const identity = await requireCommunityIdentity()
  const member = await getOwnMembership(identity.userId)
  if (!member) redirect('/comunidade/participar')
  if (form.get('confirm') !== 'EXCLUIR') redirect('/comunidade/participar?erro=confirmacao')
  await db.delete(communityMembers).where(and(eq(communityMembers.id, member.id), eq(communityMembers.userId, identity.userId)))
  refresh()
  redirect('/comunidade?ok=exclusao')
}
