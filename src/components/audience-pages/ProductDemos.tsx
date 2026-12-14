'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, Check, FileText, Camera, LayoutGrid, Link2, MessageCircle, RotateCcw } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from './audience.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const formats = [
  { id: 'influencia', label: 'Influência', channel: 'Instagram + TikTok', title: 'Sua marca na conversa certa.', text: 'Reels, stories e vídeos no perfil de quem já conversa com o público que você quer alcançar.', image: 'style', goal: 'divulgacao', briefing: 'Apresentar nossa marca em uma rotina real.', delivery: 'Redes, publicações, datas e marcações combinadas.', detail: 'Alinhe público, formato, prazo e identificação da publicidade.' },
  { id: 'shop', label: 'TikTok Shop', channel: 'Afiliados + lives', title: 'Gente que apresenta. Parcerias que aproximam.', text: 'Encontre pessoas para apresentar produtos em vídeos, lives e programas de afiliados.', image: 'food', goal: 'parceiros', briefing: 'Conhecer parceiros para apresentar nossos produtos.', delivery: 'Vídeos, lives, amostras e condições do programa.', detail: 'Comissão e acompanhamento de vendas ficam no canal e no acordo entre as partes.' },
  { id: 'ugc', label: 'Conteúdo UGC', channel: 'Conteúdo para a marca', title: 'Um olhar de creator para o seu produto.', text: 'Demonstrações, tutoriais e conteúdo feito para a sua marca usar nos canais que vocês combinarem.', image: 'creator', goal: 'conteudo', briefing: 'Mostrar como nosso produto funciona no dia a dia.', delivery: 'Vídeos, duração, arquivos e direitos de uso definidos.', detail: 'O conteúdo pode ser produzido para a marca, sem publicação no perfil do creator.' },
  { id: 'parcerias', label: 'Parcerias', channel: 'Projetos + embaixadores', title: 'Uma boa conexão pode continuar.', text: 'Organize projetos pontuais, ações locais ou conversas para uma parceria recorrente.', image: 'photographer', goal: 'parceiros', briefing: 'Construir uma parceria com quem combina com nossa marca.', delivery: 'Atividades, canais, frequência e disponibilidade.', detail: 'Comece pelo projeto. Continuidade e condições são decididas por vocês.' },
] as const

export function ProfilePreview() {
  const [view, setView] = useState('pagina'), [theme, setTheme] = useState('claro')
  return <div className={styles.profileStudio} data-tilt>
    <div className={styles.previewToolbar}><span><LayoutGrid size={16} />Sua página, do seu jeito</span><span className={styles.demoLabel}>Prévia interativa</span></div>
    <div className={styles.previewTabs} role="group" aria-label="Explorar prévia da página">{([['pagina', 'Página'], ['portfolio', 'Portfólio'], ['kit', 'Mídia kit']] as const).map(([id, label]) => <button type="button" aria-pressed={view === id} key={id} onClick={() => setView(id)}>{label}</button>)}</div>
    <div className={styles.profileCanvas} data-theme={theme} aria-live="polite">
      <div className={styles.profileIdentity}><Image src="/images/home/style.jpg" alt="Retrato editorial usado na demonstração de perfil" width={110} height={110} sizes="72px" priority /><div><strong>Seu nome. Seu universo.</strong><span>@seunome</span></div></div>
      {view === 'pagina' && <><p>O que você cria, o que você acredita e tudo o que merece ser visto.</p><div className={styles.sampleLinks}>{([{ label: 'Minhas redes', Icon: Camera }, { label: 'Meus melhores trabalhos', Icon: LayoutGrid }, { label: 'Vamos criar juntos?', Icon: MessageCircle }]).map(({ label, Icon }) => <div key={label}><Icon size={17} /><span>{label}</span><ArrowUpRight size={15} /></div>)}</div><div className={styles.profileFoot}>Instagram · TikTok · YouTube</div></>}
      {view === 'portfolio' && <><p>Mostre o que você sabe fazer. Um projeto autoral também pode ser seu primeiro exemplo.</p><div className={styles.miniWorks}>{['food', 'creator'].map((image, i) => <figure key={image}><Image src={`/images/home/${image}.jpg`} alt="Imagem editorial de um exemplo de produção de conteúdo" width={220} height={260} sizes="130px" /><figcaption>{i ? 'Demonstração de produto' : 'Uma ideia em vídeo'}</figcaption></figure>)}</div></>}
      {view === 'kit' && <><p>Uma apresentação para a marca conhecer o seu trabalho e o que vocês podem criar juntos.</p><dl className={styles.miniKit}><div><dt>Quem é você</dt><dd>Sua história e seus temas</dd></div><div><dt>Seu trabalho</dt><dd>Formatos, exemplos e condições</dd></div><div><dt>Suas redes</dt><dd>Links e métricas que você informa</dd></div></dl><div className={styles.previewPaper}><FileText size={18} />Mídia kit para compartilhar</div></>}
    </div>
    <div className={styles.themePicker}><span>Teste um visual</span><div role="group" aria-label="Visual da prévia">{([['claro', 'Claro'], ['azul', 'Azul'], ['escuro', 'Escuro']] as const).map(([id, label]) => <button type="button" data-theme={id} aria-label={`Visual ${label}`} aria-pressed={theme === id} key={id} onClick={() => setTheme(id)}>{theme === id && <Check size={13} />}</button>)}</div></div>
    <p className={styles.previewNote}>Exemplo ilustrativo. Sua página ganha as suas informações.</p>
  </div>
}

