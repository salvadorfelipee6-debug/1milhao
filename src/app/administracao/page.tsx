import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { isAdministrator } from '@/lib/campaigns/admin'
import { reviewReport } from './actions'

export const dynamic = 'force-dynamic'
export default async function AdminPage() {
  const identity = await verifiedIdentity()
  if (!identity || !isAdministrator(identity.userId)) notFound()
  const reports = await db.select({ id: schema.campaignReports.id, campaignId: schema.campaignReports.campaignId, reason: schema.campaignReports.reason, details: schema.campaignReports.details, createdAt: schema.campaignReports.createdAt, title: schema.campaigns.title, company: schema.brands.companyName }).from(schema.campaignReports).innerJoin(schema.campaigns, eq(schema.campaigns.id, schema.campaignReports.campaignId)).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).where(eq(schema.campaignReports.status, 'open')).orderBy(desc(schema.campaignReports.createdAt)).limit(200)
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/">Voltar ao início</Link><Link href="/campanhas">Campanhas</Link><Link href="/administracao/rede">Operação da rede</Link><Link href="/administracao/comunidade">Comunidade</Link><Link href="/administracao/aquisicao">Aquisição</Link></nav><div className="market-heading"><h1>Revisão de campanhas.</h1><p>Analise denúncias abertas e encerre campanhas quando necessário.</p></div><section className="market-panel"><h2>Denúncias abertas · {reports.length}</h2>{reports.length ? reports.map(r => <article className="market-owned" key={r.id}><h3><Link href={`/campanhas/${r.campaignId}`}>{r.title}</Link></h3><p>{r.company} · {r.reason}</p><p className="market-report-details">{r.details}</p><form action={reviewReport} className="market-review"><input type="hidden" name="reportId" value={r.id} /><input type="hidden" name="campaignId" value={r.campaignId} /><button type="submit" name="decision" value="resolve">Marcar como revisada</button><button type="submit" name="decision" value="close">Encerrar campanha</button></form></article>) : <p>Nenhuma denúncia aberta.</p>}</section></div></main>
}
