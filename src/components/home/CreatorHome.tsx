'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clapperboard, FileText, Grid2X2, LayoutDashboard, Link2, Mail, MousePointer2, Plus, Trophy, Users } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { GridBlock, GridStats } from '@/types'
import { PixelGrid } from '@/components/grid/PixelGrid'
import { OrbitScene, type OrbitPanel } from '@/components/ui/orbit-cards-hero'
import { TextReveal } from '@/components/ui/text-reveal'
import { ScrollRibbon, type RibbonPoint, type RibbonRect } from '@/components/ui/scroll-ribbon'
import { SOCIAL_CONFIG } from '@/lib/socialConfig'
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
    label: 'Seu link na bio', title: 'Seu trabalho merece mais que um @.',
    description: 'Garanta seu link na bio grátis: suas redes, seu portfólio e seus links em um endereço só. Para mostrar o que você faz na bio e nas conversas com marcas.',
    points: ['TikTok, Instagram, YouTube e seus outros links', 'Sua apresentação e seus melhores trabalhos juntos', 'Link na bio gratuito, independente do espaço no mapa'],
    action: 'Garantir meu link na bio', href: '/criar', image: 'style', alt: 'Retrato editorial de uma mulher de cabelo cacheado e blusa amarela',
    imageText: 'Tudo o que você cria. Em um link só.',
  },
  {
    label: 'Suas parcerias', title: 'Conteúdo bom encontra novos caminhos.',
    description: 'Mostre seus exemplos, conheça os trabalhos publicados por marcas e acompanhe as parcerias da comunidade. Leia o que será pedido antes de aceitar.',
    points: ['Saiba o que criar, para quando e em quais condições', 'Crie vídeos para marcas, mesmo com poucos seguidores', 'Aceite o convite e acompanhe a revisão pelo painel'],
    action: 'Ver parcerias', href: '/campanhas', image: 'food', alt: 'Criadora gravando uma receita com o celular na cozinha',
    imageText: 'Da sua ideia para a próxima conversa com uma marca.',
  },
]

// Anel do hero: o que a 1M oferece, girando em volta de quem cria.
// angle/arc em graus no anel; y e height em px do palco (ver orbit-cards-hero.tsx).
// Duas camadas, como no componente original: a de cima (y perto de -58) cruza testa e cabelo;
// a de baixo (y de 128 em diante) cruza bochechas e boca. O vão entre elas fica na linha dos olhos
// do retrato, então nenhum cartão cobre os olhos. Mudou y, height ou a posição do retrato? Medir uma volta inteira.
const orbitPanels: OrbitPanel[] = [
  // camada de cima
  { kind: 'card', angle: -18.1, arc: 34, y: -62, height: 84, tone: 'yellow', icon: <Grid2X2 />, title: 'Seu pixel', text: 'Para sempre no mapa.', highlight: true },
  { kind: 'card', angle: -103.8, arc: 30, y: -58, height: 92, tone: 'ink', icon: <FileText />, title: 'Mídia kit', text: 'Gerado do seu perfil.' },
  { kind: 'deep', angle: 112.6, arc: 20.8, y: -50, height: 90 },
  { kind: 'card', angle: 148, arc: 34, y: -58, height: 84, tone: 'cobalt', icon: <Users />, title: 'Comunidade', text: 'Aprenda junto, grátis.' },
  { kind: 'glass', angle: -146, arc: 22, y: -53, height: 92 },
  { kind: 'card', angle: -177, arc: 34, y: -58, height: 80, tone: 'lilac', icon: <Clapperboard />, title: 'Vídeos UGC', text: 'Crie para marcas.' },
  // camada de baixo
  { kind: 'card', angle: -4.9, arc: 34, y: 128, height: 74, tone: 'cobalt', icon: <Link2 />, title: 'Link na bio', text: 'Grátis, com seus links.' },
  { kind: 'card', angle: 47.3, arc: 38.9, y: 128, height: 72, tone: 'lilac', icon: <Mail />, title: 'Propostas', text: 'Direto no seu painel.' },
  { kind: 'photo', angle: -41.5, arc: 29.6, y: 136, height: 84, src: '/images/home/portrait.jpg', position: '50% 26%' },
  { kind: 'photo', angle: 44.3, arc: 29, y: 208, height: 74, src: '/images/home/photographer.jpg', position: '50% 30%' },
  { kind: 'photo', angle: -105.2, arc: 21, y: 132, height: 73, src: '/images/home/food.jpg', position: '50% 45%' },
  { kind: 'glass', angle: -127.3, arc: 16, y: 134, height: 78 },
  { kind: 'card', angle: 115.5, arc: 34, y: 142, height: 70, tone: 'yellow', icon: <Trophy />, title: 'Ranking', text: 'Seu nicho, sua posição.' },
  { kind: 'photo', angle: 178, arc: 26, y: 132, height: 84, src: '/images/home/creator.jpg' },
]

