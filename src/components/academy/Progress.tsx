'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, Download, Upload } from 'lucide-react'
import { ACADEMY_LESSONS, type AcademyLesson } from '@/lib/academy/course'
import { ACADEMY_KEY, emptyProgress, parseAcademyProgress, withCompleted, type AcademyProgress } from '@/lib/academy/progress'
import styles from './academy.module.css'

function useProgress() {
  const [progress, setProgress] = useState<AcademyProgress>(emptyProgress)
  const [notice, setNotice] = useState('')
  const [ready, setReady] = useState(false)
  useEffect(() => {
    function read() {
      try { const raw = localStorage.getItem(ACADEMY_KEY); setProgress(raw ? parseAcademyProgress(raw) : emptyProgress()) }
      catch { setNotice('Não foi possível ler o progresso neste navegador. Você pode continuar e baixar um backup.') }
      setReady(true)
    }
    read(); window.addEventListener('1m-academy-change', read); window.addEventListener('storage', read)
    return () => { window.removeEventListener('1m-academy-change', read); window.removeEventListener('storage', read) }
  }, [])
  function save(value: AcademyProgress) {
    setProgress(value)
    try { localStorage.setItem(ACADEMY_KEY, JSON.stringify(value)); window.dispatchEvent(new Event('1m-academy-change')); setNotice('Progresso salvo neste navegador.') }
    catch { setNotice('O navegador não permitiu salvar. Baixe seu backup antes de sair.'); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a'); a.href = url; a.download = '1m-progresso-tiktok-ugc.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return { progress, save, notice, setNotice, ready, download }
}

export function CourseProgress() {
  const { progress, save, notice, setNotice, ready, download } = useProgress()
  const input = useRef<HTMLInputElement>(null)
  const next = ACADEMY_LESSONS.find(lesson => !progress.completed.includes(lesson.slug))
  return <section className={styles.progress} aria-label="Seu progresso na formação">
    <div><h2>{ready && progress.completed.length === ACADEMY_LESSONS.length ? 'Sua trilha está concluída.' : 'Um vídeo de cada vez.'}</h2><p>{ready ? `${progress.completed.length} de ${ACADEMY_LESSONS.length} aulas concluídas neste navegador.` : 'Carregando seu progresso…'}</p><progress aria-label="Aulas concluídas" value={progress.completed.length} max={ACADEMY_LESSONS.length} /></div>
    <div className={styles.actions}>
      <Link className={styles.button} href={`/aprender/tiktok-ugc/${next?.slug ?? ACADEMY_LESSONS[0]?.slug ?? 'o-que-e-ugc'}`}>{progress.completed.length ? next ? 'Continuar minha formação' : 'Revisar a formação' : 'Começar a primeira aula'}</Link>
      <button className={styles.textButton} type="button" disabled={!ready} onClick={download}><Download size={17} aria-hidden="true" />Baixar progresso</button>
      <button className={styles.textButton} type="button" disabled={!ready} onClick={() => input.current?.click()}><Upload size={17} aria-hidden="true" />Importar progresso</button>
      <input ref={input} type="file" accept="application/json,.json" hidden aria-label="Backup de progresso" onChange={async event => {
        const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; if (!file) return
        try {
          if (file.size > 32768) throw new Error('Use um backup de até 32 KB.')
          const imported = parseAcademyProgress(await file.text())
          save({ ...imported, completed: [...new Set([...progress.completed, ...imported.completed])] })
        } catch (error) { setNotice(error instanceof Error ? error.message : 'Não foi possível importar. Escolha um backup válido.') }
      }} />
    </div>
    <p className={styles.storageNote}>Sem conta. O progresso fica neste navegador; exporte para guardar ou levar a outro aparelho. Não é sincronizado com a comunidade.</p>
    <p role="status" className={styles.status}>{notice}</p>
  </section>
}

export function LessonPractice({ lesson }: { lesson: AcademyLesson }) {
  const { progress, save, notice, ready, download } = useProgress()
  const [checks, setChecks] = useState<string[]>([])
  const [answer, setAnswer] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const complete = progress.completed.includes(lesson.slug)
  const eligible = checks.length === lesson.exercise.length && checked && answer === lesson.question.answer
  return <section className={styles.practice} aria-labelledby="practice-title">
    <h2 id="practice-title">Agora coloque em prática.</h2>
    <p>Faça o exercício, confira seu entendimento e registre a conclusão quando estiver pronto.</p>
    <fieldset><legend>Seu exercício</legend>{lesson.exercise.map((task, i) => <label key={task} className={styles.check}><input type="checkbox" checked={checks.includes(String(i))} onChange={event => setChecks(items => event.target.checked ? [...items, String(i)] : items.filter(item => item !== String(i)))} /><span>{task}</span></label>)}</fieldset>
    <fieldset><legend>{lesson.question.prompt}</legend>{lesson.question.options.map((option, i) => <label key={option} className={styles.check}><input type="radio" name={`quiz-${lesson.slug}`} checked={answer === i} onChange={() => { setAnswer(i); setChecked(false) }} /><span>{option}</span></label>)}</fieldset>
    <button type="button" className={styles.secondary} disabled={answer === null} onClick={() => setChecked(true)}>Conferir minha resposta</button>
    {checked && <p role="status" className={styles.feedback}>{answer === lesson.question.answer ? 'Isso mesmo. ' : 'Releia este ponto e tente outra resposta. '}{lesson.question.explanation}</p>}
    <div className={styles.actions}>{complete ? <><span className={styles.completed}><Check size={19} aria-hidden="true" />Aula concluída</span><button type="button" className={styles.textButton} onClick={() => save(withCompleted(progress, lesson.slug, false))}>Marcar para revisar</button></> : <button type="button" className={styles.button} disabled={!ready || !eligible} onClick={() => save(withCompleted(progress, lesson.slug, true))}>Concluir esta aula</button>}<button type="button" className={styles.textButton} disabled={!ready} onClick={download}><Download size={17} aria-hidden="true" />Baixar meu progresso</button></div>
    {!complete && <p className={styles.storageNote}>Para concluir, marque os exercícios e confira a resposta correta. Seu registro fica neste navegador.</p>}
    <p role="status" className={styles.status}>{notice}</p>
  </section>
}
