import { ArrowUpRight } from 'lucide-react'
import { and, desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { requireMember } from '@/lib/community/access'
import { communityPosts, communityQuestions } from '@/lib/community/schema'
import { CommunityShell, Empty, Notice, DateLabel, Status } from '@/components/community/CommunityUI'
import { SubmitButton } from '@/components/community/SubmitButton'
import { askCommunityQuestion } from '../actions'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mural da comunidade', robots: { index: false, follow: false } }
export default async function CommunityWall({ searchParams }: { searchParams: Promise<{ ok?: string, erro?: string }> }) {
  const { member } = await requireMember()
  const p = await searchParams
  const [posts, questions] = await Promise.all([
    db.select().from(communityPosts).where(eq(communityPosts.status,'published')).orderBy(desc(communityPosts.pinned),desc(communityPosts.createdAt)).limit(50),
    db.select().from(communityQuestions).where(eq(communityQuestions.memberId,member.id)).orderBy(desc(communityQuestions.createdAt)).limit(30),
  ])
  return <CommunityShell active="/comunidade/mural" title="Uma conversa que continua." description="Avisos da equipe e um espaço para esclarecer o que você precisa antes de criar."><Notice ok={p.ok} error={p.erro} /><div className="network-wall-grid"><section><h2>Avisos da comunidade</h2>{!posts.length ? <Empty title="Você já tem um lugar por aqui.">Os próximos avisos da equipe aparecerão neste mural. Comece pela trilha e use o espaço de dúvidas sempre que precisar.</Empty> : posts.map(post => <article className="network-post" key={post.id}><div>{post.pinned && <Status>Fixado</Status>}<DateLabel date={post.createdAt} /></div><h3>{post.title}</h3><p>{post.body}</p>{post.url && <a href={post.url} target="_blank" rel="noopener noreferrer" className="network-text-link">Abrir material <ArrowUpRight size={16} aria-hidden="true" /></a>}</article>)}</section><section className="network-question-box"><h2>Fale com a equipe.</h2><p>Suas dúvidas e respostas ficam visíveis apenas para você e a administração.</p><form action={askCommunityQuestion} className="network-form"><label className="network-field">O que você precisa saber?<textarea name="body" minLength={15} maxLength={2000} rows={5} required placeholder="Descreva sua dúvida. Não compartilhe senhas ou dados de pagamento." /></label><SubmitButton>Enviar dúvida</SubmitButton></form>{questions.map(q => <article className="network-question" key={q.id}><Status tone={q.answer ? 'green' : 'neutral'}>{q.answer ? 'Respondida' : 'Aguardando a equipe'}</Status><p>{q.body}</p>{q.answer && <div><strong>Equipe 1M</strong><p>{q.answer}</p></div>}<DateLabel date={q.createdAt} /></article>)}</section></div></CommunityShell>
}
