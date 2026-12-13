import Link from 'next/link'
import { ArrowUpRight, Clapperboard, FileText, Grid2X2, Link2, MapPin, Play } from 'lucide-react'
import type { Block } from '@/lib/db/schema'
import { NICHE_LABELS } from '@/types'
import { portfolioItems, profileLinks, rateItems, safeHttps } from '@/lib/network'
import { SOCIAL_CONFIG } from '@/lib/socialConfig'
import { Brand } from '@/components/ui/Brand'
import { SendBriefingButton } from '@/components/proposals/SendBriefingButton'
import { FavoriteButton } from './FavoriteButton'
import { ShareButton } from '@/app/influencer/[handle]/ShareButton'
import { QrCodeButton } from '@/app/influencer/[handle]/QrCodeButton'
import styles from './profile.module.css'

export function PublicCreator({ block, shareUrl }: { block: Block, shareUrl: string }) {
  const works = portfolioItems(block.ugcPortfolio)
  if (safeHttps(block.videoUrl) && !works.some(work => work.url === block.videoUrl)) works.unshift({ label: 'Vídeo em destaque', url: block.videoUrl })
  const rates = rateItems(block.ugcRateCard)
  const links = profileLinks(block.customLinks)
  const socials: { label: string, href: string }[] = SOCIAL_CONFIG.flatMap(social => {
    const value = social.key === 'instagramUrl' ? (block.primaryPlatform === 'instagram' ? `https://instagram.com/${block.instagramHandle}` : null) : (block as unknown as Record<string, unknown>)[social.key]
    return safeHttps(value) ? [{ label: social.label, href: value }] : []
  })
  const whatsapp = block.whatsappUrl?.replace(/\D/g, '')
  if (safeHttps(block.websiteUrl)) socials.push({ label: 'Meu site', href: block.websiteUrl })
  if (whatsapp && whatsapp.length >= 10 && whatsapp.length <= 15) socials.push({ label: 'WhatsApp', href: `https://wa.me/${whatsapp}` })
  const allLinks = [...socials, ...links.map(link => ({ label: link.label, href: link.url }))]
  return <main className={styles.page}><header className={styles.topbar}><Brand compact /><Link href="/creators">Criar minha página grátis<ArrowUpRight size={15} /></Link></header><div className={styles.layout}>
    <aside className={styles.identity}><div className={styles.portrait}>{safeHttps(block.avatarUrl) ? <img src={block.avatarUrl} alt={`Retrato de ${block.displayName}`} /> : block.displayName.slice(0, 2).toUpperCase()}<span>{NICHE_LABELS[block.niche]}{block.isUgcCreator && <Clapperboard size={17} aria-label="Cria conteúdo UGC para marcas" />}</span></div><h1>{block.displayName}</h1><p className={styles.handle}>/{block.instagramHandle}</p>{block.city && <p className={styles.location}><MapPin size={14} />{block.city}</p>}{block.bio && <p className={styles.bio}>{block.bio}</p>}<div className={styles.profileActions}><ShareButton url={shareUrl} blockId={block.id} /><QrCodeButton url={shareUrl} blockId={block.id} /><FavoriteButton blockId={block.id} /></div>{block.pixelCount > 0 && <Link href={`/?highlight=${encodeURIComponent(block.instagramHandle)}#mapa`} className={styles.mapLink}><Grid2X2 size={17} />Meu lugar no mapa 1M<ArrowUpRight size={16} /></Link>}<p className={styles.identityNote}>Informações e redes declaradas pelo creator.{block.followers ? ` ${block.followers} seguidores informados.` : ''}</p></aside>
    <div className={styles.content}><nav className={styles.tabs} aria-label="Nesta página"><a href="#links">Meus links</a><a href="#trabalhos">Meu trabalho</a><a href="#parceria">Para marcas<ArrowUpRight size={13} /></a></nav>
      <section id="links" className={styles.section}><h2>Meus links. Meus caminhos.</h2>{allLinks.length ? <div className={styles.links}>{allLinks.map((link, index) => <a key={`${index}-${link.href}`} className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer" data-track="click"><Link2 size={18} /><span>{link.label}</span><ArrowUpRight size={18} /></a>)}</div> : <p className={styles.empty}>Este creator está preparando seus links.</p>}</section>
      <section id="trabalhos" className={styles.section}><h2>Meu trabalho em ação.</h2>{works.length ? <div className={styles.workGrid}>{works.map((work, index) => <a href={work.url} target="_blank" rel="noopener noreferrer" key={`${index}-${work.url}`} className={styles.work}><div className={styles.workCover}><Play size={30} strokeWidth={1.5} aria-hidden="true" /><span>Vídeo ou projeto · abrir link externo</span></div><div className={styles.workCaption}><span>{work.label}</span><ArrowUpRight size={17} /></div></a>)}</div> : <p className={styles.empty}>Os exemplos de trabalho aparecerão aqui quando o creator adicionar seu portfólio.</p>}</section>
      {rates.length > 0 && <section className={styles.section}><h2>O que podemos criar juntos.</h2><div className={styles.rates}>{rates.map((rate, index) => <div key={index} className={styles.rate}><strong>{rate.deliverable}</strong><span>{rate.price}</span></div>)}</div><p style={{ marginTop: 15 }}>Referências informadas pelo creator. Escopo, direitos, prazo e valor final são alinhados em cada parceria.</p></section>}
      <section id="parceria" className={styles.brief}><h2>Sua marca. Uma ideia. Vamos conversar?</h2><p>Conte o que precisa criar, para quando e em quais condições. O creator recebe sua proposta para analisar.</p><SendBriefingButton blockId={block.id} instagramHandle={block.instagramHandle} className="" /><Link href={`/influencer/${block.instagramHandle}/midia-kit`}><FileText size={15} />Ver mídia kit<ArrowUpRight size={15} /></Link></section>
    </div>
  </div><footer className={styles.footer}><span>Seu trabalho merece um lugar só seu.</span><Link href="/criar">Monte sua página na 1M<ArrowUpRight size={14} /></Link></footer></main>
}
