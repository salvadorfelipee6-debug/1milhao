import { db } from '@/lib/db'
import { communityMembers } from '@/lib/community/schema'
import { memberFilter } from '@/lib/community/data'
import { requireCommunityAdmin } from '@/lib/community/access'
import { and, eq, desc } from 'drizzle-orm'
import { csvCell, labels, NICHES, PLATFORMS, FORMATS, EXPERIENCE } from '@/lib/community/validation'

export const dynamic = 'force-dynamic'
export async function GET(request: Request) {
  await requireCommunityAdmin()
  const params = new URL(request.url).searchParams
  const forBrand = params.get('mode') !== 'internal'
  const filters = Object.fromEntries(params)
  const rows = await db.select().from(communityMembers).where(and(memberFilter(filters), forBrand ? and(eq(communityMembers.shareConsent, true), eq(communityMembers.status, 'approved'), eq(communityMembers.availability, 'available')) : undefined)).orderBy(desc(communityMembers.createdAt)).limit(5000)
  const header = ['Nome','Cidade','UF','Nichos','Redes','Formatos','Seguidores informados','Experiência','Instagram','TikTok','YouTube','Portfólio']
  if (!forBrand) header.push('Status','Disponibilidade','E-mail da conta','WhatsApp autorizado','Aceita contato externo')
  const data = rows.map(m => {
    const row: unknown[] = [m.displayName,m.city,m.state,labels(m.niches,NICHES),labels(m.platforms,PLATFORMS),labels(m.formats,FORMATS),m.followers,EXPERIENCE[m.experience as keyof typeof EXPERIENCE],m.instagramUrl,m.tiktokUrl,m.youtubeUrl,m.portfolioUrl]
    if (!forBrand) row.push(m.status,m.availability,m.email,m.contactConsent ? m.phone : '',m.contactConsent ? 'Sim' : 'Não')
    return row.map(csvCell).join(';')
  })
  return new Response('\uFEFF' + [header.map(csvCell).join(';'),...data].join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="comunidade-${forBrand ? 'casting-marcas' : 'uso-interno'}.csv"`, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}
