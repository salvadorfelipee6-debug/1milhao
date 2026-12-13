'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Check, Menu, MousePointer2, Plus, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { GridBlock, GridStats } from '@/types'
import { PixelGrid } from '@/components/grid/PixelGrid'
import styles from './home.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const paths = [
  {
    label: 'Sua comunidade', title: 'Tem espaço para o seu jeito de criar.',
    description: 'Entre para uma comunidade gratuita de criadores. Aprenda a preparar seu trabalho, tire dúvidas com a equipe e acompanhe convites para parcerias.',
    points: ['Conte o que você gosta de criar e quando pode participar', 'Aprenda no seu ritmo, com seu progresso salvo', 'Veja as condições de cada convite antes de aceitar'],
    action: 'Conhecer a comunidade', href: '/comunidade', image: 'creator', alt: 'Gravação de conteúdo com um celular e tripé',
    imageText: 'Uma boa ideia fica maior quando encontra companhia.',
  },
  {
    label: 'Sua página', title: 'Seu trabalho merece mais que um @.',
    description: 'Monte uma página gratuita com suas redes, portfólio e links. Um endereço para mostrar o que você faz, na bio e nas conversas com marcas.',
    points: ['TikTok, Instagram, YouTube e seus outros links', 'Sua apresentação e seus melhores trabalhos juntos', 'Perfil gratuito, independente do espaço no mapa'],
    action: 'Montar minha página', href: '/criar', image: 'style', alt: 'Retrato editorial de uma mulher de cabelo cacheado e blusa amarela',
    imageText: 'Todas as suas versões. Um lugar que é seu.',
  },
  {
    label: 'Suas parcerias', title: 'Conteúdo bom encontra novos caminhos.',
    description: 'Mostre seus exemplos, conheça os trabalhos publicados por marcas e acompanhe as parcerias da comunidade. Leia o que será pedido antes de aceitar.',
    points: ['Saiba o que criar, para quando e em quais condições', 'Crie vídeos para marcas, mesmo com poucos seguidores', 'Aceite o convite e acompanhe a revisão pelo painel'],
    action: 'Ver parcerias', href: '/campanhas', image: 'food', alt: 'Criadora gravando uma receita com o celular na cozinha',
    imageText: 'Da sua ideia para a próxima conversa com uma marca.',
  },
]

const photos = [
  { file: 'photographer', label: 'Um olhar próprio.', alt: 'Fotógrafo com câmera em frente a uma porta azul' },
  { file: 'style', label: 'Seu jeito de ser.', alt: 'Retrato editorial de mulher com cabelo cacheado' },
  { file: 'portrait', label: 'Ideias sem molde.', alt: 'Retrato de moda com cabelos coloridos sobre fundo coral' },
  { file: 'food', label: 'Histórias para contar.', alt: 'Produção de conteúdo de gastronomia com um celular' },
]

const navigation = [['O mapa', '#mapa'], ['Para creators', '/creators'], ['Por onde começar', '/comecar'], ['A comunidade', '#comunidade'], ['Ferramentas grátis', '/ferramentas'], ['Para marcas', '#marcas'], ['Parcerias', '/campanhas'], ['Meu perfil', '/meu-perfil'], ['Entrar', '/entrar']] as const

const questions = [
  ['Preciso ter muitos seguidores para participar?', 'Não. A comunidade recebe quem está começando e quem já tem uma audiência. Em trabalhos UGC, seu portfólio e sua capacidade de produzir conteúdo podem ser mais relevantes que o número de seguidores. Cada oportunidade informa seus critérios.'],
  ['A comunidade é gratuita?', 'Sim. A inscrição, a trilha de preparação e o acompanhamento de convites são gratuitos. Ter um perfil ou participar da comunidade não exige comprar espaço no mapa.'],
  ['Participar garante campanhas ou renda?', 'Não. A inscrição passa por análise e os convites dependem de adequação ao projeto, disponibilidade e critérios da marca. Remuneração, comissão, entregas e prazos devem estar no briefing de cada parceria.'],
  ['O meu espaço no mapa fica para sempre?', 'Sim. Você escolhe uma área disponível a partir de 1 pixel e paga R$ 0,99 por pixel uma única vez. Depois da confirmação do pagamento, seu espaço permanece no mapa, sem mensalidade e sem renovação. O tamanho do bloco representa a área escolhida, não o número de seguidores.'],
  ['A plataforma conecta minhas contas das redes sociais?', 'Você adiciona links públicos para suas redes. Isso não conecta as contas, não verifica suas métricas e não publica conteúdos automaticamente.'],
]

