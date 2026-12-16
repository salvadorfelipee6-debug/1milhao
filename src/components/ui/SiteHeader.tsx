'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Brand } from './Brand'
import { MobileNav } from './MobileNav'
import { audienceNavigation, routeAudience, type Audience, type NavigationLink } from './audience-navigation'
import styles from './SiteHeader.module.css'

type OpenMenu = 'platform' | 'start' | 'login' | 'mobile'
const preferenceKey = '1m-navigation-audience'
const commonLinks: NavigationLink[] = [{ href: '/#mapa', label: 'O mapa' }, { href: '/ferramentas', label: 'Ferramentas grátis' }]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState<OpenMenu | null>(null)
  const [remembered, setRemembered] = useState<Audience | null>(null)
  const header = useRef<HTMLElement>(null)
  const triggers = useRef<Partial<Record<OpenMenu, HTMLButtonElement | null>>>({})
  const knownAudience = routeAudience(pathname)
  const audience = pathname === '/' ? null : knownAudience || remembered
  const area = audience ? audienceNavigation[audience] : null

  function remember(value: Audience) {
    setRemembered(value)
    try { sessionStorage.setItem(preferenceKey, value) } catch {}
  }
  useEffect(() => {
    setOpen(null)
    const query = new URLSearchParams(window.location.search)
    const destination = query.get('redirect_url') || ''
    const role = routeAudience(pathname) || (query.get('visao') === 'marca' || destination.startsWith('/marcas/') ? 'brand' : destination === '/painel' ? 'creator' : null)
    if (role) { remember(role); return }
    try { const saved = sessionStorage.getItem(preferenceKey); if (saved === 'creator' || saved === 'brand') setRemembered(saved) } catch {}
  }, [pathname])
  useEffect(() => {
    if (!open) return
    function close(event: KeyboardEvent) { if (event.key === 'Escape') { setOpen(null); triggers.current[open!]?.focus() } }
    function outside(event: PointerEvent) { if (!header.current?.contains(event.target as Node)) setOpen(null) }
    document.addEventListener('keydown', close); document.addEventListener('pointerdown', outside)
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside) }
  }, [open])

  if (pathname.startsWith('/exemplos/')) return <MobileNav />
  if (pathname.startsWith('/influencer/')) return null

  const current = (href: string) => !href.includes('#') && !href.includes('?') && pathname === href
  function toggle(menu: OpenMenu) { setOpen(open === menu ? null : menu) }
  const trigger = (menu: OpenMenu, label: string, className = styles.trigger) => <button type="button" ref={element => { triggers.current[menu] = element }} className={className} aria-expanded={open === menu} aria-controls={`navigation-${menu}`} onClick={() => toggle(menu)}>{label}<ChevronDown size={14} aria-hidden="true" /></button>
  const choices = (login: boolean) => (['creator', 'brand'] as const).map(role => {
    const choice = audienceNavigation[role]
    return <Link href={login ? choice.panel : choice.start} key={role} onClick={() => { remember(role); setOpen(null) }}><span>Sou {role === 'creator' ? 'creator' : 'uma empresa'}<small>{login ? `Entrar no ${role === 'creator' ? 'meu painel' : 'painel da empresa'}.` : role === 'creator' ? 'Garantir meu link na bio e apresentar meu trabalho.' : 'Encontrar creators e preparar uma campanha.'}</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>
  })
  const menuLink = (link: NavigationLink) => <Link key={link.href} href={link.href} aria-current={current(link.href) ? 'page' : undefined} onClick={() => setOpen(null)}><span>{link.label}{link.description && <small>{link.description}</small>}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>

  return <header className={`${styles.header} ${pathname === '/' ? styles.home : ''}`} ref={header} data-site-navigation onClick={event => { if (event.target instanceof Element && event.target.closest('a[href]')) setOpen(null) }}>
    <div className={styles.inner}>
      <Brand />
      <div className={styles.audience}><span>Comece aqui</span><nav className={styles.switch} aria-label="Escolha seu caminho">{(['creator', 'brand'] as const).map(role => <Link key={role} href={audienceNavigation[role].landing} data-active={audience === role} aria-current={audience === role ? 'true' : undefined} onClick={() => { remember(role); setOpen(null) }}>{audienceNavigation[role].label}</Link>)}</nav></div>
      <nav className={styles.nav} aria-label="Navegação principal">{commonLinks.map(link => <Link key={link.href} href={link.href} aria-current={current(link.href) ? 'page' : undefined}>{link.label}</Link>)}{area && <>{trigger('platform', 'Plataforma')}<Link href={`${area.landing}#como-funciona`} className={styles.contextLink}>Como funciona</Link></>}</nav>
      <div className={styles.actions}>{area ? <Link className={styles.enter} href={area.panel} aria-label={`Entrar como ${area.label}`}>Entrar</Link> : trigger('login', 'Entrar')}{area ? <Link className={styles.start} href={area.start}><span className={styles.longAction}>{area.action}</span><span className={styles.shortAction}>{area.mobileAction}</span><ArrowUpRight size={16} aria-hidden="true" /></Link> : trigger('start', 'Começar', styles.start)}<button type="button" className={styles.menuButton} ref={element => { triggers.current.mobile = element }} aria-label={open === 'mobile' ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open === 'mobile'} aria-controls="navigation-mobile" onClick={() => toggle('mobile')}>{open === 'mobile' ? <X size={23} /> : <Menu size={23} />}</button></div>
    </div>
    {open === 'platform' && area && <nav id="navigation-platform" className={`${styles.popover} ${styles.platform}`} aria-label={`Plataforma para ${area.label}`}>{area.links.map(menuLink)}</nav>}
    {(open === 'start' || open === 'login') && <nav id={`navigation-${open}`} className={styles.popover} aria-label={open === 'start' ? 'Como você quer começar?' : 'Escolha seu painel'}>{choices(open === 'login')}</nav>}
    {open === 'mobile' && <nav id="navigation-mobile" className={`${styles.popover} ${styles.mobileMenu}`} aria-label="Menu completo"><div className={styles.mobileGroup}>{commonLinks.map(menuLink)}</div>{area ? <><div className={styles.mobileGroup}><span>Para {area.label}</span>{area.links.map(menuLink)}{menuLink({ href: `${area.landing}#como-funciona`, label: 'Como funciona' })}</div><div className={styles.mobileGroup}>{menuLink({ href: area.panel, label: `Entrar como ${area.label}` })}</div></> : <><div className={styles.mobileGroup}><span>Começar agora</span>{choices(false)}</div><div className={styles.mobileGroup}><span>Já tenho uma conta</span>{choices(true)}</div></>}</nav>}
  </header>
}
