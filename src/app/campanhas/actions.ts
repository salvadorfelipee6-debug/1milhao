'use server'

import { and, eq, inArray, sql } from 'drizzle-orm'
import { z } from 'zod'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { applicationInput, brandInput, campaignInput, todayInBrazil } from '@/lib/campaigns/validation'
import { rateLimit } from '@/lib/cache'

async function requireIdentity() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fcampanhas')
  if (!identity.emails.length) redirect('/campanhas?erro=email')
  return identity
}

export async function saveBrand(form: FormData) {
  const identity = await requireIdentity()
  const input = brandInput.safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/marcas/painel?erro=empresa')
  await db.insert(schema.brands).values({ ...input.data, clerkUserId: identity.userId, contactEmail: identity.emails[0]! })
    .onConflictDoUpdate({ target: schema.brands.clerkUserId, set: { ...input.data, contactEmail: identity.emails[0]! } })
  revalidatePath('/marcas/painel')
  redirect('/marcas/painel?salvo=1')
}

export async function createCampaign(form: FormData) {
  const identity = await requireIdentity()
  if (!(await rateLimit(`campaign-create:${identity.userId}`)).success) redirect('/marcas/painel?erro=limite')
  const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
  if (!brand) redirect('/marcas/painel?erro=empresa')
  const input = campaignInput.safeParse(Object.fromEntries(form))
  if (!input.success || input.data.deadline < todayInBrazil()) redirect('/marcas/painel?erro=campanha')
  await db.insert(schema.campaigns).values({ ...input.data, brandId: brand.id })
  revalidatePath('/campanhas')
  redirect('/marcas/painel?publicada=1')
}

export async function closeCampaign(form: FormData) {
  const identity = await requireIdentity()
  const id = form.get('campaignId')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id)) redirect('/marcas/painel?erro=campanha')
  const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
  if (brand) await db.update(schema.campaigns).set({ status: 'closed' }).where(and(eq(schema.campaigns.id, id), eq(schema.campaigns.brandId, brand.id)))
  revalidatePath('/campanhas')
  redirect('/marcas/painel')
}

export async function editCampaign(form: FormData) {
  const identity = await requireIdentity()
  const campaignId = z.string().uuid().safeParse(form.get('campaignId'))
  if (!campaignId.success) redirect('/marcas/painel?erro=campanha')
  const input = campaignInput.safeParse(Object.fromEntries(form))
  if (!input.success || input.data.deadline < todayInBrazil()) redirect(`/marcas/painel/campanha/${campaignId.data}?erro=dados`)
  const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
  if (!brand) redirect('/marcas/painel')
  const updated = await db.update(schema.campaigns).set(input.data).where(and(
    eq(schema.campaigns.id, campaignId.data), eq(schema.campaigns.brandId, brand.id), eq(schema.campaigns.status, 'open'),
    sql`NOT EXISTS (SELECT 1 FROM campaign_applications WHERE campaign_id = ${schema.campaigns.id})`,
  )).returning({ id: schema.campaigns.id })
  if (!updated.length) redirect(`/marcas/painel/campanha/${campaignId.data}?erro=bloqueada`)
  revalidatePath('/campanhas')
  revalidatePath(`/campanhas/${campaignId.data}`)
  redirect('/marcas/painel?salvo=1')
}

export async function applyToCampaign(form: FormData) {
  const identity = await requireIdentity()
  if (!(await rateLimit(`campaign-apply:${identity.userId}`)).success) redirect('/campanhas?erro=limite')
  const input = applicationInput.safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/campanhas?erro=candidatura')
  const { campaignId, blockId, message } = input.data
  // The ownership, active profile, deadline and status checks happen in the
  // insertion itself; a client-supplied profile ID never grants authority.
  const result = await db.execute(sql`
    INSERT INTO campaign_applications (campaign_id, block_id, message)
    SELECT ${campaignId}::uuid, b.id, ${message}
    FROM blocks b JOIN campaigns c ON c.id = ${campaignId}::uuid
    WHERE b.id = ${blockId}::uuid AND b.status = 'active'
      AND lower(b.contact_email) IN (${sql.join(identity.emails.map(email => sql`${email}`), sql`, `)})
      AND c.status = 'open' AND c.deadline >= ${todayInBrazil()}
      AND NOT EXISTS (SELECT 1 FROM brands owner WHERE owner.id = c.brand_id AND owner.clerk_user_id = ${identity.userId})
    ON CONFLICT (campaign_id, block_id) DO NOTHING RETURNING id
  `)
  revalidatePath(`/campanhas/${campaignId}`)
  redirect(`/campanhas/${campaignId}?${result.rows.length ? 'enviada=1' : 'erro=indisponivel'}`)
}

export async function reviewApplication(form: FormData) {
  const identity = await requireIdentity()
  const id = form.get('applicationId')
  const status = form.get('status')
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id) || (status !== 'shortlisted' && status !== 'declined')) redirect('/marcas/painel?erro=candidatura')
  const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
  if (brand) {
    const ownCampaigns = db.select({ id: schema.campaigns.id }).from(schema.campaigns).where(eq(schema.campaigns.brandId, brand.id))
    await db.update(schema.campaignApplications).set({ status }).where(and(eq(schema.campaignApplications.id, id), inArray(schema.campaignApplications.campaignId, ownCampaigns)))
  }
  revalidatePath('/marcas/painel')
  redirect('/marcas/painel')
}
