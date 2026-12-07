import Link from 'next/link'
import { and, desc, eq, inArray } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'

export const dynamic = 'force-dynamic'
export default async function MyApplications() {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fminhas-candidaturas')
  const rows = identity.emails.length ? await db.select({ id: schema.campaignApplications.id, status: schema.campaignApplications.status, campaignId: schema.campaigns.id, title: schema.campaigns.title, company: schema.brands.companyName, handle: schema.blocks.instagramHandle }).from(schema.campaignApplications).innerJoin(schema.blocks, eq(schema.blocks.id, schema.campaignApplications.blockId)).innerJoin(schema.campaigns, eq(schema.campaigns.id, schema.campaignApplications.campaignId)).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).where(and(inArray(schema.blocks.contactEmail, identity.emails), eq(schema.blocks.status, 'active'))).orderBy(desc(schema.campaignApplications.createdAt)) : []
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/campanhas">Campanhas</Link><Link href="/meu-perfil">Meu perfil</Link></nav><div className="market-heading"><h1>Minhas candidaturas.</h1><p>Acompanhe as oportunidades para as quais você enviou seu perfil.</p></div>{rows.length ? <div className="market-campaigns">{rows.map(row => <article className="market-campaign" key={row.id}><p>{row.company} · @{row.handle}</p><h3><Link href={`/campanhas/${row.campaignId}`}>{row.title}</Link></h3><p>{row.status === 'shortlisted' ? 'Selecionado para conversa' : row.status === 'declined' ? 'Não selecionado' : 'Candidatura recebida'}</p><Link href={`/conversas/${row.id}`}>Abrir conversa</Link></article>)}</div> : <div className="market-empty"><h2>Nenhuma candidatura por aqui.</h2><p>Explore os briefings e encontre uma campanha que combine com seu trabalho.</p><Link href="/campanhas">Ver campanhas</Link></div>}</div></main>
}
