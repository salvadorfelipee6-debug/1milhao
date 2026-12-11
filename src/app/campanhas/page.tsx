import Link from 'next/link'
import { and, desc, eq, gte } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { todayInBrazil } from '@/lib/campaigns/validation'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Campanhas para creators' }

export default async function CampanhasPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const params = await searchParams
  const campaigns = await db.select({ id: schema.campaigns.id, title: schema.campaigns.title, platforms: schema.campaigns.platforms, compensationType: schema.campaigns.compensationType, compensation: schema.campaigns.compensation, deadline: schema.campaigns.deadline, companyName: schema.brands.companyName, brandId: schema.brands.id })
    .from(schema.campaigns).innerJoin(schema.brands, eq(schema.campaigns.brandId, schema.brands.id))
    .where(and(eq(schema.campaigns.status, 'open'), gte(schema.campaigns.deadline, todayInBrazil())))
    .orderBy(desc(schema.campaigns.createdAt)).limit(100)
  return <main className="market-page"><div className="market-wrap">
    <nav className="market-nav"><Link href="/">Voltar ao início</Link><div><Link href="/marcas/painel">Sou uma marca</Link><Link href="/minhas-candidaturas">Minhas candidaturas</Link></div></nav>
    <div className="market-heading"><h1>Encontre sua próxima parceria.</h1><p>Explore briefings de marcas, veja as condições e apresente seu trabalho. Cada campanha é publicada pela própria empresa.</p><Link className="market-button secondary" href="/marcas/painel">Publicar uma campanha</Link></div>
    {params.erro && <p className="market-alert" role="alert">Não foi possível continuar. Verifique seus dados e tente novamente.</p>}
    <div className="market-list-title"><h2>Campanhas abertas</h2><span>{campaigns.length} {campaigns.length === 1 ? 'oportunidade' : 'oportunidades'}</span></div>
    {campaigns.length ? <div className="market-campaigns">{campaigns.map(c => <article key={c.id} className="market-campaign"><div className="market-campaign-top"><Link href={`/empresa/${c.brandId}`}>{c.companyName}</Link><span>Até {c.deadline.split('-').reverse().join('/')}</span></div><h3><Link href={`/campanhas/${c.id}`}>{c.title}</Link></h3><p>{c.platforms}</p><div className="market-campaign-bottom"><span>{c.compensationType === 'paid' ? 'Remuneração' : c.compensationType === 'product' ? 'Permuta' : 'A combinar'}: {c.compensation}</span><Link href={`/campanhas/${c.id}`}>Ver briefing</Link></div></article>)}</div> : <div className="market-empty"><h3>Ainda não há campanhas abertas.</h3><p>Novas oportunidades aparecerão aqui quando forem publicadas por marcas. Enquanto isso, prepare seus exemplos e teste uma melhoria no próximo conteúdo.</p><Link href="/comecar">Continuar minha preparação</Link></div>}
  </div></main>
}