function Action({ href, children, light = false }: { href: string, children: ReactNode, light?: boolean }) {
  return <Link href={href} className={`${styles.action} ${light ? styles.lightAction : ''}`}>
    <span>{children}</span><ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" />
  </Link>
}

export function CreatorHome({ blocks, stats, highlight }: { blocks: GridBlock[], stats: GridStats, highlight?: string }) {
  const root = useRef<HTMLElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePath, setActivePath] = useState(0)
  const path = paths[activePath] ?? paths[0]!

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add({ motion: '(prefers-reduced-motion: no-preference)', phone: '(max-width: 800px)', desktop: '(min-width: 801px)' }, context => {
      if (!context.conditions?.motion) return
      const phone = Boolean(context.conditions.phone)
      const title = root.current?.querySelectorAll('[data-title-line]')
      if (title) gsap.from(title, { y: 35, duration: 1.25, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' })
      const frames = gsap.utils.toArray<HTMLElement>('[data-photo-frame]', root.current)
      const band = root.current?.querySelector<HTMLElement>('[data-photo-band]')
      if (!band) return
      // The same photographic fan now resolves while its content is still visible.
      // Arrival, scroll and pointer tilt use separate layers; map geometry stays stable.
      const sceneEnd = () => gsap.utils.clamp(250, 400, window.innerHeight * .4)
      const scrollScene = () => ({ trigger: band, start: 0, end: sceneEnd, scrub: .35, invalidateOnRefresh: true })
      gsap.fromTo(band, { rotationX: phone ? 10 : 20, scale: phone ? .94 : .9, transformPerspective: 1200 }, {
        rotationX: 0, scale: 1, ease: 'none',
        scrollTrigger: scrollScene(),
      })
      const fanRotations = [-14, 9, -11, 14]
      frames.forEach((frame, i) => {
        gsap.fromTo(frame, {
          x: !phone && i === 0 ? 24 : ((i - 1.5) / 1.5) * (phone ? 20 : 48),
          y: phone ? (i % 2 ? 18 : -24) : (i % 2 ? 44 : -44),
          yPercent: 0, rotation: fanRotations[i],
        }, {
          x: 0, y: 0, rotation: 0, yPercent: i % 2 ? -8 : 5, ease: 'none',
          scrollTrigger: scrollScene(),
        })
        const arrival = frame.querySelector('[data-photo-arrival]')
        if (arrival) gsap.fromTo(arrival, { y: phone ? 20 : 36, clipPath: 'inset(0 0 24% 0)' }, {
          y: 0, clipPath: 'inset(0 0 0% 0)', duration: .85, delay: i * .07, ease: 'expo.out', clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: band, start: 'top 95%', once: true },
        })
        const photo = frame.querySelector('img')
        if (photo) gsap.fromTo(photo, { scale: 1.12, yPercent: -3 }, {
          scale: 1.04, yPercent: 3, ease: 'none',
          scrollTrigger: scrollScene(),
        })
      })
      // Only the decorative edge masks are clipped, so mobile fixed selection stays free.
      gsap.fromTo('[data-map-mask]', { clipPath: 'inset(0 0% 0 0%)', autoAlpha: 1 }, {
        clipPath: (_, target) => (target as HTMLElement).dataset.mapMask === 'left' ? 'inset(0 100% 0 0%)' : 'inset(0 0% 0 100%)', ease: 'none',
        scrollTrigger: { trigger: '#mapa', start: 'top 95%', end: 'top 25%', scrub: 0.5 },
      })
      gsap.fromTo('[data-statement-word]', { color: '#bac6ff' }, {
        color: '#ffffff', stagger: 0.2, ease: 'none',
        scrollTrigger: { trigger: '[data-statement]', start: 'top 82%', end: 'bottom 48%', scrub: true },
      })
      const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
      const cleanups: (() => void)[] = []
      if (finePointer) frames.forEach(frame => {
        const surface = frame.querySelector<HTMLElement>('[data-photo-surface]')
        if (!surface) return
        const rotateX = gsap.quickTo(surface, 'rotationX', { duration: 0.6, ease: 'power3.out' })
        const rotateY = gsap.quickTo(surface, 'rotationY', { duration: 0.6, ease: 'power3.out' })
        const move = (event: PointerEvent) => {
          const rect = frame.getBoundingClientRect()
          rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * 12)
          rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 12)
        }
        const leave = () => { rotateX(0); rotateY(0) }
        frame.addEventListener('pointermove', move)
        frame.addEventListener('pointerleave', leave)
        cleanups.push(() => { frame.removeEventListener('pointermove', move); frame.removeEventListener('pointerleave', leave) })
      })
      return () => cleanups.forEach(cleanup => cleanup())
    })
    return () => media.revert()
  }, { scope: root })

  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % paths.length
    else if (event.key === 'ArrowLeft') next = (index + paths.length - 1) % paths.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = paths.length - 1
    else return
    event.preventDefault()
    setActivePath(next)
    tabRefs.current[next]?.focus()
  }

  return <main ref={root} className={styles.home}>
    <a className={styles.skipLink} href="#conteudo">Pular para o conteúdo</a>
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="1 Milhão de Influencer, início"><span className={styles.logoMark}>1M<span /></span><span>milhão de<br /><strong>influencer.</strong></span></Link>
      <nav className={styles.desktopNav} aria-label="Navegação principal">
        <a href="#mapa">O mapa</a><Link href="/creators">Para creators</Link><a href="#comunidade">A comunidade</a><Link href="/ferramentas">Ferramentas grátis</Link><a href="#marcas">Para marcas</a>
      </nav>
      <div className={styles.headerActions}><Link href="/painel" className={styles.login}>Meu painel</Link><Link href="/criar" className={styles.headerCta}>Criar meu perfil <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <button className={styles.menuButton} type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-controls="home-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} onKeyDown={event => { if (event.key === 'Escape') setMenuOpen(false) }}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {menuOpen && <nav id="home-menu" className={styles.mobileMenu} aria-label="Navegação móvel" onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); root.current?.querySelector<HTMLButtonElement>('[aria-controls="home-menu"]')?.focus() } }}>
        {navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={20} aria-hidden="true" /></Link>)}
      </nav>}
    </header>

    <section id="conteudo" className={styles.hero}>
      <div className={styles.heroTop}>
        <h1><span data-title-line>Você cria<span className={styles.titlePortrait}><Image src="/images/home/style.jpg" alt="" width={100} height={100} priority sizes="100px" /></span></span><span data-title-line>A gente <em>conecta.</em></span></h1>
        <div className={styles.heroIntro}><p>Um milhão de pixels. Seu lugar para sempre. Pague uma vez pelo espaço no mapa, crie sua página grátis e conecte seu trabalho a novas possibilidades.</p></div>
      </div>
      <nav className={styles.heroChoices} aria-label="Escolha por onde começar">
        <Action href="#mapa"><span className={styles.choiceCopy}>Meu lugar para sempre<small>R$ 0,99/pixel · pagamento único</small></span></Action>
        <Action href="/criar"><span className={styles.choiceCopy}>Criar página de links<small>Página gratuita</small></span></Action>
        <Action href="/marcas"><span className={styles.choiceCopy}>Encontrar creators<small>Portfólio, campanhas e entregas</small></span></Action>
      </nav>
      <div className={styles.photoBand} data-photo-band>
        <div className={styles.bandNote}><span>O próximo encontro<br />pode mudar sua história.</span><ArrowDown size={28} strokeWidth={1.3} aria-hidden="true" /></div>
        {photos.map((photo, index) => <figure className={`${styles.photoFrame} ${styles[`frame${index}`]}`} key={photo.file} data-photo-frame>
          <div className={styles.photoSurface} data-photo-surface><div className={styles.photoArrival} data-photo-arrival><Image src={`/images/home/${photo.file}.jpg`} alt={photo.alt} width={900} height={1200} priority sizes="(max-width: 600px) 45vw, (max-width: 1000px) 25vw, 310px" /><figcaption>{photo.label}</figcaption></div></div>
        </figure>)}
        <a href="#comunidade" className={styles.roundLink} aria-label="Conhecer os caminhos da comunidade"><span>Vem fazer<br />parte.</span><ArrowDown size={23} aria-hidden="true" /></a>
      </div>
      <div className={styles.heroBottom}><p>CREATORS, IDEIAS E MARCAS. NO MESMO LUGAR.</p><a href="#mapa">Explore o mapa <ArrowDown size={15} aria-hidden="true" /></a></div>
    </section>

    <section id="mapa" className={styles.mapSection} aria-labelledby="mapa-titulo">
      <div className={styles.mapHeading}><div><h2 id="mapa-titulo">Um milhão de pixels.<br /><span>Seu lugar para sempre.</span></h2><p>Cada bloco leva a um perfil. Garanta o seu a partir de R$ 0,99: você paga uma vez e continua no mapa. Sem mensalidade. Sem renovação.</p></div><Link href="/descobrir" className={styles.textLink}>Conhecer quem cria <ArrowUpRight size={20} aria-hidden="true" /></Link></div>
      <div className={styles.mapReveal} data-map-reveal>
        <span className={`${styles.mapMask} ${styles.mapMaskLeft}`} data-map-mask="left" aria-hidden="true" /><span className={`${styles.mapMask} ${styles.mapMaskRight}`} data-map-mask="right" aria-hidden="true" />
        <div id="grade" className={styles.mapCanvas}><div className={styles.mapToolbar}><span><span /> O mapa da 1M</span><a href="/comprar">Ocupar um espaço <ArrowUpRight size={14} aria-hidden="true" /></a></div><PixelGrid initialBlocks={blocks} stats={stats} highlight={highlight} instructionIcon={<MousePointer2 size={13} className={styles.mapInstructionIcon} aria-hidden="true" />} />{stats.active === 0 && <div className={styles.emptyMapNote}><span className={styles.emptyPixels} aria-hidden="true"><i /><i /><i /><i /></span><h4>O mapa está começando.</h4><p>Seu trabalho pode ocupar<br />um dos primeiros espaços.</p><span>Toque e arraste para escolher sua área.</span></div>}</div>
      </div>
      <div id="precos" className={styles.mapStory}>
        <div><h3>Pague uma vez. Fique para sempre.</h3><p>Seu espaço custa R$ 0,99 por pixel, a partir de 1 pixel. Uma compra só, sem mensalidade e sem precisar renovar. Criar seu perfil continua sendo grátis.</p><p className={styles.mapFine}>O tamanho do bloco representa a área escolhida, não o tamanho da audiência.</p></div>
        <div className={styles.mapFigures}><span><strong>{stats.available.toLocaleString('pt-BR')}</strong> pixels disponíveis</span>{stats.active > 0 && <span><strong>{stats.active.toLocaleString('pt-BR')}</strong> perfis no mapa</span>}</div>
        <Action href="/comprar">Garantir meu espaço</Action>
      </div>
    </section>

    <section id="ferramentas" className={styles.toolsSection} aria-labelledby="ferramentas-titulo">
      <div><h2 id="ferramentas-titulo">Seu primeiro vídeo.<br /><span>Um passo de cada vez.</span></h2><p>Não sabe o que postar ou como começar? Escolha uma ideia, monte o que vai falar e ensaie. Depois, compare suas tentativas e melhore a próxima.</p><Action href="/comecar">Ver meu próximo passo</Action><p className={styles.toolsFine}>Sem criar conta. Com o celular que você já tem.</p></div>
      <div className={styles.toolsPaths}>
        <Link href="/aprender/tiktok-ugc"><span><strong>Aprenda TikTok e UGC de graça</strong><small>24 aulas práticas, exercícios e modelos para seu portfólio.</small></span><ArrowUpRight size={23} aria-hidden="true" /></Link>
        <Link href="/ferramentas?etapa=roteiro"><span><strong>Saiba o que falar e mostrar</strong><small>Ideias, começos diferentes e um roteiro para adaptar.</small></span><ArrowUpRight size={23} aria-hidden="true" /></Link>
        <Link href="/ferramentas?etapa=gravar"><span><strong>Ensaie, grave e aprenda</strong><small>Texto na tela, câmera e espaço para anotar seus resultados.</small></span><ArrowUpRight size={23} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="comunidade" className={styles.community}>
      <div id="como-funciona" className={styles.statement} data-statement><h2>{['Seu', 'talento', 'vai', 'mais', 'longe', 'com', 'gente', 'por', 'perto.'].map((word, i) => <span data-statement-word key={i}>{word}{' '}</span>)}</h2><p>Quem cria precisa de espaço para aparecer. E de companhia para continuar. A 1M reúne as duas coisas.</p></div>
      <div className={styles.pathTabs} role="tablist" aria-label="O que você encontra na 1M">{paths.map((item, index) => <button key={item.label} ref={node => { tabRefs.current[index] = node }} id={`home-tab-${index}`} type="button" role="tab" aria-selected={activePath === index} aria-controls="home-path-panel" tabIndex={activePath === index ? 0 : -1} onClick={() => setActivePath(index)} onKeyDown={event => tabKey(event, index)}>{item.label}<ArrowUpRight size={19} aria-hidden="true" /></button>)}</div>
      <div className={styles.pathPanel} id="home-path-panel" role="tabpanel" aria-labelledby={`home-tab-${activePath}`} key={activePath} tabIndex={0}>
        <div className={styles.pathCopy}><h3>{path.title}</h3><p>{path.description}</p><ul>{path.points.map(point => <li key={point}><Check size={17} strokeWidth={1.7} aria-hidden="true" /><span>{point}</span></li>)}</ul><Action href={path.href} light>{path.action}</Action></div>
        <div className={styles.pathPhoto}><Image src={`/images/home/${path.image}.jpg`} alt={path.alt} width={900} height={900} sizes="(max-width: 700px) 100vw, 50vw" /><span>{path.imageText}</span></div>
      </div>
      <div className={styles.communityFoot}><span>Começando agora ou criando há anos.</span><span>O espaço é seu também.</span></div>
    </section>

    <section id="marcas" className={styles.brands} aria-label="Para marcas"><div className={styles.brandIntro}><h2>A próxima boa ideia<br />tem alguém<br /><span>para criar.</span></h2></div><div className={styles.brandCopy}><p>Encontre creators por nicho e cidade, conheça portfólios e publique um briefing. Do conteúdo UGC à campanha com uma comunidade, a conversa começa com o trabalho certo.</p><div className={styles.brandLinks}><Link href="/marcas">Encontrar creators <ArrowUpRight size={23} aria-hidden="true" /></Link><Link href="/marcas/painel?aba=nova">Publicar uma campanha <ArrowUpRight size={23} aria-hidden="true" /></Link></div><span>Os dados dos perfis são informados pelos próprios creators.</span></div></section>

    <section className={styles.faqSection}><div><h2>Vamos tirar<br />do caminho<br /><span>as dúvidas.</span></h2><p>Para começar com o combinado claro.</p></div><div className={styles.faqList}>{questions.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={21} strokeWidth={1.5} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>

    <footer className={styles.footer}><div className={styles.footerTop}><h2>Seu próximo capítulo<br />começa com gente.</h2><Action href="/comunidade/participar">Quero fazer parte</Action></div><div className={styles.footerGrid}><Link href="/" className={styles.footerBrand}>1 milhão de<br />influencer<span>.</span></Link><div><span>Para quem cria</span><Link href="/creators">Para creators</Link><Link href="/painel">Meu painel</Link><Link href="/criar">Criar meu perfil</Link><Link href="/comunidade">Comunidade</Link><Link href="/campanhas">Campanhas</Link><Link href="/conteudos">Planejar conteúdo</Link></div><div><span>Explore</span><Link href="/marcas">Para marcas</Link><Link href="/descobrir">Descobrir creators</Link><Link href="/dicas">Dicas de crescimento</Link><Link href="/vitrine">Vitrine 1M</Link></div><div><span>Vamos conversar</span><Link href="/entrar">Entrar na minha conta</Link><Link href="/comunidade/regras">Regras da comunidade</Link><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos de uso</Link></div></div><div className={styles.footerBottom}><p>Feito para quem tem algo a criar.</p><a href="#conteudo">Voltar ao topo <ArrowUpRight size={16} aria-hidden="true" /></a></div></footer>
  </main>
}
