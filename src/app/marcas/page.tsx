import type { Metadata } from 'next'
import { Suspense } from 'react'
import { searchBlocks, getGridStats } from '@/lib/db/blocks'
import { MarcasClient } from './MarcasClient'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Para Marcas — 1 Milhão de Influencer',
  description: 'Encontre creators para sua campanha. Filtre perfis por nicho e cidade e conheça seu trabalho.',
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
  const niche      = params.niche      || ''
  const keyword    = params.keyword    || ''
  const city       = params.city       || ''
  const minPixels  = params.minPixels  ? Number(params.minPixels) : undefined
  const ugcOnly    = params.ugc === '1'

  const [blocks, stats] = await Promise.all([
    searchBlocks({
      niche:     niche     || undefined,
      keyword:   keyword   || undefined,
      city:      city      || undefined,
      minPixels: minPixels || undefined,
      ugcOnly,
      limit:     200,
    }),
    getGridStats(),
  ])

  return (
    <main className="min-h-screen bg-paper">

      {/* Hero */}
      <section className="directory-intro relative overflow-hidden px-4 pb-10 pt-10 text-center">

        <div className="relative z-10 mx-auto max-w-2xl">
          <h1 className="font-display text-5xl tracking-normal text-ink md:text-6xl">
            Encontre quem combina<br /><span className="text-cobalt">com a sua marca.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted">
            {stats.active.toLocaleString('pt-BR')} perfis ativos. Filtre por nicho e cidade, conheça o trabalho e entre em contato.
          </p>
          <p className="mt-2 text-xs text-muted">Redes e números dos perfis são informados pelos próprios creators.</p>
          <div className="mt-6 flex justify-center gap-3"><Link href="/marcas/painel" className="btn-primary">Criar campanha</Link><Link href="/campanhas" className="btn-secondary">Ver campanhas</Link></div>

        </div>
      </section>

      {/* Busca */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink/5" />}>
            <MarcasClient
              blocks={blocks}
              initialNiche={niche}
              initialKeyword={keyword}
              initialCity={city}
              initialMinPixels={minPixels ?? 0}
              initialUgcOnly={ugcOnly}
            />
          </Suspense>
        </div>
      </section>

    </main>
  )
}
