import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { and, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { requireMember } from '@/lib/community/access'
import { communityLessonProgress } from '@/lib/community/schema'
import { LESSONS } from '@/lib/community/content'
import { CommunityShell, Notice, Status } from '@/components/community/CommunityUI'
import { SubmitButton } from '@/components/community/SubmitButton'
import { completeLesson } from '../../actions'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Preparação para creators', robots: { index: false, follow: false } }
export default async function LessonPage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ ok?: string }> }) {
  const { member } = await requireMember()
  const { id } = await params
  const lesson = LESSONS.find(l => l.id === id)
  if (!lesson) notFound()
  const [completed] = await db.select().from(communityLessonProgress).where(and(eq(communityLessonProgress.memberId, member.id), eq(communityLessonProgress.lessonId, id))).limit(1)
  const next = LESSONS[LESSONS.findIndex(l => l.id === id) + 1]
  return <CommunityShell active="/comunidade/aprender"><Link className="network-back" href="/comunidade/aprender"><ArrowLeft size={16} aria-hidden="true" /> Voltar à trilha</Link><article className="network-article"><header><Status>{lesson.minutes} min de preparação</Status><h1>{lesson.title}</h1><p>{lesson.summary}</p></header><Notice ok={(await searchParams).ok} />{lesson.sections.map(s => <section key={s.title}><h2>{s.title}</h2><p>{s.body}</p></section>)}<section className="network-exercise"><h2>Antes de seguir.</h2><p>Use esta lista para colocar o conteúdo em prática.</p><ul>{lesson.checklist.map(c => <li key={c}><label><input type="checkbox" />{c}</label></li>)}</ul></section><footer>{completed ? <Status tone="green">Etapa concluída</Status> : <form action={completeLesson}><input type="hidden" name="lessonId" value={lesson.id} /><SubmitButton>Marcar como concluída</SubmitButton></form>}{next && <Link className="network-button secondary" href={`/comunidade/aprender/${next.id}`}>Próxima etapa <ArrowRight size={16} aria-hidden="true" /></Link>}</footer></article></CommunityShell>
}
