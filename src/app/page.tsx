import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { getActiveBlocksForGrid, getGridStats } from '@/lib/db/blocks'
import { CreatorHome } from '@/components/home/CreatorHome'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: '1 Milhão de Influencer — você cria, a gente conecta',
  description: 'Seu lugar no mapa a partir de R$ 0,99 por pixel: pague uma vez e fique para sempre, sem mensalidade. Garanta seu link na bio grátis e participe da comunidade 1M.',
}

export const revalidate = 60

export default async function HomePage({ searchParams }: { searchParams: Promise<{ highlight?: string }> }) {
  const [{ highlight }, blocks, stats] = await Promise.all([
    searchParams, getActiveBlocksForGrid(), getGridStats(),
  ])
  return <div className={archivo.variable}><CreatorHome blocks={blocks} stats={stats} highlight={highlight} /></div>
}
