import Link from 'next/link'
import { and, desc, eq, inArray } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { ArrowUpRight, Check, Circle } from 'lucide-react'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { Workspace, WorkspaceHeading, EmptyState } from '@/components/network/Workspace'
import { applicationStatus, brazilDate, deliveryStatus, portfolioItems } from '@/lib/network'
import { isAdministrator } from '@/lib/campaigns/admin'
import styles from '@/components/network/network.module.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Meu espaço — 1M Influencer' }

export default async function CreatorWorkspace() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fpainel')
  const profiles = identity.emails.length ? await db.select().from(schema.blocks).where(and(eq(schema.blocks.status, 'active'), inArray(schema.blocks.contactEmail, identity.emails))).orderBy(desc(schema.blocks.createdAt)) : []
  const ids = profiles.map(p => p.id)
  const applications = ids.length ? await db.select({ id: schema.campaignApplications.id, status: schema.campaignApplications.status, campaignId: schema.campaigns.id, title: schema.campaigns.title, company: schema.brands.companyName, handle: schema.blocks.instagramHandle }).from(schema.campaignApplications).innerJoin(schema.blocks, eq(schema.blocks.id, schema.campaignApplications.blockId)).innerJoin(schema.campaigns, eq(schema.campaigns.id, schema.campaignApplications.campaignId)).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).where(inArray(schema.campaignApplications.blockId, ids)).orderBy(desc(schema.campaignApplications.createdAt)) : []
  const appIds = applications.map(a => a.id)
  const deliveries = appIds.length ? await db.select().from(schema.campaignDeliverables).where(inArray(schema.campaignDeliverables.applicationId, appIds)).orderBy(desc(schema.campaignDeliverables.createdAt)) : []
  const changes = deliveries.filter(d => d.status === 'changes')
  const pending = deliveries.filter(d => d.status === 'submitted')
  const profile = profiles.find(p => p.pixelCount === 0) || profiles[0]
  const portfolio = profile ? portfolioItems(profile.ugcPortfolio) : []
  const editHref = profile && profile.pixelCount > 0 ? '/meu-painel' : '/meu-perfil'
  const checklist = [{ done: !!profile, label: 'Publicar seu link na bio', href: profile ? editHref : '/criar' }, { done: !!profile?.bio, label: 'Contar o que você cria', href: editHref }, { done: !!portfolio.length, label: 'Adicionar exemplos de trabalho', href: `${editHref}#portfolio` }, { done: !!(profile?.tiktokUrl || profile?.youtubeUrl || profile?.primaryPlatform === 'instagram'), label: 'Reunir suas redes', href: editHref }]
  const needsWork = changes.filter(change => !deliveries.some(d => d.applicationId === change.applicationId && d.createdAt > change.createdAt))
  return <Workspace role="creator" active="overview"><WorkspaceHeading title={profile ? `Seu próximo passo, ${profile.displayName.split(' ')[0]}.` : 'Seu jeito de criar começa aqui.'} description="Sua página, seus projetos e sua preparação. Tudo com um próximo passo." action={<Link className="btn-primary" href={profile ? `/influencer/${profile.instagramHandle}` : '/criar'}>{profile ? 'Ver minha página' : 'Garantir meu link na bio'}<ArrowUpRight size={17} /></Link>} />
    {!identity.emails.length && <p role="status" className={styles.notice}>Confirme o e-mail da sua conta para publicar seu perfil e participar de campanhas.</p>}
    <div className={styles.metrics}><div><strong>{applications.filter(a => a.status === 'shortlisted').length}</strong><span>parcerias em conversa</span></div><div><strong>{pending.length}</strong><span>entregas em revisão</span></div><div><strong>{needsWork.length}</strong><span>pedidos de ajuste</span></div></div>
    <div className={styles.nextStep}><div><h2>{needsWork.length ? 'Um ajuste pode fazer a próxima versão melhor.' : !profile ? 'Dê um endereço ao seu trabalho.' : !portfolio.length ? 'Mostre o que você já sabe fazer.' : 'Seu trabalho está pronto para uma nova conversa.'}</h2><p>{needsWork.length ? 'Leia o retorno da marca e envie uma nova entrega para revisão.' : !profile ? 'Garanta seu link na bio grátis e reúna seus links e exemplos. Você pode começar mesmo com poucos seguidores.' : !portfolio.length ? 'Pode ser um teste autoral. Explique o que você criou e adicione o link ao seu portfólio.' : 'Veja os briefings publicados, confira as condições e escolha onde faz sentido se candidatar.'}</p></div><Link href={needsWork.length ? `/entregas/${needsWork[0]!.applicationId}` : !profile ? '/criar' : !portfolio.length ? `${editHref}#portfolio` : '/campanhas'}>{needsWork.length ? 'Ver ajuste' : !profile ? 'Garantir meu link na bio' : !portfolio.length ? 'Adicionar trabalho' : 'Explorar campanhas'}<ArrowUpRight size={17} /></Link></div>
    <div className={styles.split}><section className={styles.panel}><div className={styles.sectionHead}><h2>Seus projetos</h2><Link href="/minhas-candidaturas">Ver todos</Link></div>{applications.length ? applications.slice(0, 6).map(a => { const last = deliveries.find(d => d.applicationId === a.id); return <article key={a.id} className={styles.workRow}><div><span className={styles.status} data-state={last?.status || a.status}>{last ? deliveryStatus[last.status] : applicationStatus[a.status]}</span><h3>{a.title}</h3><p>{a.company}{last ? ` · ${brazilDate(last.createdAt)}` : ''}</p></div><Link href={last ? `/entregas/${a.id}` : `/conversas/${a.id}`}>{last ? 'Abrir entregas' : 'Abrir conversa'}<ArrowUpRight size={15} /></Link></article> }) : <EmptyState title="A primeira conversa começa com seus exemplos." href="/campanhas" action="Ver campanhas">Quando você se candidatar a uma campanha, o acompanhamento aparecerá aqui. Participar não garante contratação.</EmptyState>}</section>
    <section className={styles.panel}><div className={styles.sectionHead}><h2>Sua apresentação</h2><span>{checklist.filter(item => item.done).length}/{checklist.length}</span></div>{checklist.map(item => <div className={styles.workRow} key={item.label}><div className={styles.inlineLinks}>{item.done ? <Check size={16} color="#21613d" /> : <Circle size={15} color="#586071" />}<Link href={item.href}>{item.label}</Link></div></div>)}<div className={styles.inlineLinks}><Link href="/ferramentas">Preparar um vídeo<ArrowUpRight size={15} /></Link><Link href="/comecar">Continuar aprendendo<ArrowUpRight size={15} /></Link></div></section></div>
    {profiles.some(p => p.pixelCount > 0) && <section className={styles.panel}><h2>Seu lugar no mapa</h2>{profiles.filter(p => p.pixelCount > 0).map(p => <div className={styles.workRow} key={p.id}><div><h3>@{p.instagramHandle}</h3><p>{p.pixelCount.toLocaleString('pt-BR')} pixels · pagamento único · sem renovação</p></div><Link href="/meu-painel">Gerenciar meu bloco<ArrowUpRight size={15} /></Link></div>)}</section>}
    {isAdministrator(identity.userId) && <section className={styles.panel}><h2>Administração 1M</h2><div className={styles.inlineLinks}><Link href="/administracao/comunidade">Pessoas, listas e oportunidades<ArrowUpRight size={15} /></Link><Link href="/administracao/rede">Operação da rede<ArrowUpRight size={15} /></Link><Link href="/administracao">Revisar campanhas<ArrowUpRight size={15} /></Link><Link href="/administracao/aquisicao">Aquisição<ArrowUpRight size={15} /></Link></div></section>}
  </Workspace>
}
