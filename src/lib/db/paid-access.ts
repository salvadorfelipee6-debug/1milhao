import 'server-only'
import { and, eq } from 'drizzle-orm'
import { db, schema } from '.'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { canAccessPaidProfile } from '@/lib/creators/access'

// A leaked edit link alone cannot authorize profile changes or payouts.
export async function authorizedPaidBlock(token: string) {
  const identity = await verifiedIdentity()
  if (!identity?.emails.length) return null
  const [block] = await db.select().from(schema.blocks).where(and(eq(schema.blocks.editToken, token), eq(schema.blocks.status, 'active'))).limit(1)
  if (!block || !canAccessPaidProfile(block.contactEmail, identity.emails, block.status)) return null
  return block
}
