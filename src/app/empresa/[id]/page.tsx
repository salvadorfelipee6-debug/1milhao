import Link from 'next/link'
import { and, desc, eq, gte } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { todayInBrazil } from '@/lib/campaigns/validation'

export const dynamic = 'force-dynamic'
export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const [brand] = await db.select({ id: schema.brands.id, companyName: schema.brands.companyName, segment: schema.brands.segment }).from(schema.brands).where(eq(schema.brands.id, id)).limit(1)
  if (!brand) notFound()
  const campaigns = await db.select({ id: schema.campaigns.id, title: schema.campaigns.title, compensation: schema.campaigns.compensation, deadline: schema.campaigns.deadline }).from(schema.campaigns).where(and(eq(schema.campaigns.brandId, id), eq(schema.campaigns.status, 'open'), gte(schema.campaigns.deadline, todayInBrazil()))).orderBy(desc(schema.campaigns.createdAt))
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/campanhas">Campanhas</Link><Link href="/marcas/painel">Área de marcas</Link></nav><div className="market-heading"><p className="market-kicker">EMPRESA · {brand.segment}</p><h1>{brand.companyName}</h1><p>Conheça as campanhas abertas desta empresa. As informações são fornecidas pela marca.</p></div><h2>Oportunidades abertas</h2>{campaigns.length ? <div className="market-campaigns">{campaigns.map(c => <article className="market-campaign" key={c.id}><h3><Link href={`/campanhas/${c.id}`}>{c.title}</Link></h3><p>{c.compensation}</p><Link href={`/campanhas/${c.id}`}>Ver briefing</Link></article>)}</div> : <div className="market-empty">Esta empresa não tem campanhas abertas no momento.</div>}</div></main>
}
