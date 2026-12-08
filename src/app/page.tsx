import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { getActiveBlocksForGrid, getGridStats } from '@/lib/db/blocks'
import { CreatorHome } from '@/components/home/CreatorHome'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })

export const metadata: Metadata = {
  title: '1 Milhão de Influencer — você cria, a gente conecta',
  description: 'Uma comunidade gratuita para creators mostrarem seu trabalho, reunirem suas redes e encontrarem caminhos para parcerias com marcas. Conheça a 1M.',
}

export const revalidate = 60

export default async function HomePage({ searchParams }: { searchParams: Promise<{ highlight?: string }> }) {
  const [{ highlight }, blocks, stats] = await Promise.all([
    searchParams, getActiveBlocksForGrid(), getGridStats(),
  ])
  return <div className={archivo.variable}><CreatorHome blocks={blocks} stats={stats} highlight={highlight} /></div>
}
