'use server'
import { and, eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { rateLimit } from '@/lib/cache'

const inputSchema = z.object({
  title: z.string().trim().min(2).max(120), caption: z.string().trim().max(5000), platforms: z.string().trim().min(2).max(250),
  mediaUrl: z.string().trim().max(500).refine(value => { if (!value) return true; try { return new URL(value).protocol === 'https:' } catch { return false } }),
  plannedDate: z.string().refine(value => { if (!value) return true; if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; const date = new Date(`${value}T00:00:00Z`); return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value }),
})
async function identityForContent() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fconteudos')
  if (!identity.emails.length) redirect('/conteudos?erro=email')
  return identity
}
export async function createContentPlan(form: FormData) {
  const identity = await identityForContent()
  if (!(await rateLimit(`content:${identity.userId}`)).success) redirect('/conteudos?erro=limite')
  const parsed = inputSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect('/conteudos?erro=dados')
  await db.insert(schema.contentPlans).values({ ...parsed.data, userId: identity.userId, mediaUrl: parsed.data.mediaUrl || null, plannedDate: parsed.data.plannedDate || null, status: parsed.data.plannedDate ? 'planned' : 'draft' })
  redirect('/conteudos?salvo=1')
}
export async function markContentPlan(form: FormData) {
  const identity = await identityForContent()
  const input = z.object({ id: z.string().uuid(), status: z.enum(['draft','planned','published']) }).safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/conteudos?erro=dados')
  await db.update(schema.contentPlans).set({ status: input.data.status }).where(and(eq(schema.contentPlans.id, input.data.id), eq(schema.contentPlans.userId, identity.userId)))
  redirect('/conteudos')
}
export async function editContentPlan(form: FormData) {
  const identity = await identityForContent()
  const id = z.string().uuid().safeParse(form.get('id'))
  const parsed = inputSchema.safeParse(Object.fromEntries(form))
  if (!id.success) redirect('/conteudos?erro=dados')
  if (!parsed.success) redirect(`/conteudos/${id.data}?erro=dados`)
  await db.update(schema.contentPlans).set({ ...parsed.data, mediaUrl: parsed.data.mediaUrl || null, plannedDate: parsed.data.plannedDate || null }).where(and(eq(schema.contentPlans.id, id.data), eq(schema.contentPlans.userId, identity.userId)))
  redirect('/conteudos?salvo=1')
}
