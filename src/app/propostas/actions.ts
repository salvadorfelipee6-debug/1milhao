'use server'
import { and, eq, inArray } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { rateLimit } from '@/lib/cache'

const input = z.object({ id: z.string().uuid(), status: z.enum(['accepted', 'declined']) })
export async function respondProposal(form: FormData) {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fpropostas')
  const parsed = input.safeParse(Object.fromEntries(form))
  if (!parsed.success || !identity.emails.length) redirect('/propostas?erro=dados')
  if (!(await rateLimit(`proposal-response:${identity.userId}`)).success) redirect('/propostas?erro=limite')
  const owned = db.select({ id: schema.blocks.id }).from(schema.blocks).where(and(eq(schema.blocks.status, 'active'), inArray(schema.blocks.contactEmail, identity.emails)))
  const result = await db.update(schema.proposals).set({ status: parsed.data.status }).where(and(eq(schema.proposals.id, parsed.data.id), inArray(schema.proposals.blockId, owned), inArray(schema.proposals.status, ['sent', 'read']))).returning({ id: schema.proposals.id })
  revalidatePath('/propostas'); revalidatePath('/painel')
  redirect(result.length ? '/propostas?respondida=1' : '/propostas?erro=indisponivel')
}
