import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getBlockByHandle, getBlockRanking } from '@/lib/db/blocks'
import { NICHE_LABELS } from '@/types'
import { SOCIAL_CONFIG } from '@/lib/socialConfig'
import { portfolioItems, profileLinks, rateItems, safeHttps } from '@/lib/network'
import { DownloadKitButton } from './DownloadKitButton'
import { PrintKitButton } from '@/components/network/PrintKitButton'
import { Brand } from '@/components/ui/Brand'
import styles from '@/components/network/profile.module.css'

interface Props { params: Promise<{ handle: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const block = await getBlockByHandle((await params).handle)
  return block ? { title: `Mídia kit de ${block.displayName}`, description: `Apresentação, portfólio e formatos de ${block.displayName}. Informações declaradas pelo creator.` } : { title: 'Mídia kit não encontrado' }
}
export const revalidate = 300
export default async function MidiaKitPage({ params }: Props) {
  const block = await getBlockByHandle((await params).handle)
  if (!block) notFound()
  const works = portfolioItems(block.ugcPortfolio), rates = rateItems(block.ugcRateCard), links = profileLinks(block.customLinks)
  const socials = SOCIAL_CONFIG.flatMap(s => {
    const href = s.key === 'instagramUrl' ? (block.primaryPlatform === 'instagram' ? `https://instagram.com/${block.instagramHandle}` : null) : (block as unknown as Record<string, unknown>)[s.key]
    return safeHttps(href) ? [{ label: s.label, href }] : []
  })
  const ranking = block.pixelCount > 0 ? await getBlockRanking(block.id) : null
  const kitData = { displayName: block.displayName, instagramHandle: block.instagramHandle, niche: NICHE_LABELS[block.niche], city: block.city, followers: block.followers, bio: block.bio, avatarUrl: block.avatarUrl, colorHex: '#2544d8', pixelCount: block.pixelCount, ranking, socials: socials.map(s => s.label), whatsappUrl: block.whatsappUrl }
  const allLinks = [...socials, ...links.map(link => ({ label: link.label, href: link.url }))]
  return <main className={styles.page}><div className={styles.kit}><nav className={styles.kitHeading}><Link href={`/influencer/${block.instagramHandle}`}>Voltar à página do creator</Link><Brand compact /></nav><header className={styles.kitTitle}>{safeHttps(block.avatarUrl) ? <img src={block.avatarUrl} alt="" /> : <div className={styles.kitAvatar}>{block.displayName.slice(0, 2).toUpperCase()}</div>}<div><h1>{block.displayName}</h1><p>Mídia kit · /{block.instagramHandle}<br />{NICHE_LABELS[block.niche]}{block.city ? ` · ${block.city}` : ''}</p></div></header>
    {block.bio && <section className={styles.section}><h2>Meu jeito de criar.</h2><p style={{ whiteSpace: 'pre-wrap' }}>{block.bio}</p></section>}
    <section className={styles.section}><h2>Presença e formatos.</h2><dl><div><dt>Conteúdo para marcas</dt><dd>{block.isUgcCreator ? 'Produz conteúdo UGC' : 'Converse sobre os formatos disponíveis'}</dd></div>{block.followers && <div><dt>Seguidores informados pelo creator</dt><dd>{block.followers}</dd></div>}{block.pixelCount > 0 && <div><dt>Espaço no mapa 1M</dt><dd>{block.pixelCount.toLocaleString('pt-BR')} pixels · compra única</dd></div>}</dl></section>
    {works.length > 0 && <section className={styles.section}><h2>Vídeos e projetos.</h2><div className={styles.kitLinks}>{works.map((work, index) => <a key={index} href={work.url} target="_blank" rel="noopener noreferrer"><span>{work.label}</span><ArrowUpRight size={16} /></a>)}</div></section>}
    {rates.length > 0 && <section className={styles.section}><h2>O que podemos criar.</h2><div className={styles.rates}>{rates.map((rate, index) => <div className={styles.rate} key={index}><strong>{rate.deliverable}</strong><span>{rate.price}</span></div>)}</div><p>Preços de referência. Quantidade, direitos de uso, prazo e valor final dependem do acordo.</p></section>}
    {allLinks.length > 0 && <section className={styles.section}><h2>Me encontre também.</h2><div className={styles.kitLinks}>{allLinks.map((link, index) => <a href={link.href} key={index} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={16} /></a>)}</div></section>}
    <p className={styles.kitNote}>Informações fornecidas pelo creator, sem verificação automática de audiência ou métricas sociais. O tamanho do espaço no mapa representa a área comprada. Para uma parceria, confirme escopo, direitos e pagamento diretamente com o creator.</p><div className={styles.kitActions}><PrintKitButton /><DownloadKitButton data={kitData} /><Link className="btn-secondary" href={`/influencer/${block.instagramHandle}#parceria`}>Enviar proposta<ArrowUpRight size={16} /></Link></div>
  </div></main>
}
