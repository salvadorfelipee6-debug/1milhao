import type { Metadata } from 'next'
import { CreatorsLanding } from '@/components/audience-pages/AudiencePages'

export const metadata: Metadata = { title: 'Creators e influenciadores: seu trabalho, novas conexões — 1M', description: 'Seu link na bio grátis, com redes, portfólio e mídia kit. Apresente seu trabalho no Instagram, TikTok e em projetos de conteúdo, afiliados e parcerias com marcas.' }

export default function CreatorsPage() {
  return <CreatorsLanding />
}