const heroSocials = [SOCIAL_CONFIG[0], SOCIAL_CONFIG[2], SOCIAL_CONFIG[1]]

// Trajeto da fita de rolagem (só no desktop). Ela sai da seta "Explore o mapa", passa ao lado do título
// do mapa, mergulha por baixo do mapa, desce pela margem direita, cruza o vão entre as colunas de
// Ferramentas e das dúvidas e some sob a comunidade, as marcas e o rodapé (que ficam por cima dela).
// Mudou a ordem ou o layout das seções? Conferir se a fita continua passando só por áreas vazias.
function ribbonRoute({ width }: { width: number }, rect: RibbonRect): RibbonPoint[] | null {
  const start = rect('[data-ribbon-start]'), heading = rect('#mapa-titulo'), map = rect('#grade'), story = rect('#precos')
  const tools = rect('#ferramentas'), toolsCopy = rect('#ferramentas > div:first-child'), toolsPaths = rect('[data-ribbon-tools]')
  const faq = rect('#duvidas'), faqCopy = rect('#duvidas > div:first-child'), faqList = rect('[data-ribbon-faq]'), footer = rect('footer')
  if (!start || !heading || !map || !story || !tools || !toolsCopy || !toolsPaths || !faq || !faqCopy || !faqList || !footer) return null
  const pad = Math.max(width * 0.045, (width - 1400) / 2)
  // Margem direita: no meio do respiro, mas nunca longe do conteúdo (em telas largas a curva viraria um grampo).
  const gutter = Math.min(width - pad / 2, width - pad + 64)
  const toolsGap = (toolsCopy.right + toolsPaths.left) / 2
  const faqGap = (faqCopy.right + faqList.left) / 2
  return [
    { x: start.right - 7, y: start.bottom + 6 },
    { x: Math.max(heading.right + 160, width * 0.8), y: heading.top + heading.height * 0.62 },
    { x: width * 0.72, y: map.top + 160 },
    { x: gutter, y: map.bottom - 90 },
    { x: gutter, y: story.bottom - 70 },
    { x: gutter - 90, y: tools.top + 34 },
    { x: toolsGap + 150, y: tools.top + 44 },
    { x: toolsGap, y: Math.min(toolsCopy.top, toolsPaths.top) + 60 },
    { x: toolsGap, y: tools.bottom + 160 },
    { x: faqGap, y: faq.top - 160 },
    { x: faqGap, y: faq.top + faq.height * 0.6 },
    { x: faqGap + 40, y: footer.top + 180 },
  ]
}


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
    media.add({ motion: '(prefers-reduced-motion: no-preference)' }, context => {
      if (!context.conditions?.motion) return
      const title = root.current?.querySelectorAll('[data-title-line]')
      if (title) gsap.from(title, { y: 35, duration: 1.25, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' })
      gsap.from('[data-hero-fade]', { y: 18, autoAlpha: 0, duration: 1, stagger: 0.08, delay: 0.25, ease: 'expo.out', clearProps: 'transform,opacity,visibility' })
      // Only the decorative edge masks are clipped, so mobile fixed selection stays free.
      gsap.fromTo('[data-map-mask]', { clipPath: 'inset(0 0% 0 0%)', autoAlpha: 1 }, {
        clipPath: (_, target) => (target as HTMLElement).dataset.mapMask === 'left' ? 'inset(0 100% 0 0%)' : 'inset(0 0% 0 100%)', ease: 'none',
        scrollTrigger: { trigger: '#mapa', start: 'top 95%', end: 'top 25%', scrub: 0.5 },
      })
      gsap.fromTo('[data-statement-word]', { color: '#bac6ff' }, {
        color: '#ffffff', stagger: 0.2, ease: 'none',
        scrollTrigger: { trigger: '[data-statement]', start: 'top 82%', end: 'bottom 48%', scrub: true },
      })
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
    <ScrollRibbon className={styles.ribbon} route={ribbonRoute} />

    <section id="conteudo" className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1><span data-title-line>Você cria</span><span data-title-line>A gente <em>conecta.</em></span></h1>
        <p className={styles.heroLead} data-hero-fade>Um milhão de pixels. Seu lugar para sempre, a partir de R$ 0,99, pago uma vez. E seu link na bio é grátis, com tudo o que você cria.</p>
        <div className={styles.heroActions} data-hero-fade>
          <a href="#mapa" className={styles.pillPrimary}>Garantir meu lugar<ArrowRight size={17} strokeWidth={2} aria-hidden="true" /></a>
          <Link href="/criar" className={styles.pillSecondary}><i aria-hidden="true"><Link2 size={14} strokeWidth={2.2} /></i>Garantir meu link na bio</Link>
        </div>
      </div>
      <OrbitScene
        className={styles.orbitScene}
        center={{ src: '/images/home/orbit-portrait.webp', cutout: true }}
        panels={orbitPanels}
        leftCard={{
          icon: <span className={styles.pixelMark} aria-hidden="true"><i /><i /><i /><i /></span>,
          title: <>Apareça<br />para sempre.</>,
          text: <>Para empresas e<br />novos seguidores.</>,
        }}
        leftBranch={{ icon: <LayoutDashboard />, title: 'Seu painel', text: 'Visitas e cliques' }}
        rightCard={{
          icon: <span className={styles.socialStack} aria-hidden="true">{heroSocials.map(social => <i key={social.key} style={{ background: social.bg, color: social.fg }}>{social.icon}</i>)}<i className={styles.socialMore}>+</i></span>,
          title: <>Todos os links.<br />Um link na bio.</>,
          text: <>Grátis e com<br />a sua cara.</>,
        }}
        rightBranch={{ icon: <LayoutDashboard />, title: 'Seu painel', text: 'Propostas de marcas' }}
        badge={{ href: '#comunidade', label: 'Vem fazer parte: conhecer a comunidade', ring: 'VEM FAZER PARTE • COMUNIDADE GRÁTIS • ' }}
        cornerLeft={<p>O próximo encontro<br />pode mudar sua história.</p>}
        cornerRight={<p>Do primeiro seguidor<br />ao próximo milhão.</p>}
      />
      <div className={styles.heroBottom}><p>CREATORS, IDEIAS E MARCAS. NO MESMO LUGAR.</p><a href="#mapa" data-ribbon-start>Explore o mapa <ArrowDown size={15} aria-hidden="true" /></a></div>
    </section>

    <section id="mapa" className={styles.mapSection} aria-labelledby="mapa-titulo">
      <div className={styles.mapHeading}><TextReveal as="h2" id="mapa-titulo" lineClassNames={[undefined, styles.mapAccent]}>{'Um milhão de pixels.\nSeu lugar para sempre.'}</TextReveal></div>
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
      <div><TextReveal as="h2" id="ferramentas-titulo" lineClassNames={[undefined, styles.mapAccent]}>{'Seu primeiro vídeo.\nUm passo de cada vez.'}</TextReveal><p>Não sabe o que postar ou como começar? Escolha uma ideia, monte o que vai falar e ensaie. Depois, compare suas tentativas e melhore a próxima.</p><Action href="/comecar">Ver meu próximo passo</Action><p className={styles.toolsFine}>Sem criar conta. Com o celular que você já tem.</p></div>
      <div className={styles.toolsPaths} data-ribbon-tools>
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

    <section id="duvidas" className={styles.faqSection}><div><TextReveal as="h2" lineClassNames={[undefined, undefined, styles.mapAccent]}>{'Vamos tirar\ndo caminho\nas dúvidas.'}</TextReveal><p>Para começar com o combinado claro.</p></div><div className={styles.faqList} data-ribbon-faq>{questions.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={21} strokeWidth={1.5} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>

    <footer className={styles.footer}><div className={styles.footerTop}><h2>Seu próximo capítulo<br />começa com gente.</h2><Action href="/comunidade/participar">Quero fazer parte</Action></div><div className={styles.footerGrid}><Link href="/" className={styles.footerBrand}>1 milhão de<br />influencer<span>.</span></Link><div><span>Para quem cria</span><Link href="/creators">Para creators</Link><Link href="/painel">Meu painel</Link><Link href="/criar">Link na bio grátis</Link><Link href="/comunidade">Comunidade</Link><Link href="/campanhas">Campanhas</Link><Link href="/conteudos">Planejar conteúdo</Link></div><div><span>Explore</span><Link href="/marcas">Para marcas</Link><Link href="/descobrir">Descobrir creators</Link><Link href="/dicas">Dicas de crescimento</Link><Link href="/vitrine">Vitrine 1M</Link></div><div><span>Vamos conversar</span><Link href="/entrar">Entrar na minha conta</Link><Link href="/comunidade/regras">Regras da comunidade</Link><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos de uso</Link></div></div><div className={styles.footerBottom}><p>Feito para quem tem algo a criar.</p><a href="#conteudo">Voltar ao topo <ArrowUpRight size={16} aria-hidden="true" /></a></div></footer>
  </main>
}
