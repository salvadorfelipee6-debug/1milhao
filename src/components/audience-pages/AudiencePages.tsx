'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Pause, Play, Plus } from 'lucide-react'
import EdgeBlurMarqueeHero from '@/components/ui/edge-blur-marquee-hero'
import { AudienceMotion, Words } from './AudienceMotion'
import { formats, FormatExplorer, ProductWorkflow, ProfilePreview, ToolsPreview } from './ProductDemos'
import styles from './audience.module.css'

const editorialImages = [
  { src: '/images/home/portrait.jpg', alt: 'Retrato editorial com estilo e cores' },
  { src: '/images/home/food.jpg', alt: 'Produção editorial de conteúdo de gastronomia' },
  { src: '/images/home/photographer.jpg', alt: 'Retrato editorial de fotógrafo com câmera' },
  { src: '/images/home/style.jpg', alt: 'Retrato editorial de criadora de estilo' },
  { src: '/images/home/creator.jpg', alt: 'Cena editorial de gravação com celular' },
]

function Channels() {
  return <div className={styles.channels} aria-label="Canais e possibilidades"><span>Instagram</span><span>TikTok</span><span>TikTok Shop</span><span>YouTube</span><span>Conteúdo UGC</span><span>Afiliados</span></div>
}

function Questions({ audience }: { audience: 'creator' | 'brand' }) {
  const questions = audience === 'brand' ? [
    ['A 1M é só para contratar conteúdo UGC?', 'Não. Sua empresa pode buscar influenciadores para divulgar no próprio perfil, creators para produzir conteúdo e parceiros para programas de vendas, ações locais ou projetos recorrentes. O briefing define o que será feito.'],
    ['Posso buscar parceiros para TikTok Shop?', 'Sim. Você pode apresentar um projeto e alinhar vídeos, lives, amostras e condições de afiliação. A operação da loja, os links, o registro das vendas e as comissões ficam no TikTok Shop ou no canal escolhido por vocês. A 1M organiza a conexão e o projeto.'],
    ['Como escolho quem combina com a marca?', 'Comece pelo tema e pela cidade. Abra o perfil para conhecer a apresentação, os exemplos, os formatos e o mídia kit. As informações e as métricas são declaradas pelo creator. Salve os perfis e converse antes de combinar a parceria.'],
    ['Como funcionam as entregas e os pagamentos?', 'Nas campanhas, candidaturas, conversas, links de entrega, ajustes e aprovação ficam no painel. Contrato, valor, direitos de uso e pagamento são combinados diretamente entre empresa e creator. A 1M não faz repasse automático.'],
    ['Já existe uma grande base de creators?', 'A rede está começando. A busca mostra os perfis realmente disponíveis, sem perfis de demonstração misturados aos resultados. Sua empresa também pode publicar um projeto para receber candidaturas quando houver interesse e disponibilidade.'],
  ] : [
    ['Preciso ter muitos seguidores para começar?', 'Não há um mínimo de seguidores para criar sua página. Produzir conteúdo para uma marca e divulgar para o seu próprio público são trabalhos diferentes. Os critérios de cada oportunidade aparecem no projeto.'],
    ['Meu link na bio e meu portfólio são gratuitos?', 'Sim. Você pode montar e publicar seu link na bio gratuito com redes, apresentação, exemplos e formatos de trabalho. A conta é necessária para publicar. As ferramentas gratuitas podem ser usadas sem conta.'],
    ['Também posso trabalhar com Instagram e TikTok Shop?', 'Sim. Apresente seu trabalho e conheça projetos de influência, criação de conteúdo e parcerias de vendas. No TikTok Shop, a participação e a operação seguem as regras do próprio canal e o combinado com a marca. A 1M não conecta sua conta nem registra vendas automaticamente.'],
    ['Criar o perfil garante uma parceria?', 'O perfil ajuda a apresentar seu trabalho. Candidaturas, convites e contratações dependem do projeto, da disponibilidade, da escolha das partes e das condições combinadas. Você decide quais oportunidades fazem sentido.'],
    ['A página gratuita precisa de um espaço pago no mapa?', 'Não. São caminhos separados. Sua página é gratuita; o mapa é opcional, a partir de R$ 0,99 por pixel, em pagamento único e permanente, sem mensalidade ou renovação, conforme os termos.'],
  ]
  return <section className={styles.faq}><div><h2>Antes do<br /><span>próximo passo.</span></h2><p>Respostas claras para você começar sabendo como funciona.</p></div><div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>
}

