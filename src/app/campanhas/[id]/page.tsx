import Link from 'next/link'
import { and, eq, inArray } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { todayInBrazil } from '@/lib/campaigns/validation'
import { applyToCampaign } from '../actions'
import { reportCampaign } from './report-actions'

export const dynamic = 'force-dynamic'
export default async function CampaignPage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ enviada?: string, erro?: string, denuncia?: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const query = await searchParams
  const [campaign] = await db.select({ campaign: schema.campaigns, brandId: schema.brands.id, companyName: schema.brands.companyName, segment: schema.brands.segment }).from(schema.campaigns).innerJoin(schema.brands, eq(schema.campaigns.brandId, schema.brands.id)).where(eq(schema.campaigns.id, id)).limit(1)
  if (!campaign) notFound()
  const identity = await verifiedIdentity()
  const profiles = identity?.emails.length ? await db.select({ id: schema.blocks.id, displayName: schema.blocks.displayName, handle: schema.blocks.instagramHandle }).from(schema.blocks).where(and(eq(schema.blocks.status, 'active'), inArray(schema.blocks.contactEmail, identity.emails))) : []
  const available = campaign.campaign.status === 'open' && campaign.campaign.deadline >= todayInBrazil()
  return <main className="market-page"><div className="market-wrap market-detail"><nav className="market-nav"><Link href="/campanhas">Todas as campanhas</Link><Link href="/minhas-candidaturas">Minhas candidaturas</Link></nav>
    <p className="market-kicker"><Link href={`/empresa/${campaign.brandId}`}>{campaign.companyName}</Link> · {campaign.segment}</p><h1>{campaign.campaign.title}</h1><p className="market-muted">Inscrições até {campaign.campaign.deadline.split('-').reverse().join('/')} · {available ? 'Aberta' : 'Encerrada'}</p>
    <div className="market-detail-grid"><div className="market-copy"><section><h2>Sobre a oportunidade</h2><p>{campaign.campaign.description}</p></section><section><h2>Entregas esperadas</h2><p>{campaign.campaign.deliverables}</p></section><section><h2>Uso do conteúdo</h2><p>{campaign.campaign.usageRights}</p></section></div>
    <aside className="market-side"><h2>Detalhes</h2><dl><dt>Canais</dt><dd>{campaign.campaign.platforms}</dd><dt>Contrapartida</dt><dd>{campaign.campaign.compensationType === 'paid' ? 'Remuneração' : campaign.campaign.compensationType === 'product' ? 'Permuta' : 'A combinar'}: {campaign.campaign.compensation}</dd></dl><p className="market-muted">As condições são informadas pela marca. Combine contrato, direitos e pagamento diretamente antes de produzir.</p></aside></div>
    <section className="market-apply"><h2>Apresente seu trabalho</h2>{query.enviada && <p className="market-success" role="status">Candidatura enviada. A marca poderá analisar seu perfil.</p>}{query.erro && <p className="market-alert" role="alert">{query.erro === 'denuncia' ? 'Não foi possível enviar a denúncia. Verifique seu e-mail e tente novamente.' : 'Não foi possível enviar. A campanha pode estar encerrada, o perfil pode não pertencer ao seu e-mail ou você já se candidatou.'}</p>}
      {!available ? <p>Esta campanha não recebe novas candidaturas.</p> : !identity ? <p>Para se candidatar, <Link href={`/entrar?redirect_url=${encodeURIComponent(`/campanhas/${id}`)}`}>entre ou crie uma conta</Link> com o e-mail usado no seu perfil.</p> : !identity.emails.length ? <p>Verifique seu e-mail na conta antes de se candidatar.</p> : !profiles.length ? <p>Não encontramos um perfil ativo com o e-mail verificado da sua conta. <Link href="/meu-perfil">Crie seu perfil gratuito</Link> ou use o e-mail cadastrado na compra. Perfis antigos sem e-mail precisam de atendimento.</p> : <form action={applyToCampaign} className="market-form"><input type="hidden" name="campaignId" value={id} /><label>Seu perfil<select name="blockId" required>{profiles.map(p => <option key={p.id} value={p.id}>{p.displayName} · @{p.handle}</option>)}</select></label><label>Por que seu trabalho combina com a campanha?<textarea name="message" minLength={20} maxLength={2000} required rows={5} /></label><button className="market-button" type="submit">Enviar candidatura</button></form>}
    </section>
    <details className="market-report"><summary>Denunciar esta campanha</summary><p>Use este formulário para informar um possível problema à equipe. É necessário entrar com uma conta e confirmar seu e-mail.</p>{query.denuncia && <p className="market-success" role="status">Denúncia registrada para análise.</p>}<form action={reportCampaign} className="market-form"><input type="hidden" name="campaignId" value={id} /><label>Motivo<select name="reason"><option value="fraud">Suspeita de fraude</option><option value="misleading">Informações enganosas</option><option value="inappropriate">Conteúdo inadequado</option><option value="other">Outro motivo</option></select></label><label>Conte o que aconteceu<textarea name="details" required minLength={10} maxLength={2000} rows={3} /></label><button type="submit" className="market-button">Enviar denúncia</button></form></details>
    </div></main>
}
