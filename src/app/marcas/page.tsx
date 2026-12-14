import type { Metadata } from 'next'
import { Suspense } from 'react'
import { searchBlocks } from '@/lib/db/blocks'
import { MarcasClient } from './MarcasClient'
import Link from 'next/link'
import { eq } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { BrandEntry } from '@/components/network/BrandEntry'
import { ArrowUpRight } from 'lucide-react'
import styles from '@/components/network/network.module.css'
import { NICHE_LABELS } from '@/types'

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
    <main className={styles.landing}>

      <BrandEntry />

      {/* Busca */}
      <section id="encontrar" className={`${styles.landingSection} ${styles.searchSection}`}>
        <div className={styles.searchHeader}><div><h2>O trabalho vem antes do convite.</h2><p>Explore por tema e cidade. Abra o perfil para ver exemplos, formatos e mídia kit, e salve quem combina com a sua marca.</p></div><Link href="/marcas/painel?aba=parceiros">Ver minha seleção<ArrowUpRight size={17} /></Link></div>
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
      </section>
      <section id="como-funciona" className={styles.process}><div><h2>Da escolha à entrega. Com o combinado à vista.</h2><p>Uma campanha organizada ajuda os dois lados a saber o que vem depois.</p><div className={styles.landingLinks}><Link href="/marcas/painel" className="btn-primary">Abrir espaço da marca<ArrowUpRight size={17} /></Link></div></div><ol><li><div><strong>Defina o que sua empresa precisa.</strong><p>Conteúdo para usar, divulgação no perfil ou parceiros de vendas. O briefing registra entregas, direitos, prazo e contrapartida.</p></div></li><li><div><strong>Escolha pelas pessoas e pelos exemplos.</strong><p>Analise as candidaturas, abra o portfólio e alinhe os detalhes na conversa de cada parceria.</p></div></li><li><div><strong>Acompanhe o conteúdo até a aprovação.</strong><p>Receba links de entrega, peça ajustes e deixe seu retorno registrado. Contrato e pagamento são combinados diretamente entre as partes.</p></div></li></ol></section>
      <section className={styles.launchClose}><div><h2>Sua marca tem uma ideia?<br />Vamos dar um próximo passo.</h2><p>Prepare o projeto. Os creators poderão conhecer as condições antes de se candidatar.</p></div><Link href="/marcas/painel?aba=nova" className="btn-primary">Preparar minha campanha<ArrowUpRight size={18} /></Link></section>
    </main>
  )
}
