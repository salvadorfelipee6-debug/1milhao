'use server'
import { and, eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { getConversation } from '@/lib/campaigns/conversation'
import { rateLimit } from '@/lib/cache'

const uuid = z.string().uuid()
const deliveryInput = z.object({ id: uuid, title: z.string().trim().min(3).max(120), url: z.string().trim().max(500).url().refine(value => { try { return new URL(value).protocol === 'https:' } catch { return false } }), notes: z.string().trim().max(2000) })
const reviewInput = z.object({ id: uuid, deliverableId: uuid, decision: z.enum(['changes', 'approved']), notes: z.string().trim().max(2000) }).refine(data => data.decision !== 'changes' || data.notes.length >= 10)

export async function submitDelivery(form: FormData) {
  const input = deliveryInput.safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/minhas-candidaturas')
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fminhas-candidaturas')
  const conversation = await getConversation(input.data.id, identity)
  if (!conversation || conversation.role !== 'creator' || conversation.applicationStatus !== 'shortlisted') redirect('/minhas-candidaturas')
  if (!(await rateLimit(`delivery:${identity.userId}`)).success) redirect(`/entregas/${input.data.id}?erro=limite`)
  await db.insert(schema.campaignDeliverables).values({ applicationId: input.data.id, title: input.data.title, url: input.data.url, notes: input.data.notes })
  redirect(`/entregas/${input.data.id}`)
}

export async function reviewDelivery(form: FormData) {
  const input = reviewInput.safeParse(Object.fromEntries(form))
  if (!input.success) {
    const id = uuid.safeParse(form.get('id'))
    redirect(id.success ? `/entregas/${id.data}?erro=comentario` : '/marcas/painel')
  }
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fmarcas%2Fpainel')
  const conversation = await getConversation(input.data.id, identity)
  if (!conversation || conversation.role !== 'brand') redirect('/marcas/painel')
  await db.update(schema.campaignDeliverables).set({ status: input.data.decision, reviewNotes: input.data.notes || null, reviewedAt: new Date() })
    .where(and(eq(schema.campaignDeliverables.id, input.data.deliverableId), eq(schema.campaignDeliverables.applicationId, input.data.id), eq(schema.campaignDeliverables.status, 'submitted')))
  redirect(`/entregas/${input.data.id}`)
}
