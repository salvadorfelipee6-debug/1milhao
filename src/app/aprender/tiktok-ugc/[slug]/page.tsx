import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ACADEMY_LESSONS, MODULES } from '@/lib/academy/course'
import { LessonPractice } from '@/components/academy/Progress'
import styles from '@/components/academy/academy.module.css'

export const dynamicParams = false
export function generateStaticParams() { return ACADEMY_LESSONS.map(lesson => ({ slug: lesson.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const current = ACADEMY_LESSONS.find(item => item.slug === slug)
  return { title: current?.title ?? 'Aula não encontrada', description: current?.outcome }
}
export default async function AcademyLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = ACADEMY_LESSONS.findIndex(lesson => lesson.slug === slug)
  const lesson = ACADEMY_LESSONS[index], next = ACADEMY_LESSONS[index+1], previous = ACADEMY_LESSONS[index-1]
  if (!lesson) notFound()
  return <main className={styles.page}><Link className={styles.back} href="/aprender/tiktok-ugc">Todas as aulas</Link><div className={styles.lessonLayout}><aside className={styles.lessonNav}><details><summary>Conteúdo da formação</summary><ol>{MODULES.map(module => <li key={module.title}><strong>{module.title}</strong><ol>{module.lessons.map(item => <li key={item.slug}><Link href={`/aprender/tiktok-ugc/${item.slug}`} aria-current={slug === item.slug ? 'page' : undefined}>{item.title}</Link></li>)}</ol></li>)}</ol></details><Link className={styles.back} href="/ugc/materiais">Materiais gratuitos</Link></aside><article className={styles.article}><header><div className={styles.meta}><span>Aula {index+1} de {ACADEMY_LESSONS.length}</span><span>≈ {lesson.minutes} min com prática</span></div><h1>{lesson.title}</h1><p className={styles.lead}>{lesson.outcome}</p><p className={styles.storageNote}>Módulo {lesson.moduleIndex+1}: {lesson.moduleTitle}</p></header>{lesson.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}<aside className={styles.example}><h2>Um exemplo para adaptar.</h2><p>{lesson.example}</p></aside><LessonPractice key={lesson.slug} lesson={lesson} /><footer className={styles.lessonFooter}>{previous && <Link className={styles.secondary} href={`/aprender/tiktok-ugc/${previous.slug}`}>Aula anterior</Link>}{next ? <Link className={styles.button} href={`/aprender/tiktok-ugc/${next.slug}`}>Próxima aula</Link> : <Link className={styles.button} href="/comunidade/participar">Conhecer a inscrição na comunidade</Link>}</footer><p className={styles.storageNote}>Você também pode voltar ao <Link className={styles.back} href="/aprender/tiktok-ugc">índice da formação</Link> e revisar qualquer aula.</p></article></div></main>
}
