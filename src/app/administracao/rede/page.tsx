import Link from 'next/link'
import { count, desc, eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { isAdministrator } from '@/lib/campaigns/admin'
import { brazilDate } from '@/lib/network'
import styles from '@/components/network/network.module.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Operação da rede — administração 1M' }
export default async function NetworkAdmin() {
  const identity = await verifiedIdentity()
  if (!identity || !isAdministrator(identity.userId)) notFound()
  const [brands, campaigns, active, proposals] = await Promise.all([
    db.select({ id: schema.brands.id, name: schema.brands.companyName, segment: schema.brands.segment, date: schema.brands.createdAt }).from(schema.brands).orderBy(desc(schema.brands.createdAt)).limit(100),
    db.select({ id: schema.campaigns.id, title: schema.campaigns.title, status: schema.campaigns.status, deadline: schema.campaigns.deadline, brand: schema.brands.companyName }).from(schema.campaigns).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).orderBy(desc(schema.campaigns.createdAt)).limit(100),
    db.select({ total: count() }).from(schema.blocks).where(eq(schema.blocks.status, 'active')),
    db.select({ total: count() }).from(schema.proposals),
  ])
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/administracao">Revisão de campanhas</Link><Link href="/administracao/comunidade">Gestão da comunidade</Link><Link href="/administracao/aquisicao">Aquisição</Link></nav><header className={styles.workspaceHeading}><div><h1>O movimento da rede.</h1><p>Visão operacional de empresas e campanhas. Listas, convites e programas administrados pela 1M continuam na gestão da comunidade.</p></div></header><div className={styles.metrics}><div><strong>{active[0]?.total ?? 0}</strong><span>perfis ativos</span></div><div><strong>{campaigns.length}{campaigns.length === 100 ? '+' : ''}</strong><span>campanhas exibidas</span></div><div><strong>{proposals[0]?.total ?? 0}</strong><span>propostas diretas</span></div></div><section className={styles.panel}><h2>Últimas campanhas</h2>{campaigns.length ? campaigns.map(c => <article className={styles.workRow} key={c.id}><div><span className={styles.status}>{c.status === 'open' ? 'Publicada' : 'Encerrada'}</span><h3>{c.title}</h3><p>{c.brand} · prazo {brazilDate(c.deadline)}</p></div><Link href={`/campanhas/${c.id}`}>Ver briefing</Link></article>) : <p>Nenhuma campanha cadastrada.</p>}</section><section className={styles.panel}><h2>Empresas cadastradas</h2>{brands.length ? brands.map(brand => <article className={styles.workRow} key={brand.id}><div><h3>{brand.name}</h3><p>{brand.segment || 'Sem segmento'} · {brazilDate(brand.date)}</p></div><Link href={`/empresa/${brand.id}`}>Ver página da empresa</Link></article>) : <p>Nenhuma empresa cadastrada.</p>}</section></div></main>
}
