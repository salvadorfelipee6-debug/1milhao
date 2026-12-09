import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { createContentPlan, markContentPlan } from './actions'

export const dynamic = 'force-dynamic'
export default async function ContentPage({ searchParams }: { searchParams: Promise<{ erro?: string, salvo?: string }> }) {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fconteudos')
  const query = await searchParams
  const plans = await db.select().from(schema.contentPlans).where(eq(schema.contentPlans.userId, identity.userId)).orderBy(desc(schema.contentPlans.createdAt)).limit(200)
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/">Voltar ao início</Link><div><Link href="/meu-perfil">Meu perfil</Link><Link href="/campanhas">Campanhas</Link></div></nav><div className="market-heading"><h1>Seus conteúdos em um só lugar.</h1><p>Organize ideias, legendas, canais e datas. A publicação é feita por você em cada rede; este painel não publica automaticamente.</p></div>{query.erro && <p className="market-alert" role="alert">Não foi possível salvar. Confira os campos, o link HTTPS e seu e-mail verificado.</p>}{query.salvo && <p className="market-success" role="status">Conteúdo salvo.</p>}
    <section className="market-panel"><h2>Planejar conteúdo</h2><form action={createContentPlan} className="market-form market-form-grid"><label>Título<input name="title" required minLength={2} maxLength={120} /></label><label>Canais<input name="platforms" required minLength={2} maxLength={250} placeholder="Instagram, TikTok, YouTube..." /></label><label>Data pretendida<input name="plannedDate" type="date" /></label><label>Link da mídia<input name="mediaUrl" type="url" maxLength={500} placeholder="https://" /></label><label className="market-full">Legenda ou roteiro<textarea name="caption" rows={5} maxLength={5000} /></label><button type="submit" className="market-button">Salvar conteúdo</button></form></section>
    <section className="market-panel"><h2>Meu planejamento</h2>{plans.length ? plans.map(plan => <article className="market-owned" key={plan.id}><h3>{plan.title}</h3><p>{plan.platforms} · {plan.plannedDate ? plan.plannedDate.split('-').reverse().join('/') : 'Sem data'} · {plan.status === 'published' ? 'Marcado como publicado' : plan.status === 'planned' ? 'Planejado' : 'Rascunho'}</p>{plan.caption && <p className="market-report-details">{plan.caption}</p>}{plan.mediaUrl && <p><a href={plan.mediaUrl} target="_blank" rel="noopener noreferrer">Abrir mídia</a></p>}<p><Link href={`/conteudos/${plan.id}`}>Editar conteúdo</Link></p><form action={markContentPlan} className="market-review"><input type="hidden" name="id" value={plan.id} /><button name="status" value="published" type="submit">Marcar como publicado</button><button name="status" value="draft" type="submit">Voltar a rascunho</button></form></article>) : <p>Nenhum conteúdo salvo ainda.</p>}</section>
  </div></main>
}
