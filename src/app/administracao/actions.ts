'use server'
import { and, eq } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { isAdministrator } from '@/lib/campaigns/admin'

const decisionInput = z.object({ reportId: z.string().uuid(), campaignId: z.string().uuid(), decision: z.enum(['resolve', 'close']) })
export async function reviewReport(form: FormData) {
  const identity = await verifiedIdentity()
  if (!identity || !isAdministrator(identity.userId)) notFound()
  const parsed = decisionInput.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect('/administracao')
  const { campaignId, reportId, decision } = parsed.data
  const [report] = await db.select({ id: schema.campaignReports.id }).from(schema.campaignReports).where(and(eq(schema.campaignReports.id, reportId), eq(schema.campaignReports.campaignId, campaignId), eq(schema.campaignReports.status, 'open'))).limit(1)
  if (report) {
    if (decision === 'close') await db.update(schema.campaigns).set({ status: 'closed' }).where(eq(schema.campaigns.id, campaignId))
    await db.update(schema.campaignReports).set({ status: 'resolved', reviewedBy: identity.userId, resolution: decision, reviewedAt: new Date() }).where(eq(schema.campaignReports.id, reportId))
  }
  redirect('/administracao')
}
