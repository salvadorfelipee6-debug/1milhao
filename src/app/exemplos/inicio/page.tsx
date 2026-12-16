import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArrowUpRight, Clapperboard, Link2, Search, Sparkles } from 'lucide-react'
import { getActiveBlocksForGrid, getGridStats } from '@/lib/db/blocks'
import { PixelGrid } from '@/components/grid/PixelGrid'
import { GridSkeleton } from '@/components/grid/GridSkeleton'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Exemplo: 1 Milhão de Influencer — creators e marcas no mesmo mapa',
  description: 'Mostre seu trabalho, reúna suas redes e encontre creators para parcerias e UGC.',
}
export const revalidate = 60

export default async function HomeExamplePage({ searchParams }: { searchParams: Promise<{ highlight?: string }> }) {
  const [{ highlight }, blocks, stats] = await Promise.all([searchParams, getActiveBlocksForGrid(), getGridStats()])
  return (
    <main className="hub-home">
      <header className="hub-header">
        <Link href="/" className="hub-logo" aria-label="1 Milhão de Influencer, início"><span>1M</span><span>INFLUENCER</span></Link>
        <nav aria-label="Navegação principal" className="hub-nav"><a href="#mapa">O mapa</a><Link href="/comunidade">Comunidade</Link><Link href="/campanhas">Campanhas</Link><Link href="/marcas">Para marcas</Link><Link href="/dicas">Conteúdos</Link></nav>
        <div className="hub-header-actions"><Link href="/entrar">Entrar</Link><Link href="/criar" className="hub-button hub-button-small">Criar perfil</Link></div>
      </header>
      <section className="hub-intro">
        <div className="hub-intro-copy">
          <div className="hub-overline"><span /> CRIADORES + MARCAS + POSSIBILIDADES</div>
          <h1>Seu talento merece <em>ser descoberto.</em></h1>
          <p>Reúna TikTok, Instagram, portfólio e seus links em uma página para apresentar seu trabalho a marcas e ao seu público.</p>
          <div className="hub-actions"><Link href="/criar" className="hub-button">Garantir meu link na bio</Link><Link href="/marcas" className="hub-button-outline">Encontrar creators</Link></div>
          <p className="hub-intro-note">Para quem está começando e para quem já alcança milhões.</p>
        </div>
        <div className="hub-intro-aside" aria-label="Como funciona a plataforma">
          <div className="hub-aside-top"><span>CRIATIVIDADE EM REDE</span><Sparkles size={19} aria-hidden="true" /></div>
          <div className="hub-aside-message">Uma ideia pode<br /><strong>abrir muitas portas.</strong></div>
          <div className="hub-aside-list"><span>Perfil e portfólio</span><span>Redes em um só lugar</span><span>Contato com marcas</span></div>
          <a href="#mapa" className="hub-aside-link">Explore o mapa <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <div className="hub-tape" aria-hidden="true"><span>CONTEÚDO</span><i /> <span>COMUNIDADE</span><i /> <span>CONEXÕES</span><i /> <span>INFLUÊNCIA</span><i /> <span>UGC</span><i /> <span>CONTEÚDO</span></div>
      <section id="mapa" className="hub-map-section">
        <div className="hub-section-heading"><div><p>UM MAPA FEITO DE PESSOAS</p><h2>Encontre seu lugar.<br /><em>Descubra o próximo.</em></h2></div><div><p className="hub-section-description">Cada espaço leva a uma história. Explore os perfis ou escolha onde o seu trabalho vai aparecer.</p><Link href="/descobrir" className="hub-text-link">Explorar creators <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div>
        <div id="grade" className="hub-map-meta"><span><strong>{stats.active.toLocaleString('pt-BR')}</strong> perfis ativos</span><span><strong>{stats.available.toLocaleString('pt-BR')}</strong> pixels disponíveis</span></div>
        <Suspense fallback={<GridSkeleton />}><PixelGrid initialBlocks={blocks} stats={stats} highlight={highlight || undefined} /></Suspense>
        <p className="hub-map-caption">O tamanho do espaço no mapa não representa o tamanho da audiência.</p>
      </section>
      <section id="como-funciona" className="hub-paths">
        <div className="hub-paths-title"><h2>Uma presença.<br /><em>Vários caminhos.</em></h2><p>Seu próximo passo começa com um perfil que mostra quem você é e o que você faz.</p></div>
        <div className="hub-path"><Clapperboard aria-hidden="true" /><div><h3>Para quem cria</h3><p>Apresente seu trabalho e encontre campanhas de marcas procurando creators.</p><Link href="/campanhas" className="hub-text-link">Explorar campanhas <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
        <div className="hub-path"><Search aria-hidden="true" /><div><h3>Para marcas</h3><p>Busque creators por nicho e cidade, conheça seus perfis e envie um briefing para iniciar uma conversa.</p><Link href="/marcas" className="hub-text-link">Encontrar creators <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
        <div className="hub-path"><Link2 aria-hidden="true" /><div><h3>Seu link, suas redes</h3><p>Compartilhe uma página com seus canais e links para que seu público encontre tudo em um só lugar.</p><Link href="/vitrine" className="hub-text-link">Conhecer a vitrine <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
      </section>
      <section className="hub-close"><div><h2>Crie com mais<br /><em>gente ao seu lado.</em></h2><p>Entre na comunidade gratuita de creators. Prepare seu trabalho e acompanhe convites para parcerias e programas de afiliados.</p></div><Link href="/comunidade" className="hub-button">Conhecer a comunidade</Link></section><section id="precos" className="hub-close"><div><h2>Seu trabalho tem<br /><em>um lugar aqui.</em></h2><p>Garanta seu link na bio grátis ou escolha um espaço opcional no mapa a partir de R$ 0,99 por pixel.</p></div><Link href="/criar" className="hub-button">Comece grátis</Link></section>
      <footer className="hub-footer"><Link href="/" className="hub-logo"><span>1M</span><span>INFLUENCER</span></Link><p>Feito para conectar criatividade e oportunidades.</p><div><Link href="/comunidade">Comunidade</Link><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link><Link href="/login">Acessar meu painel</Link></div></footer>
    </main>
  )
}