function PageFooter({ audience }: { audience: 'creator' | 'brand' }) {
  return <footer className={styles.pageFooter}><Link href="/">1M Influencer<ArrowUpRight size={15} /></Link><nav aria-label="Links do rodapé da área"><Link href={audience === 'brand' ? '/creators' : '/marcas'}>{audience === 'brand' ? 'Sou creator' : 'Sou uma empresa'}</Link><Link href="/termos">Termos</Link><Link href="/privacidade">Privacidade</Link></nav></footer>
}

export function CreatorsLanding() {
  return <AudienceMotion><main>
    <section className={styles.creatorHero} id="sua-pagina"><div className={styles.creatorHeroCopy}>
      <h1 data-title aria-label="Seu talento. Seu lugar no mundo."><Words text="Seu talento." /><br /><span><Words text="Seu lugar no mundo." /></span></h1>
      <p>Suas redes mostram partes de você. Reúna seu trabalho inteiro em um link na bio grátis — e abra caminho para novas conexões com marcas.</p>
      <div className={styles.actions}><Link className="btn-primary" href="/criar">Garantir meu link na bio<ArrowUpRight size={18} /></Link><a href="#como-funciona">Ver como funciona<ArrowDown size={17} /></a></div>
      <ul className={styles.heroBenefits}><li><Check size={15} />Suas redes juntas</li><li><Check size={15} />Portfólio e mídia kit</li><li><Check size={15} />Sem mínimo de seguidores</li></ul>
    </div><div className={styles.creatorHeroVisual}><div className={styles.heroPortrait}><Image src="/images/home/portrait.jpg" alt="Retrato editorial de uma criadora com estilo próprio" width={700} height={950} sizes="(max-width: 900px) 55vw, 26vw" priority /></div><ProfilePreview /><span className={styles.heroVisualCaption}>Um endereço para todas as suas versões.</span></div></section>
    <div className={styles.channelBand}><p>Do primeiro conteúdo à próxima parceria.</p><Channels /></div>
    <section className={styles.readingBridge}><h2 data-reading aria-label="Você não precisa caber em um formato. Precisa mostrar o que faz."><Words text="Você não precisa caber em um formato." /> <span><Words text="Precisa mostrar o que faz." /></span></h2><p>Instagram, TikTok, conteúdo para marcas, lives ou afiliados. O que conecta tudo isso é o seu jeito de criar.</p></section>
    <FormatExplorer audience="creator" />
    <ProductWorkflow audience="creator" />
    <ToolsPreview />
    <section className={styles.communityStrip}><div className={styles.communityImages}>{['style', 'photographer', 'food'].map(image => <Image key={image} src={`/images/home/${image}.jpg`} alt="Imagem editorial de diferentes formas de criar" width={160} height={190} sizes="(max-width: 900px) 27vw, 120px" />)}</div><div><h2>É mais fácil começar<br />quando existe um próximo passo.</h2><p>Na comunidade, você prepara seu trabalho e acompanha convites. Nas campanhas, conhece projetos e condições antes de se candidatar.</p><div className={styles.actions}><Link className={styles.textLink} href="/comunidade">Conhecer a comunidade<ArrowUpRight size={17} /></Link><Link href="/campanhas">Ver campanhas<ArrowRight size={17} /></Link></div><small>Comunidade gratuita, para maiores de 18 anos, com inscrição e análise. Imagens editoriais.</small></div></section>
    <Questions audience="creator" />
    <section className={styles.closing}><p>O próximo capítulo<br /><span>tem a sua assinatura.</span></p><div><span>Comece pelo seu link na bio. Mostre seu trabalho do seu jeito.</span><Link className="btn-secondary" href="/criar">Garantir meu link na bio<ArrowUpRight size={19} /></Link><Link className={styles.closeSub} href="/#mapa">Conhecer o mapa permanente<ArrowRight size={16} /></Link></div></section>
    <PageFooter audience="creator" />
  </main></AudienceMotion>
}

