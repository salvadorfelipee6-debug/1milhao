'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { rateLimit } from '@/lib/cache'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { getConversation } from '@/lib/campaigns/conversation'

const inputSchema = z.object({ id: z.string().uuid(), body: z.string().trim().min(1).max(3000) })
export async function sendMessage(form: FormData) {
  const input = inputSchema.safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/minhas-candidaturas')
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fminhas-candidaturas')
  const conversation = await getConversation(input.data.id, identity)
  if (!conversation) redirect('/minhas-candidaturas')
  const limit = await rateLimit(`conversation:${identity.userId}`)
  if (!limit.success) redirect(`/conversas/${input.data.id}?erro=limite`)
  await db.insert(schema.campaignMessages).values({ applicationId: input.data.id, senderId: identity.userId, senderRole: conversation.role, body: input.data.body })
  revalidatePath(`/conversas/${input.data.id}`)
  redirect(`/conversas/${input.data.id}`)
}