export function FormatExplorer({ audience }: { audience: 'creator' | 'brand' }) {
  const [selected, setSelected] = useState(0), item = formats[selected]!
  return <section className={styles.formatSection} id="possibilidades">
    <div className={styles.sectionHeading}><h2>{audience === 'brand' ? <>Cada objetivo pede<br /><span>uma conexão diferente.</span></> : <>Seu jeito de criar.<br /><span>Mais de um caminho.</span></>}</h2><p>{audience === 'brand' ? 'Comece pelo que sua empresa precisa. O formato vem depois.' : 'Você pode publicar para o seu público, produzir para uma marca ou conhecer um programa de parceiros. Entenda a diferença.'}</p></div>
    <div className={styles.formatTabs} role="group" aria-label="Explorar formatos de parceria">{formats.map((format, index) => <button type="button" key={format.id} aria-pressed={selected === index} onClick={() => setSelected(index)}>{format.label}<ArrowUpRight size={15} /></button>)}</div>
    <div className={styles.formatBody} aria-live="polite">
      <figure className={styles.formatPhoto}><Image src={`/images/home/${item.image}.jpg`} alt={`Imagem editorial para ilustrar ${item.label.toLowerCase()}`} width={700} height={950} sizes="(max-width: 900px) 90vw, 42vw" /><figcaption><span>{item.channel}</span><strong>{item.title}</strong></figcaption></figure>
      <div className={styles.formatCopy}><h3>{audience === 'creator' ? ['Sua voz também é seu trabalho.', 'Conheça o lado das parcerias de venda.', 'Seu conteúdo pode ir além do seu perfil.', 'Encontre espaço para criar junto.'][selected] : item.title}</h3><p>{item.text}</p><div className={styles.briefExample}><div><FileText size={17} /><span>Exemplo de projeto</span></div><strong>{item.briefing}</strong><dl><div><dt>O que combinar</dt><dd>{item.delivery}</dd></div><div><dt>Como funciona</dt><dd>{item.detail}</dd></div></dl></div><Link className={styles.textLink} href={audience === 'brand' ? `/marcas/painel?aba=nova&objetivo=${item.goal}` : '/criar'}>{audience === 'brand' ? 'Preparar um projeto assim' : 'Mostrar o que eu faço'}<ArrowUpRight size={18} /></Link><small>Imagens editoriais e projeto ilustrativo. As condições de cada parceria são combinadas entre as partes.</small></div>
    </div>
  </section>
}

