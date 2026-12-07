import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { notFound, redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { getConversation } from '@/lib/campaigns/conversation'
import { sendMessage } from './actions'

export const dynamic = 'force-dynamic'
export default async function ConversationPage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ erro?: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const identity = await verifiedIdentity()
  if (!identity) redirect(`/entrar?redirect_url=${encodeURIComponent(`/conversas/${id}`)}`)
  const conversation = await getConversation(id, identity)
  if (!conversation) notFound()
  const query = await searchParams
  const messages = (await db.select({ id: schema.campaignMessages.id, body: schema.campaignMessages.body, senderRole: schema.campaignMessages.senderRole, createdAt: schema.campaignMessages.createdAt }).from(schema.campaignMessages).where(eq(schema.campaignMessages.applicationId, id)).orderBy(desc(schema.campaignMessages.createdAt)).limit(500)).reverse()
  return <main className="market-page"><div className="market-wrap market-detail"><nav className="market-nav"><Link href={conversation.role === 'brand' ? '/marcas/painel' : '/minhas-candidaturas'}>Voltar ao painel</Link><div><Link href={`/entregas/${id}`}>Entregas</Link><Link href={`/campanhas/${conversation.campaignId}`}>Ver campanha</Link></div></nav><div className="market-heading"><p className="market-kicker">CONVERSA PRIVADA</p><h1>{conversation.title}</h1><p>{conversation.companyName} e {conversation.creatorName} · @{conversation.creatorHandle}</p></div>
    <section className="market-panel"><h2>Mensagens</h2><p>Conversem sobre entregas, prazos, direitos e pagamento. A plataforma não intermedeia o pagamento desta parceria.</p>{messages.length ? <div className="market-messages">{messages.map(message => <article key={message.id} className={`market-message ${message.senderRole === conversation.role ? 'own' : ''}`}><strong>{message.senderRole === 'brand' ? conversation.companyName : conversation.creatorName}</strong><p>{message.body}</p><time dateTime={message.createdAt.toISOString()}>{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(message.createdAt)}</time></article>)}</div> : <p>Ainda não há mensagens. Inicie a conversa abaixo.</p>}{query.erro && <p className="market-alert" role="alert">Você enviou muitas mensagens. Aguarde um minuto e tente novamente.</p>}<form action={sendMessage} className="market-form"><input type="hidden" name="id" value={id} /><label>Sua mensagem<textarea name="body" required maxLength={3000} rows={4} /></label><button type="submit" className="market-button">Enviar mensagem</button></form></section>
  </div></main>
}
