'use client'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Building2, CircleUserRound, Grid2X2, LayoutDashboard, MessageSquare, Users, Video } from 'lucide-react'
import styles from './network.module.css'

type Role = 'creator' | 'brand'

export function Workspace({ role, active, children }: { role: Role, active: string, children: ReactNode }) {
  const brand = role === 'brand'
  const [menuOpen, setMenuOpen] = useState(false)
  const links = brand ? [
    { href: '/marcas/painel', label: 'Visão geral', icon: LayoutDashboard, key: 'overview' },
    { href: '/marcas/painel?aba=campanhas', label: 'Campanhas e entregas', icon: Video, key: 'campaigns' },
    { href: '/marcas/painel?aba=parceiros', label: 'Creators salvos', icon: Users, key: 'partners' },
    { href: '/propostas?visao=marca', label: 'Propostas diretas', icon: MessageSquare, key: 'proposals' },
    { href: '/marcas/painel?aba=empresa', label: 'Minha empresa', icon: Building2, key: 'company' },
  ] : [
    { href: '/painel', label: 'Visão geral', icon: LayoutDashboard, key: 'overview' },
    { href: '/meu-perfil', label: 'Minha página', icon: CircleUserRound, key: 'profile' },
    { href: '/minhas-candidaturas', label: 'Parcerias e entregas', icon: MessageSquare, key: 'applications' },
    { href: '/propostas', label: 'Propostas recebidas', icon: MessageSquare, key: 'proposals' },
    { href: '/conteudos', label: 'Meu calendário', icon: Video, key: 'calendar' },
    { href: '/comunidade/painel', label: 'Minha comunidade', icon: Users, key: 'community' },
  ]
  return <main className={styles.workspace}>
    <aside className={styles.sidebar}>
      <div className={styles.workspaceName}><Link href={brand ? '/marcas/painel' : '/painel'}>{brand ? <Building2 size={20} /> : <CircleUserRound size={20} />}<span>{brand ? 'Espaço da marca' : 'Meu espaço 1M'}</span></Link><button type="button" className={styles.workspaceToggle} aria-expanded={menuOpen} aria-controls="workspace-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Fechar' : 'Menu'}<ArrowUpRight size={15} aria-hidden="true" /></button></div>
      <div id="workspace-navigation" className={`${styles.workspaceNavigation} ${menuOpen ? styles.navigationOpen : ''}`} onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); event.currentTarget.previousElementSibling?.querySelector('button')?.focus() } }}>
      <nav aria-label={brand ? 'Painel da marca' : 'Painel do creator'}>{links.map(link => <Link href={link.href} key={link.key} aria-current={link.key === active ? 'page' : undefined} onClick={() => setMenuOpen(false)}><link.icon size={18} aria-hidden="true" />{link.label}</Link>)}</nav>
      <div className={styles.sidebarBottom}><Link href={brand ? '/marcas#encontrar' : '/campanhas'}>{brand ? 'Encontrar creators' : 'Encontrar campanhas'}<ArrowUpRight size={16} /></Link><Link href="/#mapa"><Grid2X2 size={17} />Explorar o mapa</Link><Link href={brand ? '/painel' : '/marcas/painel'}>{brand ? 'Ir para meu espaço creator' : 'Entrar como empresa'}<ArrowUpRight size={16} /></Link></div>
      </div>
    </aside>
    <div className={styles.workspaceBody}>{children}</div>
  </main>
}

export function WorkspaceHeading({ title, description, action }: { title: string, description: string, action?: ReactNode }) {
  return <header className={styles.workspaceHeading}><div><h1>{title}</h1><p>{description}</p></div>{action}</header>
}

export function EmptyState({ title, children, href, action }: { title: string, children: ReactNode, href?: string, action?: string }) {
  return <div className={styles.empty}><h3>{title}</h3><p>{children}</p>{href && <Link href={href} className="btn-secondary">{action}<ArrowUpRight size={17} /></Link>}</div>
}
