import 'server-only'
import { and, desc, eq, ilike, or, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { communityMembers, communityLists, communityListMembers } from './schema'
import { NICHES, PLATFORMS, MEMBER_STATUS, STATES, uuid } from './validation'

export type MemberFilters = { q?: string, status?: string, niche?: string, platform?: string, state?: string, availability?: string, list?: string, page?: string }
export function memberFilter(filters: MemberFilters) {
  const conditions = []
  if (filters.q?.trim()) {
    const q = `%${filters.q.trim().slice(0, 100).replace(/[\\%_]/g, '\\$&')}%`
    conditions.push(or(ilike(communityMembers.displayName, q), ilike(communityMembers.city, q), ilike(communityMembers.email, q), sql`${communityMembers.tags}::text ILIKE ${q}`))
  }
  if (filters.status && Object.hasOwn(MEMBER_STATUS, filters.status)) conditions.push(eq(communityMembers.status, filters.status))
  if (filters.niche && Object.hasOwn(NICHES, filters.niche)) conditions.push(sql`${communityMembers.niches} @> ${JSON.stringify([filters.niche])}::jsonb`)
  if (filters.platform && Object.hasOwn(PLATFORMS, filters.platform)) conditions.push(sql`${communityMembers.platforms} @> ${JSON.stringify([filters.platform])}::jsonb`)
  if (filters.state && STATES.includes(filters.state as typeof STATES[number])) conditions.push(eq(communityMembers.state, filters.state))
  if (filters.availability === 'available' || filters.availability === 'busy') conditions.push(eq(communityMembers.availability, filters.availability))
  if (filters.list && uuid.safeParse(filters.list).success) conditions.push(sql`EXISTS (SELECT 1 FROM community_list_members lm WHERE lm.list_id = ${filters.list}::uuid AND lm.member_id = ${communityMembers.id})`)
  return and(...conditions)
}
export async function getCommunityLists() {
  // Explicit SQL qualification keeps the inner id correlated to the outer list.
  return db.select({ ...{ id: communityLists.id, name: communityLists.name, brandName: communityLists.brandName, description: communityLists.description }, total: sql<number>`(SELECT count(*)::int FROM community_list_members lm WHERE lm.list_id = community_lists.id)` }).from(communityLists).orderBy(desc(communityLists.createdAt)).limit(200)
}
export async function getMemberPage(filters: MemberFilters) {
  const page = Math.max(1, Math.min(10000, Number.parseInt(filters.page ?? '1') || 1))
  const where = memberFilter(filters)
  const [members, [count]] = await Promise.all([
    db.select().from(communityMembers).where(where).orderBy(desc(communityMembers.createdAt), communityMembers.id).limit(30).offset((page - 1) * 30),
    db.select({ total: sql<number>`count(*)::int` }).from(communityMembers).where(where),
  ])
  return { members, total: count?.total ?? 0, page }
}
export { communityListMembers }
