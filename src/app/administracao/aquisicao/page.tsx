import Link from 'next/link'
import { and, desc, gte, sql } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { isAdministrator } from '@/lib/campaigns/admin'

export const dynamic = 'force-dynamic'
const labels: Record<string, string> = { landing_view: 'Visitas à apresentação', builder_view: 'Visitas ao editor', builder_start: 'Inícios de preenchimento', account_start: 'Inícios de cadastro', profile_published: 'Perfis publicados', checkout_view: 'Visitas ao mapa pago', checkout_start: 'Tentativas de checkout', brand_view: 'Visitas de marcas', briefing_sent: 'Briefings enviados' }

export default async function AcquisitionPage() {
  const identity = await verifiedIdentity()
  if (!identity || !isAdministrator(identity.userId)) notFound()
  const since = new Date(Date.now() - 30 * 86400000)
  let rows: { source: string; event: string; total: number }[] = []
  let unavailable = false
  try {
    rows = await db.select({ source: schema.funnelEvents.source, event: schema.funnelEvents.eventType, total: sql<number>`count(*)::int` }).from(schema.funnelEvents).where(and(gte(schema.funnelEvents.createdAt, since))).groupBy(schema.funnelEvents.source, schema.funnelEvents.eventType).orderBy(desc(sql`count(*)`))
  } catch { unavailable = true }
  const totals = Object.keys(labels).map(event => ({ event, total: rows.filter(row => row.event === event).reduce((sum, row) => sum + Number(row.total), 0) }))
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/administracao">← Administração</Link><Link href="/">Voltar ao início</Link></nav><div className="market-heading"><h1>Aquisição e ativação.</h1><p>Eventos dos últimos 30 dias de pessoas que aceitaram a medição opcional. São contagens de eventos, não pessoas únicas; não representam todas as visitas.</p></div>{unavailable ? <section className="market-panel"><h2>Medição indisponível</h2><p>Confira a conexão com o banco e a aplicação da migração 0008_funnel_events.sql.</p></section> : <><section className="market-panel"><h2>Etapas registradas</h2><div className="market-form-grid">{totals.map(row => <div className="market-owned" key={row.event}><strong>{row.total.toLocaleString('pt-BR')}</strong><p>{labels[row.event]}</p></div>)}</div></section><section className="market-panel mt-6"><h2>Detalhamento por canal</h2>{rows.length ? <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-2">Canal</th><th className="p-2">Etapa</th><th className="p-2">Eventos</th></tr></thead><tbody>{rows.map(row => <tr key={`${row.source}-${row.event}`}><td className="p-2">{row.source}</td><td className="p-2">{labels[row.event] ?? row.event}</td><td className="p-2">{Number(row.total).toLocaleString('pt-BR')}</td></tr>)}</tbody></table></div> : <p>Nenhum evento registrado no período.</p>}<p className="mt-4 text-sm">Os pagamentos confirmados não estão incluídos. Compare canais com cuidado: recusas de medição, recarregamentos e bloqueadores alteram os números.</p></section></>}</div></main>
}
