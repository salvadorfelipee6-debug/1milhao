import { ACADEMY_LESSONS } from './course'

export const ACADEMY_KEY = '1m-academy-tiktok-ugc-v1'
export const COURSE_ID = 'tiktok-ugc'
export type AcademyProgress = { version: 1; course: typeof COURSE_ID; completed: string[] }
export const emptyProgress = (): AcademyProgress => ({ version: 1, course: COURSE_ID, completed: [] })
const known = new Set(ACADEMY_LESSONS.map(lesson => lesson.slug))

export function parseAcademyProgress(raw: string): AcademyProgress {
  if (raw.length > 32768) throw new Error('O arquivo é grande demais. Use um backup de progresso da formação.')
  const value: unknown = JSON.parse(raw)
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Formato de backup inválido.')
  const p = value as Record<string, unknown>
  if (p.version !== 1 || p.course !== COURSE_ID || !Array.isArray(p.completed) || p.completed.length > ACADEMY_LESSONS.length || !p.completed.every(id => typeof id === 'string' && known.has(id))) throw new Error('Este arquivo não é um backup compatível desta formação.')
  return { version: 1, course: COURSE_ID, completed: [...new Set(p.completed as string[])] }
}

export function withCompleted(progress: AcademyProgress, slug: string, completed: boolean): AcademyProgress {
  if (!known.has(slug)) return progress
  return { ...progress, completed: completed ? [...new Set([...progress.completed, slug])] : progress.completed.filter(id => id !== slug) }
}
