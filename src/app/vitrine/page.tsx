import Link from 'next/link'
import { Link2, LayoutGrid, Send } from 'lucide-react'

export const metadata = {
  title: 'Sua vitrine de links',
  description: 'Reúna suas redes, seu portfólio e seus links em uma página para compartilhar.',
}

export default function VitrinePage() {
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/">Voltar ao início</Link><div><Link href="/campanhas">Campanhas</Link><Link href="/marcas">Para marcas</Link><Link href="/entrar">Entrar</Link></div></nav>
    <div className="market-heading"><h1>Um link para tudo que você cria.</h1><p>Tenha uma página para compartilhar suas redes, apresentar seu portfólio e mostrar às marcas como encontrar você.</p><div className="hub-actions"><Link href="/meu-perfil" className="market-button">Criar minha vitrine gratuita</Link><Link href="/descobrir" className="market-button secondary">Descobrir perfis</Link></div></div>
    <section className="creator-explainer"><div><h2>Uma página que acompanha seu trabalho.</h2><p>Compartilhe na bio, em propostas ou onde seu público estiver.</p></div><div><article><Link2 aria-hidden="true"/><h3>Redes e links</h3><p>Reúna TikTok, YouTube, Instagram quando aplicável e até seis links personalizados.</p></article><article><LayoutGrid aria-hidden="true"/><h3>Seu portfólio</h3><p>Conte sobre seu nicho e adicione um link para exemplos de UGC e outros projetos.</p></article><article><Send aria-hidden="true"/><h3>Contato e campanhas</h3><p>Compartilhe seu perfil com marcas e acompanhe as oportunidades abertas na plataforma.</p></article></div></section>
    <section className="market-panel"><h2>Sua vitrine começa gratuita.</h2><p>Você pode criar seu perfil sem ocupar o mapa. Se quiser ter um espaço de pixels, essa é uma escolha separada.</p><Link className="market-button" href="/meu-perfil">Criar meu perfil</Link></section>
  </div></main>
}
