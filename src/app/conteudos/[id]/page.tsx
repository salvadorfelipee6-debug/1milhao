import Link from 'next/link'
import { and, eq } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { editContentPlan } from '../actions'

export const dynamic = 'force-dynamic'
export default async function EditContent({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ erro?: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fconteudos')
  const [plan] = await db.select().from(schema.contentPlans).where(and(eq(schema.contentPlans.id, id), eq(schema.contentPlans.userId, identity.userId))).limit(1)
  if (!plan) notFound()
  const query = await searchParams
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href="/conteudos">Voltar ao planejamento</Link></nav><div className="market-heading"><h1>Editar conteúdo.</h1><p>Atualize seu roteiro e os canais escolhidos. A publicação continua sendo feita por você em cada rede.</p></div>{query.erro && <p className="market-alert" role="alert">Confira os campos e o endereço HTTPS.</p>}<section className="market-panel"><form action={editContentPlan} className="market-form market-form-grid"><input type="hidden" name="id" value={id} /><label>Título<input name="title" required minLength={2} maxLength={120} defaultValue={plan.title} /></label><label>Canais<input name="platforms" required minLength={2} maxLength={250} defaultValue={plan.platforms} /></label><label>Data pretendida<input name="plannedDate" type="date" defaultValue={plan.plannedDate ?? ''} /></label><label>Link da mídia<input name="mediaUrl" type="url" maxLength={500} defaultValue={plan.mediaUrl ?? ''} /></label><label className="market-full">Legenda ou roteiro<textarea name="caption" rows={5} maxLength={5000} defaultValue={plan.caption} /></label><button type="submit" className="market-button">Salvar alterações</button></form></section></div></main>
}
