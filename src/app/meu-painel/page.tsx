import type { Metadata } from 'next'
import { Suspense } from 'react'
import { db, schema } from '@/lib/db'
import { and, eq, gte, inArray } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { PainelClient } from './PainelClient'
import { getBlockStats } from '@/lib/db/analytics'
import { getProposalsForBlock, markProposalsRead } from '@/lib/db/proposals'
import { getBlockBadges } from '@/lib/db/blocks'
import type { CustomLink, UgcPortfolioItem, UgcRateCardItem } from '@/types'

export const metadata: Metadata = {
  title: 'Meu Painel — 1 Milhão de Influencer',
  description: 'Edite seu bloco no mapa.',
}

interface PageProps {
  searchParams: Promise<{ token?: string }>
}

export default async function MeuPainelPage({ searchParams }: PageProps) {
  const { token: requestedToken } = await searchParams
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fmeu-painel')
  const rows = identity.emails.length ? await db.select().from(schema.blocks).where(and(
    eq(schema.blocks.status, 'active'), gte(schema.blocks.pixelCount, 1), inArray(schema.blocks.contactEmail, identity.emails),
  )) : []
  const block = requestedToken ? rows.find(row => row.editToken === requestedToken) : rows[0]
  if (requestedToken && !block) notFound()
  if (!block || !block.editToken) {
    return (
      <main className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center space-y-4">
          <div className="text-4xl">🔐</div>
          <h1 className="font-display text-3xl text-white">ACESSO NEGADO</h1>
          <p className="text-sm text-white/65">
            Não encontramos um espaço ativo associado ao e-mail verificado desta conta.
          </p>
          <p className="text-xs text-white/45">
            Entre com o e-mail informado na compra. Você também pode criar um perfil gratuito.
          </p>
          <Link href="/meu-perfil" className="btn-gold">Ir para meu perfil</Link>
        </div>
      </main>
    )
  }

  const token = block.editToken

  let customLinks: CustomLink[] = []
  try {
    const raw = (block as any).customLinks
    if (raw) customLinks = typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch {}

  let ugcPortfolio: UgcPortfolioItem[] = []
  try {
    const raw = (block as any).ugcPortfolio
    if (raw) ugcPortfolio = typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch {}

  let ugcRateCard: UgcRateCardItem[] = []
  try {
    const raw = (block as any).ugcRateCard
    if (raw) ugcRateCard = typeof raw === 'string' ? JSON.parse(raw) : raw
  } catch {}

  const stats = await getBlockStats(block.id)
  const badges = await getBlockBadges(block.id)

  const proposals = await getProposalsForBlock(block.id)
  await markProposalsRead(block.id)

  return (
    <main className="min-h-screen bg-dark px-4 py-12">
      <div className="mx-auto max-w-2xl">
        {rows.length > 1 && <div className="mb-5 flex flex-wrap gap-2">{rows.map(row => row.editToken && <Link key={row.id} href={`/meu-painel?token=${encodeURIComponent(row.editToken)}`} className="btn-ghost">@{row.instagramHandle}</Link>)}</div>}
        <div className="mb-8 text-center">
          <p className="badge-gold mb-3 inline-flex">
            <span className="mr-2">⚙️</span>
            Meu Painel
          </p>
          <h1 className="font-display text-4xl tracking-wide text-white md:text-5xl">
            EDITAR<br />
            <span className="text-gold">MEU BLOCO</span>
          </h1>
          <p className="mt-3 text-sm text-white/65">
            Alterações aparecem no mapa em até 5 minutos.
          </p>
        </div>

        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white/5" />}>
          <PainelClient
            block={block as any}
            token={token}
            initialCustomLinks={customLinks}
            initialUgcPortfolio={ugcPortfolio}
            initialUgcRateCard={ugcRateCard}
            stats={stats}
            initialProposals={proposals}
            badges={badges}
          />
        </Suspense>
      </div>
    </main>
  )
}
