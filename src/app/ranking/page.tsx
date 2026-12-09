import type { Metadata } from 'next'
import { Suspense } from 'react'
import { searchBlocks, getGridStats, getTopThisMonth } from '@/lib/db/blocks'
import { NICHE_LABELS } from '@/types'
import Link from 'next/link'
import { RankingClient } from './RankingClient'
import { TopThisMonth } from './TopThisMonth'

export const metadata: Metadata = {
  title: 'Ranking — 1 Milhão de Influencer',
  description: 'Encontre os maiores influencers do mapa. Filtre por nicho, cidade e tamanho.',
}

interface PageProps {
  searchParams: Promise<{ niche?: string; keyword?: string; city?: string }>
}

export default async function RankingPage({ searchParams }: PageProps) {
  const params  = await searchParams
  const niche   = params.niche   || ''
  const keyword = params.keyword || ''
  const city    = params.city    || ''

  const [blocks, stats, topThisMonth] = await Promise.all([
    searchBlocks({ niche: niche || undefined, keyword: keyword || undefined, city: city || undefined, minPixels: 1, limit: 100 }),
    getGridStats(),
    getTopThisMonth(),
  ])

  return (
    <main className="min-h-screen bg-paper px-4 pb-16 pt-4">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="page-intro mb-10 text-center">
          <h1 className="font-display text-5xl tracking-normal text-ink md:text-6xl">
            Quem ocupa<br /><span className="text-cobalt">o mapa.</span>
          </h1>
          <p className="mt-4 text-sm text-muted">
            {stats.active.toLocaleString('pt-BR')} influencers · {stats.sold.toLocaleString('pt-BR')} pixels vendidos
          </p>
        </div>

        <TopThisMonth blocks={topThisMonth.map(({ editToken: _editToken, userId: _userId, contactEmail: _contactEmail, ...block }) => block)} />

        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink/5" />}>
          <RankingClient blocks={blocks} initialNiche={niche} initialKeyword={keyword} initialCity={city} />
        </Suspense>

      </div>
    </main>
  )
}
