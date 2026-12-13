import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { getConversation } from '@/lib/campaigns/conversation'
import { reviewDelivery, submitDelivery } from './actions'

export const dynamic = 'force-dynamic'
export default async function DeliveriesPage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ erro?: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const identity = await verifiedIdentity()
  if (!identity) redirect(`/entrar?redirect_url=${encodeURIComponent(`/entregas/${id}`)}`)
  const conversation = await getConversation(id, identity)
  if (!conversation) notFound()
  const query = await searchParams
  const deliveries = await db.select().from(schema.campaignDeliverables).where(eq(schema.campaignDeliverables.applicationId, id)).orderBy(desc(schema.campaignDeliverables.createdAt)).limit(200)
  return <main className="market-page"><div className="market-wrap"><nav className="market-nav"><Link href={`/conversas/${id}`}>Voltar à conversa</Link><Link href={`/campanhas/${conversation.campaignId}`}>Ver campanha</Link></nav><div className="market-heading"><h1>Entregas da parceria.</h1><p>{conversation.title} · {conversation.companyName} e {conversation.creatorName}</p></div>
    {query.erro && <p className="market-alert" role="alert">{query.erro === 'comentario' ? 'Explique o ajuste em pelo menos 10 caracteres para orientar a próxima versão.' : 'Não foi possível enviar. Confira os campos, aguarde um minuto e tente novamente.'}</p>}
    <section className="market-panel"><h2>Trabalhos enviados</h2><p>Os links são fornecidos pelo creator. Confirme as condições de acesso antes de revisar.</p>{deliveries.length ? deliveries.map(delivery => <article className="market-owned" key={delivery.id}><h3>{delivery.title}</h3><p><a href={delivery.url} target="_blank" rel="noopener noreferrer">Abrir entrega</a> · {delivery.status === 'approved' ? 'Aprovada' : delivery.status === 'changes' ? 'Ajustes solicitados' : 'Aguardando revisão'}</p>{delivery.notes && <p className="market-report-details">{delivery.notes}</p>}{delivery.reviewNotes && <p className="market-report-details"><strong>Retorno da marca:</strong> {delivery.reviewNotes}</p>}{conversation.role === 'brand' && delivery.status === 'submitted' && <form action={reviewDelivery} className="market-form"><input type="hidden" name="id" value={id} /><input type="hidden" name="deliverableId" value={delivery.id} /><label>Comentários de revisão<textarea name="notes" maxLength={2000} rows={3} /></label><div className="market-review"><button type="submit" name="decision" value="approved">Aprovar</button><button type="submit" name="decision" value="changes">Solicitar ajustes</button></div></form>}</article>) : <p>Nenhuma entrega enviada ainda.</p>}</section>
    {conversation.role === 'creator' && (conversation.applicationStatus === 'shortlisted' ? <section className="market-panel"><h2>Enviar trabalho</h2><p>Compartilhe um link HTTPS com acesso para a marca. Para enviar uma nova versão após ajustes, envie outra entrega.</p><form action={submitDelivery} className="market-form"><input type="hidden" name="id" value={id} /><label>Nome da entrega<input name="title" minLength={3} maxLength={120} required /></label><label>Link do trabalho<input name="url" type="url" maxLength={500} required placeholder="https://" /></label><label>Observações<textarea name="notes" maxLength={2000} rows={3} /></label><button type="submit" className="market-button">Enviar para revisão</button></form></section> : <section className="market-panel"><p>O envio de entregas fica disponível após a marca selecionar sua candidatura.</p></section>)}
  </div></main>
}
