'use client'

import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, Clapperboard, MapPin } from 'lucide-react'
import { NICHE_LABELS } from '@/types'
import type { PublicBlock } from '@/lib/db/blocks'
import { FavoriteButton } from '@/components/network/FavoriteButton'
import { portfolioItems } from '@/lib/network'
import styles from '@/components/network/network.module.css'

interface Props { blocks: PublicBlock[], initialNiche: string, initialKeyword: string, initialCity: string, initialMinPixels: number, initialUgcOnly: boolean, savedIds: string[] }

export function MarcasClient({ blocks, initialNiche, initialKeyword, initialCity, initialMinPixels, initialUgcOnly, savedIds }: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [keyword, setKeyword] = useState(initialKeyword)
  const [city, setCity] = useState(initialCity)
  const [niche, setNiche] = useState(initialNiche)
  const [ugc, setUgc] = useState(initialUgcOnly)
  const [pixels, setPixels] = useState(initialMinPixels)
  useEffect(() => { setKeyword(initialKeyword); setCity(initialCity); setNiche(initialNiche); setUgc(initialUgcOnly); setPixels(initialMinPixels) }, [initialKeyword, initialCity, initialNiche, initialUgcOnly, initialMinPixels])
  function apply(next: Partial<{ keyword: string, city: string, niche: string, ugc: boolean, pixels: number }> = {}) {
    const values = { keyword, city, niche, ugc, pixels, ...next }
    const params = new URLSearchParams()
    if (values.keyword.trim()) params.set('keyword', values.keyword.trim())
    if (values.city.trim()) params.set('city', values.city.trim())
    if (values.niche) params.set('niche', values.niche)
    if (values.ugc) params.set('ugc', '1')
    if (values.pixels) params.set('minPixels', String(values.pixels))
    startTransition(() => router.push(`/marcas${params.size ? `?${params}` : ''}#encontrar`, { scroll: false }))
  }
  const hasFilters = !!(initialNiche || initialKeyword || initialCity || initialMinPixels || initialUgcOnly)
  return <div aria-busy={pending}>
    <form className={styles.searchForm} onSubmit={event => { event.preventDefault(); apply() }}><label>Quem você procura?<input name="keyword" value={keyword} onChange={event => setKeyword(event.target.value)} placeholder="Nome, @ ou palavra na apresentação" maxLength={100} /></label><label>Cidade<input name="city" value={city} onChange={event => setCity(event.target.value)} placeholder="Onde o creator está" maxLength={80} /></label><button className="btn-primary" disabled={pending}>{pending ? 'Buscando…' : 'Encontrar creators'}<ArrowUpRight size={17} /></button></form>
    <div className={styles.filters} role="group" aria-label="Filtrar creators por nicho"><button type="button" aria-pressed={!niche} disabled={pending} onClick={() => { setNiche(''); apply({ niche: '' }) }}>Todos</button>{Object.entries(NICHE_LABELS).map(([value, label]) => <button type="button" key={value} aria-pressed={niche === value} disabled={pending} onClick={() => { setNiche(value); apply({ niche: value }) }}>{label}</button>)}</div>
    <div className={styles.filterExtra}><label><input type="checkbox" checked={ugc} disabled={pending} onChange={event => { setUgc(event.target.checked); apply({ ugc: event.target.checked }) }} />Cria conteúdo UGC para marcas</label><label>Presença no mapa<select value={pixels} disabled={pending} onChange={event => { setPixels(Number(event.target.value)); apply({ pixels: Number(event.target.value) }) }}><option value={0}>Todos, incluindo perfis gratuitos</option><option value={1}>Tem espaço no mapa</option><option value={100}>100+ pixels</option><option value={400}>400+ pixels</option><option value={900}>900+ pixels</option><option value={2500}>2.500+ pixels</option></select></label>{hasFilters && <button type="button" disabled={pending} onClick={() => { setKeyword(''); setCity(''); setNiche(''); setUgc(false); setPixels(0); apply({ keyword: '', city: '', niche: '', ugc: false, pixels: 0 }) }}>Limpar filtros</button>}</div>
    <div className={styles.resultCount} aria-live="polite"><span>{pending ? 'Atualizando seleção…' : `${blocks.length}${blocks.length === 200 ? '+' : ''} ${blocks.length === 1 ? 'perfil disponível' : 'perfis disponíveis'}`}</span><span>Informações e métricas declaradas pelos creators.</span></div>
    {blocks.length ? <div className={styles.creatorGrid}>{blocks.map(block => { const works = portfolioItems(block.ugcPortfolio); return <article key={block.id} className={styles.creatorCard}><Link href={`/influencer/${block.instagramHandle}`} className={styles.creatorVisual} aria-label={`Conhecer ${block.displayName}`}>{block.avatarUrl ? <img src={block.avatarUrl} alt="" loading="lazy" /> : (block.displayName || block.instagramHandle).slice(0, 2).toUpperCase()}<span>{NICHE_LABELS[block.niche]}</span></Link><div className={styles.creatorCardBody}><h3><Link href={`/influencer/${block.instagramHandle}`}>{block.displayName}</Link></h3><p>@{block.instagramHandle}</p><p className={styles.creatorBio}>{block.bio || 'Conheça as redes e os exemplos de trabalho deste creator.'}</p><div className={styles.creatorDetails}>{block.city && <span><MapPin size={13} />{block.city}</span>}{block.isUgcCreator && <span><Clapperboard size={13} />Cria UGC</span>}{works.length > 0 && <span>{works.length} {works.length === 1 ? 'trabalho' : 'trabalhos'}</span>}{block.followers && <span>{block.followers} seguidores informados</span>}</div><div className={styles.creatorActions}><FavoriteButton blockId={block.id} initialSaved={savedIds.includes(block.id)} /><Link href={`/influencer/${block.instagramHandle}`}>Ver portfólio<ArrowUpRight size={15} /></Link></div></div></article> })}</div> : <div className={styles.empty}><h3>{hasFilters ? 'Ainda não encontramos esse perfil.' : 'Os primeiros encontros começam aqui.'}</h3><p>{hasFilters ? 'Experimente outro nicho, cidade ou uma busca mais ampla. Você também pode publicar o que precisa e receber candidaturas.' : 'A rede está começando. Sua marca já pode apresentar um projeto para receber candidaturas quando houver creators interessados.'}</p><Link href="/marcas/painel?aba=nova" className="btn-primary">Preparar uma campanha<ArrowUpRight size={17} /></Link></div>}
  </div>
}
