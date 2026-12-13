'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand } from './Brand'
import { MobileNav } from './MobileNav'

const mainLinks = [
  { href: '/#mapa', label: 'O mapa' },
  { href: '/creators', label: 'Para creators' },
  { href: '/comunidade', label: 'Comunidade' },
  { href: '/ferramentas', label: 'Ferramentas grátis' },
  { href: '/marcas', label: 'Para marcas' },
]
const moreLinks = [
  { href: '/painel', label: 'Meu espaço 1M' },
  { href: '/marcas/painel', label: 'Espaço da marca' },
  { href: '/comecar', label: 'Por onde começar' },
  { href: '/referencias/stories', label: 'Referências de Stories' },
  { href: '/ugc', label: 'UGC Creators' },
  { href: '/aprender/tiktok-ugc', label: 'Curso gratuito de TikTok e UGC' },
  { href: '/campanhas', label: 'Campanhas' },
  { href: '/conteudos', label: 'Meu calendário' },
  { href: '/descobrir', label: 'Descobrir criadores' },
  { href: '/ranking', label: 'Ranking do mapa' },
  { href: '/dicas', label: 'Dicas para criar' },
  { href: '/meu-perfil', label: 'Meu perfil' },
  { href: '/comunidade/painel', label: 'Minha comunidade' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    function close(event: KeyboardEvent) { if (event.key === 'Escape') { setOpen(false); button.current?.focus() } }
    function outside(event: PointerEvent) { if (!header.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('keydown', close); document.addEventListener('pointerdown', outside)
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside) }
  }, [open])
  if (pathname.startsWith('/exemplos/')) return <MobileNav />
  if (pathname === '/' || pathname.startsWith('/ferramentas') || pathname.startsWith('/influencer/')) return null
  const current = (href: string) => href !== '/#mapa' && (pathname === href || pathname.startsWith(`${href}/`))
  return <header className="site-header" ref={header}>
    <div className="site-header-inner"><Brand />
      <nav className="site-main-nav" aria-label="Navegação principal">{mainLinks.map(link => <Link key={link.href} href={link.href} aria-current={current(link.href) ? 'page' : undefined}>{link.label}</Link>)}</nav>
      <div className="site-header-actions"><Link href="/painel" className="site-login">Meu painel</Link><Link href="/criar" className="site-create">Criar meu perfil <ArrowUpRight size={16} aria-hidden="true" /></Link><button type="button" className="site-menu-button" ref={button} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(value => !value)}>{open ? <X size={23} /> : <Menu size={23} />}</button></div>
    </div>
    {open && <nav id="site-menu" className="site-menu" aria-label="Mais páginas" onClick={() => setOpen(false)}>{[...mainLinks, ...moreLinks].map(link => <Link href={link.href} key={link.href} aria-current={current(link.href) ? 'page' : undefined}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}<Link href="/entrar">Entrar na minha conta <ArrowUpRight size={16} aria-hidden="true" /></Link></nav>}
  </header>
}