const brandSteps = [
  { title: 'Conheça antes de convidar.', text: 'Abra o perfil, veja os exemplos e o mídia kit. Salve os creators que fazem sentido para a sua marca.' },
  { title: 'Tire a ideia do “vamos ver”.', text: 'Registre objetivo, entregas, prazos e direitos. Publique uma campanha ou faça uma proposta direta.' },
  { title: 'O combinado segue com vocês.', text: 'Nas campanhas, acompanhe candidaturas, conversas e entregas. Peça ajustes e registre a aprovação no painel.' },
]
const creatorSteps = [
  { title: 'Mostre tudo em um endereço.', text: 'Sua história, redes e exemplos de trabalho juntos. Uma página gratuita para usar na bio e nas conversas com marcas.' },
  { title: 'Escolha onde faz sentido entrar.', text: 'Conheça projetos e condições. Envie sua candidatura ou responda a uma proposta com clareza sobre o que você oferece.' },
  { title: 'Crie com o próximo passo à vista.', text: 'Nas campanhas, converse, envie os links das entregas e acompanhe os pedidos de ajuste no seu painel.' },
]

export function ProductWorkflow({ audience }: { audience: 'creator' | 'brand' }) {
  const [step, setStep] = useState(0), [status, setStatus] = useState<'review' | 'changes' | 'approved'>('review')
  const root = useRef<HTMLElement>(null), steps = audience === 'brand' ? brandSteps : creatorSteps
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-flow-step]', root.current).forEach((element, index) => ScrollTrigger.create({ trigger: element, start: 'top 55%', end: 'bottom 55%', onEnter: () => setStep(index), onEnterBack: () => setStep(index) }))
    })
    return () => media.revert()
  }, { scope: root })
  return <section className={styles.workflow} id="como-funciona" ref={root}>
    <div className={styles.workflowHeading}><h2>{audience === 'brand' ? <>Da primeira conexão<br />à última entrega.</> : <>Comece com o que você tem.<br />Construa o que vem depois.</>}</h2><p>{audience === 'brand' ? 'Um espaço para escolher, combinar e acompanhar. Cada etapa tem um lugar.' : 'Apresente seu trabalho, conheça os projetos e organize suas parcerias. Uma etapa de cada vez.'}</p></div>
    <div className={styles.workflowGrid}><div className={styles.workflowSteps}>{steps.map((item, index) => <article key={item.title} data-flow-step data-active={step === index}><button type="button" aria-pressed={step === index} onClick={() => setStep(index)}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><ArrowRight size={21} /></button><p>{item.text}</p></article>)}</div>
      <div className={styles.stickyPreview}><div className={styles.workspaceDemo} aria-label="Demonstração do painel" aria-live="polite"><div className={styles.workspaceBar}><span className={styles.workspaceMark}>1M</span><span>{audience === 'brand' ? 'Espaço da empresa' : 'Meu espaço de creator'}</span><span className={styles.demoLabel}>Demonstração</span></div>
        <div className={styles.workspaceContent}>
          {step === 0 && <><div className={styles.demoTitle}><strong>{audience === 'brand' ? 'Escolha pelo trabalho.' : 'Sua apresentação, organizada.'}</strong><span>{audience === 'brand' ? 'Exemplos para explorar' : 'Tudo começa com a sua história'}</span></div><div className={styles.demoPeople}>{['style', 'photographer', 'food'].map((image, i) => <div key={image}><Image src={`/images/home/${image}.jpg`} alt="Retrato editorial em uma simulação de portfólio" width={160} height={180} sizes="100px" /><strong>{['Estilo e cotidiano', 'Imagem e criação', 'Receitas e rotina'][i]}</strong><span>Ver exemplos<ArrowUpRight size={12} /></span></div>)}</div><div className={styles.demoBottom}><Link2 size={17} /><span>Perfil · Portfólio · Mídia kit</span><Check size={16} /></div></>}
          {step === 1 && <><div className={styles.demoTitle}><strong>O projeto começa no combinado.</strong><span>Prévia de um briefing</span></div><div className={styles.demoBrief}><span>Projeto</span><strong>Apresentar um produto no dia a dia</strong><div><span>Formato</span><p>Vídeos + publicação no perfil</p></div><div><span>Antes de começar</span><p>Prazo, canais, direitos de uso e contrapartida</p></div><div className={styles.demoChecklist}><Check size={16} />Condições claras para os dois lados</div></div></>}
          {step === 2 && <><div className={styles.demoTitle}><strong>{status === 'approved' ? 'Exemplo aprovado.' : status === 'changes' ? 'Ajuste registrado.' : 'Uma entrega para revisar.'}</strong><span>Teste os controles desta simulação</span></div><div className={styles.deliveryExample}><Image src="/images/home/creator.jpg" alt="Cena editorial usada na simulação de entrega" width={320} height={420} sizes="140px" /><div><span className={styles.deliveryState} data-status={status}>{status === 'approved' ? 'Aprovada' : status === 'changes' ? 'Ajuste solicitado' : 'Em revisão'}</span><strong>Demonstração de produto</strong><p>Link da entrega e retorno ficam na conversa do projeto.</p></div></div><div className={styles.demoControls}><button type="button" onClick={() => setStatus('changes')} disabled={status === 'changes'}>Simular ajuste</button><button type="button" onClick={() => setStatus('approved')} disabled={status === 'approved'}><Check size={15} />Aprovar exemplo</button><button type="button" aria-label="Reiniciar simulação da entrega" onClick={() => setStatus('review')}><RotateCcw size={16} /></button></div></>}
        </div></div><p className={styles.workflowNote}>Simulação interativa, com imagens editoriais. Nenhuma ação aqui altera um projeto real.</p><Link className={styles.onDarkLink} href={audience === 'brand' ? '/marcas/painel' : '/painel'}>{audience === 'brand' ? 'Abrir meu painel de empresa' : 'Abrir meu painel de creator'}<ArrowUpRight size={17} /></Link></div>
    </div><p className={styles.workflowTerms}>Propostas diretas seguem pelos contatos da marca. Contratos e pagamentos são combinados entre empresa e creator.</p>
  </section>
}

