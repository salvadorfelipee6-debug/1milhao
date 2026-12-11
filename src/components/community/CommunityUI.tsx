import Link from 'next/link'
import { CommunityAccount } from './CommunityAccount'
import { ArrowUpRight, Users, ClipboardList, BookOpen, MessageSquare, Settings2, LayoutDashboard } from 'lucide-react'

export function CommunityShell({ children, admin = false, active = '', title, description }: { children: React.ReactNode, admin?: boolean, active?: string, title?: string, description?: string }) {
  const items = admin ? [
    { href: '/administracao/comunidade', label: 'Base e listas', icon: Users },
    { href: '/administracao/comunidade/oportunidades', label: 'Oportunidades', icon: ClipboardList },
    { href: '/administracao/comunidade/mural', label: 'Mural e atendimento', icon: MessageSquare },
  ] : [
    { href: '/comecar', label: 'Meu próximo passo', icon: ArrowUpRight },
    { href: '/comunidade/painel', label: 'Minha comunidade', icon: LayoutDashboard },
    { href: '/comunidade/aprender', label: 'Trilha de preparação', icon: BookOpen },
    { href: '/aprender/tiktok-ugc', label: 'Curso TikTok e UGC', icon: BookOpen },
    { href: '/comunidade/mural', label: 'Mural e dúvidas', icon: MessageSquare },
    { href: '/comunidade/participar', label: 'Minha inscrição', icon: Settings2 },
  ]
  return <div className="network-app"><header className="network-header"><Link href="/comunidade" className="network-section-link">Comunidade de criadores</Link><Link href="/comunidade" className="network-header-label">Comunidade de creators</Link><Link href={admin ? '/comunidade/painel' : '/meu-perfil'} className="network-profile">{admin ? 'Área do creator' : 'Meu perfil público'}<ArrowUpRight size={16} aria-hidden="true" /></Link><CommunityAccount /></header><div className="network-frame"><aside className="network-sidebar"><span className="network-sidebar-title">{admin ? 'Operação da comunidade' : 'Seu espaço na rede'}</span><nav aria-label={admin ? 'Administração da comunidade' : 'Sua comunidade'}>{items.map(item => <Link href={item.href} key={item.href} aria-current={active === item.href ? 'page' : undefined}><item.icon size={18} aria-hidden="true" />{item.label}</Link>)}</nav><div className="network-sidebar-bottom"><p>{admin ? 'Organize a base. Ative a parceria certa.' : 'Crie no seu ritmo. Construa boas parcerias.'}</p><Link href={admin ? '/administracao' : '/conteudos'}>{admin ? 'Outras ferramentas' : 'Planejar meu conteúdo'} <ArrowUpRight size={14} aria-hidden="true" /></Link></div></aside><main className="network-content">{title && <div className="network-heading"><h1>{title}</h1>{description && <p>{description}</p>}</div>}{children}</main></div></div>
}

export function Notice({ ok, error, total }: { ok?: string, error?: string, total?: string }) {
  const messages: Record<string, string> = { inscricao: 'Inscrição salva. Acompanhe a análise por aqui.', resposta: 'Sua resposta foi registrada.', entrega: 'Conteúdo enviado para revisão.', revisao: 'Revisão salva.', lista: 'Lista criada. Selecione creators para começar.', adicionados: 'Creators adicionados à lista.', removido: 'Creator removido da lista.', rascunho: 'Rascunho criado. Confira as condições antes de abrir a oportunidade.', salvo: 'Alterações salvas.', status: 'Status atualizado.', convites: `${Number(total) || 0} novos convites disponibilizados nos painéis dos creators. Nenhuma mensagem externa foi enviada.`, pergunta: 'Dúvida enviada. Sua resposta aparecerá aqui.', publicado: 'Aviso publicado no mural.', arquivado: 'Aviso arquivado.', concluida: 'Etapa concluída. Você pode reler este conteúdo quando quiser.' }
  const errors: Record<string, string> = { aceite: 'Marque a confirmação de leitura do briefing antes de aceitar o convite.', dados: 'Confira os campos, links HTTPS e datas. Preencha todas as condições antes de salvar.', limite: 'Muitas ações em sequência. Aguarde um minuto e tente novamente.', selecao: 'Selecione ao menos um creator e uma lista ou oportunidade válida.', indisponivel: 'Esta ação não está disponível. Confira aprovação, prazo e status da oportunidade.', publicada: 'Oportunidades abertas têm condições preservadas. Crie outra oportunidade para mudar o combinado.', confirmacao: 'Digite a palavra de confirmação para continuar.' }
  return <>{ok && messages[ok] && <p role="status" className="network-notice success">{messages[ok]}</p>}{error && <p role="alert" className="network-notice error">{errors[error] ?? 'Não foi possível concluir. Atualize a página e tente novamente.'}</p>}</>
}

export function Empty({ title, children, href, action }: { title: string, children: React.ReactNode, href?: string, action?: string }) {
  return <section className="network-empty"><h2>{title}</h2><p>{children}</p>{href && <Link className="network-button" href={href}>{action}<ArrowUpRight size={17} aria-hidden="true" /></Link>}</section>
}
export function Status({ children, tone = 'neutral' }: { children: React.ReactNode, tone?: string }) { return <span className={`network-status ${tone}`}>{children}</span> }
export function DateLabel({ date }: { date: string | Date }) { return <time dateTime={date instanceof Date ? date.toISOString() : date}>{new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'medium' }).format(typeof date === 'string' ? new Date(`${date}T12:00:00Z`) : date)}</time> }
export function CheckOptions({ name, legend, options, selected = [], requiredHint = true }: { name: string, legend: string, options: Record<string, string>, selected?: string[], requiredHint?: boolean }) {
  return <fieldset className="network-checks"><legend>{legend}{requiredHint && <span>Escolha pelo menos uma opção.</span>}</legend><div>{Object.entries(options).map(([value,label]) => <label key={value}><input type="checkbox" name={name} value={value} defaultChecked={selected.includes(value)} /><span>{label}</span></label>)}</div></fieldset>
}
