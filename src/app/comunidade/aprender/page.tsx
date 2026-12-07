import Link from 'next/link'
import { eq } from 'drizzle-orm'
import { Check, ArrowUpRight } from 'lucide-react'
import { db } from '@/lib/db'
import { requireMember } from '@/lib/community/access'
import { communityLessonProgress } from '@/lib/community/schema'
import { LESSONS } from '@/lib/community/content'
import { CommunityShell, Status } from '@/components/community/CommunityUI'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Trilha de preparação', robots: { index: false, follow: false } }
export default async function CommunityLearning() {
  const { member } = await requireMember()
  const progress = await db.select().from(communityLessonProgress).where(eq(communityLessonProgress.memberId, member.id))
  const done = new Set(progress.map(p => p.lessonId))
  return <CommunityShell active="/comunidade/aprender" title="Prepare seu próximo sim." description="Uma trilha prática para conhecer o produto, criar com clareza e entregar o que foi combinado. No seu ritmo."><div className="network-section-heading"><p>{done.size} de {LESSONS.length} etapas concluídas</p><Status>Conteúdo gratuito</Status></div><ol className="network-lessons">{LESSONS.map((lesson,i) => <li key={lesson.id}><Link href={`/comunidade/aprender/${lesson.id}`}><span className={done.has(lesson.id) ? 'done' : ''}>{done.has(lesson.id) ? <Check size={22} aria-label="Concluída" /> : String(i+1).padStart(2,'0')}</span><div><h2>{lesson.title}</h2><p>{lesson.summary}</p><small>Leitura e exercício · cerca de {lesson.minutes} min</small></div><ArrowUpRight aria-hidden="true" size={22} /></Link></li>)}</ol><p className="network-muted">Concluir a trilha registra sua preparação na comunidade. Não é certificação profissional nem garantia de seleção.</p></CommunityShell>
}
