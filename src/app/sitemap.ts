import type { MetadataRoute } from 'next'
import { eq } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { DICAS } from '@/lib/content/dicas'
import { ACADEMY_LESSONS } from '@/lib/academy/course'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'https://1milhao-sigma.vercel.app'
  const pages = ['', '/criar', '/comunidade', '/comunidade/participar', '/comunidade/regras', '/ferramentas', '/marcas', '/campanhas', '/vitrine', '/tiktok', '/ugc', '/comprar', '/ranking', '/descobrir', '/dicas', '/termos', '/privacidade', ...DICAS.map(article => `/dicas/${article.slug}`)]
  pages.push('/creators', '/comecar', '/referencias/stories', '/ugc/materiais', '/aprender/tiktok-ugc', ...ACADEMY_LESSONS.map(lesson => `/aprender/tiktok-ugc/${lesson.slug}`))
  const entries: MetadataRoute.Sitemap = pages.map(path => ({ url: `${base}${path}` }))
  // Only public active profiles. No contact emails, edit tokens or private IDs.
  try {
    const profiles = await db.select({ handle: schema.blocks.instagramHandle, updatedAt: schema.blocks.updatedAt }).from(schema.blocks).where(eq(schema.blocks.status, 'active'))
    entries.push(...profiles.map(profile => ({ url: `${base}/influencer/${encodeURIComponent(profile.handle)}`, lastModified: profile.updatedAt })))
  } catch { console.error('Sitemap: perfis indisponíveis; páginas públicas preservadas.') }
  return entries
}
