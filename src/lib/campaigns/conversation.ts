import 'server-only'
import { and, eq, inArray, or } from 'drizzle-orm'
import { db, schema } from '@/lib/db'

export async function getConversation(id: string, identity: { userId: string, emails: string[] }) {
  const brandOwner = eq(schema.brands.clerkUserId, identity.userId)
  const creatorOwner = identity.emails.length ? and(eq(schema.blocks.status, 'active'), inArray(schema.blocks.contactEmail, identity.emails)) : undefined
  const [row] = await db.select({
    id: schema.campaignApplications.id,
    applicationStatus: schema.campaignApplications.status,
    campaignId: schema.campaigns.id,
    title: schema.campaigns.title,
    companyName: schema.brands.companyName,
    brandUserId: schema.brands.clerkUserId,
    creatorName: schema.blocks.displayName,
    creatorHandle: schema.blocks.instagramHandle,
  }).from(schema.campaignApplications)
    .innerJoin(schema.campaigns, eq(schema.campaigns.id, schema.campaignApplications.campaignId))
    .innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId))
    .innerJoin(schema.blocks, eq(schema.blocks.id, schema.campaignApplications.blockId))
    .where(and(eq(schema.campaignApplications.id, id), creatorOwner ? or(brandOwner, creatorOwner) : brandOwner)).limit(1)
  if (!row) return null
  return { ...row, role: row.brandUserId === identity.userId ? 'brand' as const : 'creator' as const }
}
