import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { CreatorStudio } from '@/components/creator-tools/CreatorStudio'
import { validStep } from '@/lib/creator-tools/engine'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })
export const metadata: Metadata = { title: 'Ferramentas grátis para começar a criar', description: 'Descubra o que postar, monte um roteiro, ensaie, grave e compare seus vídeos. Ferramentas gratuitas em português, sem precisar criar uma conta.' }
export default async function CreatorToolsPage({ searchParams }: { searchParams: Promise<{ etapa?: string }> }) {
  const { etapa } = await searchParams
  return <div className={archivo.variable}><CreatorStudio initialStep={validStep(etapa)} /></div>
}
