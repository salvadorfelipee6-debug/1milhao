import 'server-only'
import { eq } from 'drizzle-orm'
import { redirect, notFound } from 'next/navigation'
import { db } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { isAdministrator } from '@/lib/campaigns/admin'
import { communityMembers } from './schema'

export async function requireCommunityIdentity() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fcomunidade%2Fparticipar')
  if (!identity.emails.length) redirect('/comunidade?erro=email')
  return identity
}
export async function getOwnMembership(userId: string) {
  const [member] = await db.select().from(communityMembers).where(eq(communityMembers.userId, userId)).limit(1)
  return member ?? null
}
export async function requireMember() {
  const identity = await requireCommunityIdentity()
  const member = await getOwnMembership(identity.userId)
  if (!member || member.status === 'withdrawn') redirect('/comunidade/participar')
  return { identity, member }
}
export async function requireCommunityAdmin() {
  const identity = await verifiedIdentity()
  if (!identity || !identity.emails.length || !isAdministrator(identity.userId)) notFound()
  return identity
}
