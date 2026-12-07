'use server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { rateLimit } from '@/lib/cache'
import { verifiedIdentity } from '@/lib/campaigns/identity'

const reportInput = z.object({ campaignId: z.string().uuid(), reason: z.enum(['fraud','misleading','inappropriate','other']), details: z.string().trim().min(10).max(2000) })
export async function reportCampaign(form: FormData) {
  const input = reportInput.safeParse(Object.fromEntries(form))
  if (!input.success) redirect('/campanhas?erro=denuncia')
  const identity = await verifiedIdentity()
  if (!identity) redirect(`/entrar?redirect_url=${encodeURIComponent(`/campanhas/${input.data.campaignId}`)}`)
  if (!identity.emails.length) redirect(`/campanhas/${input.data.campaignId}?erro=denuncia`)
  if (!(await rateLimit(`campaign-report:${identity.userId}`)).success) redirect(`/campanhas/${input.data.campaignId}?erro=denuncia`)
  const [campaign] = await db.select({ id: schema.campaigns.id }).from(schema.campaigns).where(eq(schema.campaigns.id, input.data.campaignId)).limit(1)
  if (!campaign) redirect('/campanhas?erro=denuncia')
  await db.insert(schema.campaignReports).values({ ...input.data, reporterId: identity.userId }).onConflictDoNothing()
  revalidatePath(`/campanhas/${input.data.campaignId}`)
  redirect(`/campanhas/${input.data.campaignId}?denuncia=1`)
}
