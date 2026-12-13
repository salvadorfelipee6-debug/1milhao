import Link from 'next/link'
import { and, desc, eq, inArray } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { Workspace, WorkspaceHeading, EmptyState } from '@/components/network/Workspace'
import { Submit } from '@/components/network/Submit'
import { brazilDate } from '@/lib/network'
import { respondProposal } from './actions'
import styles from '@/components/network/network.module.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Propostas diretas — 1M Influencer' }
export default async function ProposalsPage({ searchParams }: { searchParams: Promise<{ visao?: string, erro?: string, respondida?: string }> }) {
  const query = await searchParams, brandView = query.visao === 'marca'
  const identity = await verifiedIdentity()
  if (!identity) redirect(`/entrar?redirect_url=${encodeURIComponent(brandView ? '/propostas?visao=marca' : '/propostas')}`)
  const [brand] = brandView ? await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1) : []
  const profiles = !brandView && identity.emails.length ? await db.select({ id: schema.blocks.id }).from(schema.blocks).where(and(eq(schema.blocks.status, 'active'), inArray(schema.blocks.contactEmail, identity.emails))) : []
  const ids = profiles.map(p => p.id)
  const condition = brandView ? (brand ? eq(schema.proposals.brandId, brand.id) : undefined) : ids.length ? inArray(schema.proposals.blockId, ids) : undefined
  const rows = condition ? await db.select({ proposal: schema.proposals, company: schema.brands.companyName, contact: schema.brands.contactName, email: schema.brands.contactEmail, creator: schema.blocks.displayName, handle: schema.blocks.instagramHandle }).from(schema.proposals).innerJoin(schema.brands, eq(schema.brands.id, schema.proposals.brandId)).innerJoin(schema.blocks, eq(schema.blocks.id, schema.proposals.blockId)).where(and(condition, eq(schema.blocks.status, 'active'))).orderBy(desc(schema.proposals.sentAt)) : []
  if (!brandView && ids.length) await db.update(schema.proposals).set({ status: 'read', readAt: new Date() }).where(and(inArray(schema.proposals.blockId, ids), eq(schema.proposals.status, 'sent')))
  const labels = { sent: brandView ? 'Enviada' : 'Nova proposta', read: 'Em análise', accepted: 'Interesse confirmado', declined: 'Não aceita' }
  return <Workspace role={brandView ? 'brand' : 'creator'} active="proposals"><WorkspaceHeading title={brandView ? 'Uma ideia. Um convite direto.' : 'Marcas que querem criar com você.'} description={brandView ? 'Acompanhe as propostas que sua empresa enviou pelo perfil de cada creator.' : 'Leia as condições e decida se faz sentido continuar a conversa.'} action={<Link href={brandView ? '/marcas#encontrar' : '/painel'} className="btn-secondary">{brandView ? 'Encontrar creators' : 'Voltar ao meu espaço'}<ArrowUpRight size={16} /></Link>} />
    {query.erro && <p role="alert" className={`${styles.notice} ${styles.error}`}>{query.erro === 'limite' ? 'Aguarde um minuto e tente novamente.' : 'Não foi possível responder. A proposta pode ter sido respondida ou estar indisponível para esta conta.'}</p>}
    {query.respondida && <p role="status" className={`${styles.notice} ${styles.success}`}>Resposta registrada. A empresa pode acompanhar pelo painel dela.</p>}
    {rows.length ? rows.map(row => <article key={row.proposal.id} className={styles.panel}><div className={styles.sectionHead}><div><span className={styles.status} data-state={row.proposal.status === 'accepted' ? 'approved' : row.proposal.status}>{labels[row.proposal.status]}</span><h2 style={{ marginTop: 12 }}>{brandView ? row.creator : row.company}</h2><p className={styles.draftStatus}>{row.proposal.campaignType || 'Proposta de parceria'} · {brazilDate(row.proposal.sentAt)}</p></div><Link href={`/influencer/${row.handle}`}>Ver perfil<ArrowUpRight size={15} /></Link></div><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{row.proposal.message}</p><div className={styles.twoFields}><p>Condição: <strong>{row.proposal.budget || 'A combinar'}</strong></p><p>Prazo: <strong>{row.proposal.deadline || 'A combinar'}</strong></p></div>{!brandView && (row.proposal.status === 'sent' || row.proposal.status === 'read') && <form action={respondProposal} style={{ marginTop: 20 }}><input name="id" type="hidden" value={row.proposal.id} /><div className={styles.inlineLinks}><Submit name="status" value="accepted" pending="Registrando…">Tenho interesse</Submit><Submit name="status" value="declined" secondary pending="Registrando…">Não tenho interesse</Submit></div></form>}{!brandView && row.proposal.status === 'accepted' && <div className={styles.notice}>Continue o alinhamento com {row.contact}: <a href={`mailto:${row.email}`}>{row.email}</a>. Confirmar interesse não substitui contrato nem confirma pagamento.</div>}{brandView && row.proposal.status === 'accepted' && <p className={styles.notice}>O creator confirmou interesse. Continue o alinhamento pelos canais do perfil ou convide-o a se candidatar a uma campanha para acompanhar mensagens e entregas pela 1M.</p>}</article>) : <EmptyState title={brandView ? 'Seu primeiro convite começa pelo perfil.' : 'Ainda não há propostas diretas.'} href={brandView ? '/marcas#encontrar' : '/meu-perfil'} action={brandView ? 'Explorar creators' : 'Preparar minha página'}>{brandView ? 'Abra o perfil de um creator e use “Enviar proposta”. É necessário cadastrar sua empresa.' : 'Mantenha seus exemplos e redes atualizados. As marcas podem conhecer seu trabalho e enviar uma proposta.'}</EmptyState>}
  </Workspace>
}
