import Link from 'next/link'
import { and, eq } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { todayInBrazil } from '@/lib/campaigns/validation'
import { editCampaign } from '@/app/campanhas/actions'

export const dynamic = 'force-dynamic'
export default async function EditCampaign({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ erro?: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fmarcas%2Fpainel')
  const [campaign] = await db.select({ campaign: schema.campaigns }).from(schema.campaigns).innerJoin(schema.brands, eq(schema.brands.id, schema.campaigns.brandId)).where(and(eq(schema.campaigns.id, id), eq(schema.brands.clerkUserId, identity.userId))).limit(1)
  if (!campaign) notFound()
  const [application] = await db.select({ id: schema.campaignApplications.id }).from(schema.campaignApplications).where(eq(schema.campaignApplications.campaignId, id)).limit(1)
  const query = await searchParams, c = campaign.campaign
  const locked = !!application || c.status !== 'open'
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/marcas/painel">Voltar ao painel</Link><Link href={`/campanhas/${id}`}>Ver campanha</Link></nav><div className="market-heading"><h1>Editar campanha.</h1><p>Para proteger quem já se candidatou, os termos deixam de ser editáveis após a primeira candidatura. Você pode encerrar a campanha e criar outra.</p></div>{query.erro && <p className="market-alert" role="alert">{query.erro === 'bloqueada' ? 'A campanha foi encerrada ou já recebeu candidaturas.' : 'Revise os campos e a data informados.'}</p>}{locked ? <div className="market-empty">Esta campanha não pode mais ser editada.</div> : <section className="market-panel"><h2>Briefing</h2><form action={editCampaign} className="market-form market-form-grid"><input type="hidden" name="campaignId" value={id} /><label className="market-full">Título<input name="title" minLength={5} maxLength={120} required defaultValue={c.title} /></label><label className="market-full">Sobre a campanha<textarea name="description" minLength={30} maxLength={3000} rows={4} required defaultValue={c.description} /></label><label className="market-full">Entregas<textarea name="deliverables" minLength={10} maxLength={1500} rows={3} required defaultValue={c.deliverables} /></label><label className="market-full">Direitos de uso<textarea name="usageRights" minLength={10} maxLength={1500} rows={3} required defaultValue={c.usageRights} /></label><label>Tipo de contrapartida<select name="compensationType" required defaultValue={c.compensationType}><option value="paid">Remuneração</option><option value="product">Permuta / produto</option><option value="negotiable">A combinar</option></select></label><label>Valor ou detalhe<input name="compensation" required minLength={3} maxLength={100} defaultValue={c.compensation} /></label><label>Canais<input name="platforms" required minLength={2} maxLength={200} defaultValue={c.platforms} /></label><label>Inscrições até<input type="date" name="deadline" required min={todayInBrazil()} defaultValue={c.deadline} /></label><button className="market-button" type="submit">Salvar alterações</button></form></section>}</div></main>
}
