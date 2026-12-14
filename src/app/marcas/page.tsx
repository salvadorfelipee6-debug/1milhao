import type { Metadata } from 'next'
import { Suspense } from 'react'
import { searchBlocks } from '@/lib/db/blocks'
import { MarcasClient } from './MarcasClient'
import { eq } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { BrandsLanding } from '@/components/audience-pages/AudiencePages'
import { NICHE_LABELS } from '@/types'

export const metadata: Metadata = {
  title: 'Influenciadores e creators para sua empresa — 1M',
  description: 'Encontre creators para Instagram, TikTok, TikTok Shop, conteúdo UGC e parcerias. Conheça portfólios e mídia kits e organize campanhas, conversas e entregas.',
}

interface PageProps {
  searchParams: Promise<{
    niche?:      string
    keyword?:    string
    city?:       string
    minPixels?:  string
    ugc?:        string
  }>
}

export default async function MarcasPage({ searchParams }: PageProps) {
  const params     = await searchParams
  const niche = params.niche && Object.hasOwn(NICHE_LABELS, params.niche) ? params.niche : ''
  const keyword = (params.keyword || '').trim().slice(0, 100)
  const city = (params.city || '').trim().slice(0, 80)
  const pixelValue = Number(params.minPixels)
  const minPixels = Number.isInteger(pixelValue) && pixelValue >= 1 && pixelValue <= 1_000_000 ? pixelValue : undefined
  const ugcOnly    = params.ugc === '1'

  const [blocks, identity] = await Promise.all([
    searchBlocks({
      niche:     niche     || undefined,
      keyword:   keyword   || undefined,
      city:      city      || undefined,
      minPixels: minPixels || undefined,
      ugcOnly,
      limit:     200,
    }),
    verifiedIdentity(),
  ])
  const [brand] = identity ? await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1) : []
  const saved = brand ? await db.select({ id: schema.favorites.blockId }).from(schema.favorites).where(eq(schema.favorites.brandId, brand.id)) : []

  return (
    <BrandsLanding>
        <div>
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink/5" />}>
            <MarcasClient
              blocks={blocks}
              initialNiche={niche}
              initialKeyword={keyword}
              initialCity={city}
              initialMinPixels={minPixels ?? 0}
              initialUgcOnly={ugcOnly}
              savedIds={saved.map(item => item.id)}
            />
          </Suspense>
        </div>
    </BrandsLanding>
  )
}
