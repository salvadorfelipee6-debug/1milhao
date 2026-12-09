import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Clapperboard, Link2, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Página de links para criadores no TikTok',
  description: 'Crie uma página gratuita para apresentar seu TikTok, portfólio e outros canais a marcas e ao seu público.',
}

export default function TikTokPage() {
  return <main className="hub-home brand-landing">
    <section className="hub-intro"><div className="hub-intro-copy"><h1>Seu TikTok é só <em>o começo.</em></h1><p>Reúna seu perfil no TikTok, seus trabalhos, Instagram e outros links em uma página para compartilhar com seu público e apresentar a marcas.</p><div className="hub-actions"><Link href="/criar" className="hub-button">Montar minha página grátis</Link><Link href="/campanhas" className="hub-button-outline">Explorar campanhas</Link></div><p className="hub-intro-note">Monte e visualize antes de criar sua conta. Espaço no mapa é opcional.</p></div><div className="hub-intro-aside"><div className="hub-aside-message">Seu conteúdo.<br /><strong>Sua vitrine.</strong></div><div className="hub-aside-list"><span>TikTok e Instagram</span><span>Portfólio UGC</span><span>Links para compartilhar</span></div><Link href="/criar" className="hub-aside-link">Começar agora <ArrowUpRight size={18} /></Link></div></section>
    <section className="hub-paths"><div className="hub-paths-title"><h2>Mais espaço para<br /><em>mostrar seu trabalho.</em></h2><p>Uma página gratuita para apresentar o que você cria, esteja você começando ou já tenha uma comunidade.</p></div><div className="hub-path"><Link2 aria-hidden="true" /><div><h3>Reúna suas redes</h3><p>Adicione o endereço público do TikTok e os outros canais que quiser compartilhar.</p></div></div><div className="hub-path"><Clapperboard aria-hidden="true" /><div><h3>Mostre seu portfólio</h3><p>Inclua um link para vídeos, fotos e projetos que apresentam seu trabalho a marcas.</p></div></div><div className="hub-path"><Sparkles aria-hidden="true" /><div><h3>Compartilhe sua página</h3><p>Use o endereço em suas redes, mensagens e, quando sua conta permitir, no link da bio.</p></div></div></section>
    <section className="hub-close"><div><h2>Seu próximo passo<br /><em>começa aqui.</em></h2><p>Adicionar o TikTok cria um link público: não conecta sua conta nem publica conteúdo automaticamente. Esta plataforma é independente do TikTok.</p></div><Link href="/criar" className="hub-button">Criar minha página grátis</Link></section><footer className="hub-footer"><Link href="/" className="hub-logo"><span>1M</span><span>INFLUENCER</span></Link><p>Feito para conectar criatividade e oportunidades.</p><div><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos</Link></div></footer></main>
}
