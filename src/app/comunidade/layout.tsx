import type { Metadata } from 'next'
import '@/components/community/community.css'
export const metadata: Metadata = { title: 'Comunidade de creators', description: 'Prepare seu perfil, aprenda a criar para marcas e participe de seleções para programas de afiliados e UGC.' }
export default function CommunityLayout({ children }: { children: React.ReactNode }) { return children }
