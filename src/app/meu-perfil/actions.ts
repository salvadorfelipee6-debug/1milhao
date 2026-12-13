'use server'

import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { creatorInput, creatorLinkInput, creatorCollections } from '@/lib/creators/validation'
import { invalidateBlocksCache } from '@/lib/db/blocks'
import { rateLimit, redis } from '@/lib/cache'
import { NICHE_COLORS } from '@/types'

export async function saveCreator(form: FormData) {
  const destination = form.get('source') === 'builder' ? '/criar' : '/meu-perfil'
  const identity = await verifiedIdentity()
  if (!identity) redirect(`/entrar?redirect_url=${encodeURIComponent(destination)}`)
  if (!identity.emails.length) redirect(`${destination}?erro=email`)
  if (!(await rateLimit(`creator-profile:${identity.userId}`)).success) redirect(`${destination}?erro=limite`)
  const parsed = creatorInput.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect(`${destination}?erro=dados`)
  const rawLinks = Array.from({ length: 6 }, (_, index) => ({ label: String(form.get(`linkLabel${index}`) ?? '').trim(), url: String(form.get(`linkUrl${index}`) ?? '').trim() })).filter(link => link.label || link.url)
  const links = rawLinks.map(link => creatorLinkInput.safeParse(link))
  if (links.some(link => !link.success)) redirect(`${destination}?erro=dados`)
  const { handle, portfolioUrl, ...data } = parsed.data
  const collections = creatorCollections(form)
  if (!collections.success) redirect(`${destination}?erro=dados`)
  const works = form.has('portfolioUrl0') ? collections.data.works : portfolioUrl ? [{ label: 'Meu portfólio', url: portfolioUrl }] : []
  const existing = await db.select({ id: schema.blocks.id, handle: schema.blocks.instagramHandle }).from(schema.blocks).where(and(eq(schema.blocks.userId, identity.userId), eq(schema.blocks.pixelCount, 0))).limit(1)
  // O construtor não contém todos os campos do editor. Não sobrescreva um
  // perfil existente com um rascunho possivelmente antigo ou incompleto.
  if (existing[0] && destination === '/criar') redirect('/meu-perfil?erro=jaexiste')
  const values = {
    displayName: data.displayName, niche: data.niche, primaryPlatform: data.primaryPlatform,
    bio: data.bio || null, city: data.city || null, followers: data.followers || null, avatarUrl: data.avatarUrl || null, tiktokUrl: data.tiktokUrl || null,
    youtubeUrl: data.youtubeUrl || null, websiteUrl: data.websiteUrl || null,
    isUgcCreator: data.isUgcCreator === 'yes',
    customLinks: links.length ? JSON.stringify(links.map(link => link.success ? link.data : null)) : null,
    ugcPortfolio: works.length ? JSON.stringify(works) : null,
    ugcRateCard: collections.data.rates.length ? JSON.stringify(collections.data.rates) : null,
    colorHex: NICHE_COLORS[data.niche] ?? '#E1306C', contactEmail: identity.emails[0]!, updatedAt: new Date(),
  }
  if (existing[0]) {
    const updated = await db.update(schema.blocks).set(values).where(and(eq(schema.blocks.id, existing[0].id), eq(schema.blocks.userId, identity.userId), eq(schema.blocks.pixelCount, 0), eq(schema.blocks.status, 'active'))).returning({ id: schema.blocks.id })
    if (!updated.length) redirect('/meu-perfil?erro=indisponivel')
  } else {
    const inserted = await db.insert(schema.blocks).values({
      ...values, userId: identity.userId, instagramHandle: handle, pixelX: 0, pixelY: 0,
      pixelWidth: 0, pixelHeight: 0, pixelCount: 0, status: 'active',
    }).onConflictDoNothing().returning({ id: schema.blocks.id })
    if (!inserted.length) redirect(`${destination}?erro=nome`)
  }
  await invalidateBlocksCache()
  await redis.del('grid:stats')
  revalidatePath('/marcas')
  revalidatePath(`/influencer/${existing[0]?.handle ?? handle}`)
  revalidatePath(`/influencer/${existing[0]?.handle ?? handle}/midia-kit`)
  revalidatePath('/painel')
  redirect(existing[0] ? '/meu-perfil?salvo=1' : '/meu-perfil?salvo=1&publicado=1')
}