export function BrandsLanding({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false)
  return <AudienceMotion><main>
    <section className={styles.brandHero}><div className={styles.brandHeroCopy}>
      <h1 data-title aria-label="Sua marca tem história. Encontre quem conta."><Words text="Sua marca tem história." /><br /><span><Words text="Encontre quem conta." /></span></h1>
      <p>Encontre influenciadores e creators para divulgar, produzir conteúdo e criar parcerias de vendas. Do primeiro convite à entrega, organize a conexão na 1M.</p>
      <Channels />
      <div className={styles.actions}><a className="btn-primary" href="#encontrar">Encontrar creators<ArrowDown size={18} /></a><Link href="/marcas/painel?aba=nova">Preparar meu projeto<ArrowUpRight size={17} /></Link></div>
    </div><div className={styles.marqueeWrap}>
      <EdgeBlurMarqueeHero images={editorialImages} rows={1} speed={paused ? 0 : 28} cardWidth={240} cardHeight={300} phoneCardWidth={155} phoneCardHeight={215} cardGap={22} radius={14} sharp={68} curve={30} depth={12} blur={5} stretch={30} smear={12} rainbow={0} wobble={0} sideFade={3} edgeFade={3} backdrop={false} headline="" subheadline="" buttonText="" background="#f6f7fb" className={styles.marquee} />
      <div className={styles.marqueeCaption}><span>Imagens editoriais. Conheça os perfis reais na busca abaixo.</span><button type="button" aria-label={paused ? 'Retomar movimento da galeria' : 'Pausar movimento da galeria'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={15} /> : <Pause size={15} />}{paused ? 'Retomar' : 'Pausar'}</button></div>
    </div></section>
    <section className={styles.readingBridge}><h2 data-reading aria-label="Um bom encontro começa antes do alcance. Começa com quem combina com a sua marca."><Words text="Um bom encontro começa antes do alcance." /> <span><Words text="Começa com quem combina com a sua marca." /></span></h2><p>Conheça o estilo, o trabalho e o contexto. A escolha fica melhor quando você consegue ver além do @.</p></section>
    <FormatExplorer audience="brand" />
    <section id="encontrar" className={styles.discovery}><div className={styles.sectionHeading}><div><h2>O próximo nome<br /><span>pode estar aqui.</span></h2><p>Busque por tema e cidade. Abra o perfil, veja o trabalho e monte sua seleção.</p></div><Link className={styles.textLink} href="/marcas/painel?aba=parceiros">Ver creators salvos<ArrowUpRight size={18} /></Link></div>{children}</section>
    <ProductWorkflow audience="brand" />
    <section className={styles.brandValue}><div><h2>Menos conversa perdida.<br /><span>Mais contexto para decidir.</span></h2><p>O portfólio ajuda a escolher. O briefing deixa o projeto claro. O painel mantém o histórico das campanhas por perto.</p><Link className={styles.textLink} href="/marcas/painel?aba=nova">Preparar minha primeira campanha<ArrowUpRight size={18} /></Link></div><div className={styles.valueList}><div><span>Antes do convite</span><strong>Perfis, exemplos e mídia kit</strong><p>Entenda como a pessoa cria e o que ela pode oferecer.</p></div><div><span>Antes de produzir</span><strong>Entregas, condições e prazo</strong><p>Combine canais, direitos de uso e contrapartida.</p></div><div><span>Durante a campanha</span><strong>Conversa, revisão e aprovação</strong><p>Acompanhe o que foi entregue e o que falta ajustar.</p></div></div></section>
    <Questions audience="brand" />
    <section className={styles.closing}><p>Sua marca tem um plano.<br /><span>Vamos encontrar as pessoas.</span></p><div><span>Descreva o projeto. Deixe as condições claras. Comece a conexão.</span><Link className="btn-secondary" href="/marcas/painel?aba=nova">Preparar minha campanha<ArrowUpRight size={19} /></Link><a className={styles.closeSub} href="#encontrar">Explorar perfis disponíveis<ArrowRight size={16} /></a></div></section>
    <PageFooter audience="brand" />
  </main></AudienceMotion>
}
