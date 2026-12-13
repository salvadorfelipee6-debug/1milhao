import Link from 'next/link'
import { and, desc, eq, inArray } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { Workspace, WorkspaceHeading, EmptyState } from '@/components/network/Workspace'
import { applicationStatus, deliveryStatus, brazilDate } from '@/lib/network'
import { ArrowUpRight } from 'lucide-react'
import styles from '@/components/network/network.module.css'

export const dynamic = 'force-dynamic'
export default async function MyApplications() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fminhas-candidaturas')
  const rows = identity.emails.length ? await db.select({ id: schema.campaignApplications.id, status: schema.campaignApplications.status, campaignId: schema.campaigns.id, title: schema.campaigns.title, company: schema.brands.companyName, handle: schema.blocks.instagramHandle }).from(schema.campaignApplications).innerJoin(schema.blocks, eq(schema.blocks.id, schema.campaignApplications.blockId)).innerJoin(schema.campaigns, eq(schema.campaigns.id, schema.campaignApplications.campaignId)).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).where(and(inArray(schema.blocks.contactEmail, identity.emails), eq(schema.blocks.status, 'active'))).orderBy(desc(schema.campaignApplications.createdAt)) : []
  const ids = rows.map(row => row.id)
  const deliveries = ids.length ? await db.select().from(schema.campaignDeliverables).where(inArray(schema.campaignDeliverables.applicationId, ids)).orderBy(desc(schema.campaignDeliverables.createdAt)) : []
  return <Workspace role="creator" active="applications"><WorkspaceHeading title="Parcerias em movimento." description="Da candidatura à última versão. Acompanhe o combinado e o retorno de cada marca." action={<Link href="/campanhas" className="btn-primary">Explorar campanhas<ArrowUpRight size={17} /></Link>} />{rows.length ? rows.map(row => { const works = deliveries.filter(d => d.applicationId === row.id); return <article className={styles.panel} key={row.id}><div className={styles.sectionHead}><div><span className={styles.status} data-state={row.status}>{applicationStatus[row.status]}</span><h2 style={{ marginTop: 12 }}>{row.title}</h2><p className={styles.draftStatus}>{row.company} · /{row.handle}</p></div><Link href={`/campanhas/${row.campaignId}`}>Ver combinado<ArrowUpRight size={15} /></Link></div>{works.length ? works.map(work => <div key={work.id} className={styles.workRow}><div><span className={styles.status} data-state={work.status}>{deliveryStatus[work.status]}</span><h3>{work.title}</h3><p>{brazilDate(work.createdAt)}{work.reviewNotes ? ` · ${work.reviewNotes}` : ''}</p></div><Link href={`/entregas/${row.id}`}>Abrir entrega<ArrowUpRight size={15} /></Link></div>) : <p>{row.status === 'shortlisted' ? 'Vocês já podem alinhar a produção. Confira prazo, uso e pagamento antes de gravar.' : row.status === 'declined' ? 'Esta candidatura não foi selecionada. Continue preparando seus exemplos e conhecendo outros projetos.' : 'A marca pode analisar seu perfil e sua apresentação.'}</p>}<div className={styles.inlineLinks}><Link href={`/conversas/${row.id}`}>Abrir conversa<ArrowUpRight size={15} /></Link>{row.status === 'shortlisted' && <Link href={`/entregas/${row.id}`}>Enviar ou revisar trabalho<ArrowUpRight size={15} /></Link>}</div></article> }) : <EmptyState title="Seu primeiro projeto começa com seus exemplos." href="/campanhas" action="Conhecer campanhas">Veja os briefings publicados, confira as condições e apresente seu trabalho quando houver encaixe.</EmptyState>}</Workspace>
}