export function ToolsPreview() {
  const [topic, setTopic] = useState('receita'), [generated, setGenerated] = useState(false)
  const lines: Record<string, string> = { receita: 'Uma receita para quando você quer comer bem, mas não quer passar a noite na cozinha.', produto: 'Antes de escolher um produto assim, veja como ele funciona na prática.', rotina: 'Uma coisa pequena que deixou a minha rotina mais fácil — e como eu faço.' }
  return <section className={styles.toolsSection}><div><h2>A primeira ideia<br /><span>já pode sair daqui.</span></h2><p>Você tem o celular. A gente ajuda com o próximo passo: ideia, roteiro, ensaio e gravação. As ferramentas são grátis.</p><Link className={styles.textLink} href="/ferramentas">Abrir minhas ferramentas<ArrowUpRight size={18} /></Link><div className={styles.toolShortcuts}><Link href="/comecar">Começar do zero<ArrowRight size={15} /></Link><Link href="/aprender/tiktok-ugc">Aprender no meu ritmo<ArrowRight size={15} /></Link></div></div><div className={styles.ideaDemo}><div className={styles.ideaHeading}><FileText size={20} /><strong>Do tema à primeira frase.</strong><span>Teste aqui</span></div><label htmlFor="idea-topic">Sobre o que você quer criar?</label><select id="idea-topic" value={topic} onChange={event => { setTopic(event.target.value); setGenerated(false) }}><option value="receita">Uma receita</option><option value="produto">Um produto que eu uso</option><option value="rotina">Uma dica da minha rotina</option></select><button type="button" onClick={() => setGenerated(true)}>Encontrar uma abertura<ArrowRight size={17} /></button><div className={styles.ideaResult} aria-live="polite">{generated ? <><span>Uma forma de começar</span><p>“{lines[topic]}”</p><small>Agora mostre a situação, grave o exemplo e termine com um próximo passo.</small></> : <p>Escolha um tema. Você não precisa ter uma ideia pronta.</p>}</div><small>Exemplos guiados. Adapte a frase ao seu jeito de falar.</small></div></section>
}
