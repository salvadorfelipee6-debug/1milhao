import type { Metadata } from 'next'
import { CreatorBuilder } from './CreatorBuilder'

export const metadata: Metadata = {
  title: 'Crie sua página para TikTok e Instagram',
  description: 'Monte gratuitamente sua página de criador, reúna suas redes e mostre seu portfólio.',
}

export default function CreatePage() {
  return <CreatorBuilder />
}
