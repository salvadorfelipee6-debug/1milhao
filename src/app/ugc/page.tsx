import Link from 'next/link'
import { Clapperboard, ClipboardList, MessageCircle } from 'lucide-react'

export const metadata = {
  title: 'Para creators UGC',
  description: 'Apresente seu portfólio, descubra campanhas e converse com marcas.',
}

export default function UgcPage() {
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/">Voltar ao início</Link><div><Link href="/campanhas">Campanhas</Link><Link href="/marcas">Para marcas</Link><Link href="/entrar">Entrar</Link></div></nav>
    <div className="market-heading"><h1>Seu conteúdo pode abrir portas.</h1><p>UGC é conteúdo produzido para uma marca usar em seus próprios canais. Apresente suas ideias e encontre briefings que combinam com seu trabalho, mesmo quando você está começando.</p><div className="hub-actions"><Link href="/meu-perfil" className="market-button">Criar perfil gratuito</Link><Link href="/campanhas" className="market-button secondary">Explorar campanhas</Link></div></div>
    <section className="creator-explainer"><div><h2>Do portfólio à parceria.</h2><p>Organize seu trabalho e mostre o que sabe fazer. Cada oportunidade informa as condições propostas pela marca.</p></div><div><article><Clapperboard aria-hidden="true"/><h3>Mostre seus exemplos</h3><p>Adicione um link para vídeos, fotos ou uma página de portfólio. Você pode se apresentar como creator UGC mesmo antes de ter uma grande audiência.</p></article><article><ClipboardList aria-hidden="true"/><h3>Leia o briefing</h3><p>Confira entregas, contrapartida, canais e direitos de uso antes de enviar sua candidatura.</p></article><article><MessageCircle aria-hidden="true"/><h3>Converse e entregue</h3><p>Se a marca selecionar sua candidatura, vocês podem conversar, compartilhar um link do trabalho e acompanhar a revisão.</p></article></div></section>
    <section className="market-panel"><h2>Comece no seu ritmo.</h2><p>O perfil é gratuito. O espaço no mapa de pixels é uma opção separada. As informações de campanhas são fornecidas pelas marcas; combine os termos da parceria antes de produzir.</p><Link className="market-button" href="/meu-perfil">Montar meu perfil</Link></section>
  </div></main>
}
