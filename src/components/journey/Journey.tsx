'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Download, Upload } from 'lucide-react'
import { JOURNEY_KEY, JOURNEY_LEVELS, emptyJourney, getJourneyNext, parseJourney, type JourneyProgress } from '@/lib/journey'
import styles from './journey.module.css'

function useJourney() {
  const [progress, setProgress] = useState<JourneyProgress>(emptyJourney)
  const [ready, setReady] = useState(false)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    function read() {
      try { const raw = localStorage.getItem(JOURNEY_KEY); setProgress(raw ? parseJourney(raw) : emptyJourney()) }
      catch { setNotice('Não foi possível ler sua jornada. Seus dados antigos foram preservados; você pode continuar nesta aba e baixar um backup.') }
      setReady(true)
    }
    read(); window.addEventListener('1m-journey-change', read); window.addEventListener('storage', read)
    return () => { window.removeEventListener('1m-journey-change', read); window.removeEventListener('storage', read) }
  }, [])
  function save(value: JourneyProgress) {
    setProgress(value)
    try { localStorage.setItem(JOURNEY_KEY, JSON.stringify(value)); window.dispatchEvent(new Event('1m-journey-change')); setNotice('Jornada salva neste navegador.') }
    catch { setNotice('O navegador não permitiu salvar. Baixe um backup antes de sair.') }
  }
  return { progress, ready, notice, setNotice, save }
}

export function JourneyNext() {
  const { progress, ready } = useJourney()
  const next = getJourneyNext(progress)
  return <section className={styles.continue} aria-label="Seu próximo passo na 1M"><div><h2>{ready && next ? next.title : 'Qual é o seu próximo passo?'}</h2><p>{ready && next ? next.detail : 'Escolha seu momento e siga uma sequência para praticar, apresentar seu trabalho e preparar parcerias.'}</p></div><Link href="/comecar">{ready && progress.level ? 'Continuar minha jornada' : 'Encontrar meu caminho'}<ArrowRight size={18} aria-hidden="true" /></Link></section>
}

export function Journey() {
  const { progress, ready, notice, setNotice, save } = useJourney()
  const file = useRef<HTMLInputElement>(null)
  const level = JOURNEY_LEVELS.find(item => item.id === progress.level)
  const next = getJourneyNext(progress)
  const count = level?.steps.filter(step => progress.completed.includes(`${level.id}:${step.id}`)).length ?? 0
  const nextLevel = level ? JOURNEY_LEVELS[JOURNEY_LEVELS.findIndex(item => item.id === level.id) + 1] : undefined
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a'); link.href = url; link.download = 'minha-jornada-1m.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <>
    <fieldset className={styles.choose}><legend>Em que momento você está?</legend><p>Escolha pelo que você já faz. Você pode trocar de caminho e acessar todas as ferramentas a qualquer momento.</p><div className={styles.levels}>{JOURNEY_LEVELS.map(item => <label key={item.id}><input type="radio" name="journey-level" value={item.id} checked={progress.level === item.id} disabled={!ready} onChange={() => save({ ...progress, level: item.id })} /><span><strong>{item.label}</strong><span>{item.description}</span></span></label>)}</div></fieldset>
    {level ? <section className={styles.plan} aria-labelledby="plan-title"><div className={styles.planHeading}><div><h2 id="plan-title">{level.goal}</h2><p>{count} de {level.steps.length} passos confirmados por você.</p></div><progress value={count} max={level.steps.length} aria-label="Passos confirmados no caminho escolhido" /></div>
      {next ? <div className={styles.next}><div><h3>Agora: {next.title.toLocaleLowerCase('pt-BR')}</h3><p>{next.detail}</p></div><Link className={styles.primary} href={next.href}>{next.action}<ArrowRight size={18} aria-hidden="true" /></Link></div> : <div className={styles.next}><div><h3>Você completou este ciclo.</h3><p>{nextLevel ? `Seu próximo caminho: ${nextLevel.label.toLocaleLowerCase('pt-BR')}. Seus passos anteriores continuam salvos.` : 'Escolha uma nova ideia, planeje a semana e repita o ciclo com o que aprendeu.'}</p></div>{nextLevel ? <button className={styles.primary} type="button" onClick={() => save({ ...progress, level: nextLevel.id })}>Ir para o próximo caminho<ArrowRight size={18} aria-hidden="true" /></button> : <Link className={styles.primary} href="/conteudos">Planejar meu próximo conteúdo<ArrowRight size={18} aria-hidden="true" /></Link>}</div>}
      <ol className={styles.steps}>{level.steps.map(step => { const id = `${level.id}:${step.id}`; const done = progress.completed.includes(id); return <li key={id} data-done={done}><div className={styles.stepCopy}><h3>{step.title}{done && <Check size={20} aria-label="Confirmado por você" />}</h3><p>{step.detail}</p><Link href={step.href}>{step.action}<ArrowRight size={16} aria-hidden="true" /></Link></div><label className={styles.confirm}><input type="checkbox" checked={done} onChange={event => save({ ...progress, completed: event.target.checked ? [...progress.completed, id] : progress.completed.filter(item => item !== id) })} /><span>{step.evidence}</span></label></li> })}</ol>
    </section> : <section className={styles.first}><h2>Começou hoje? Faça uma pequena escolha.</h2><p>Selecione “Estou começando”. Hoje, seu objetivo é escolher uma ideia e transformar essa ideia em um roteiro que você consiga gravar.</p><Link href="/ferramentas?etapa=ideias">Prefiro explorar as ideias primeiro<ArrowRight size={17} aria-hidden="true" /></Link></section>}
    <section className={styles.storage} aria-label="Backup da jornada"><h2>Leve sua jornada com você.</h2><p>As confirmações ficam neste navegador, separadas do progresso das aulas e da conta da comunidade. Marcar um passo não valida portfólio nem aprovação para campanhas. Exporte para continuar em outro aparelho.</p><div className={styles.actions}><button type="button" disabled={!ready} onClick={download}><Download size={17} aria-hidden="true" />Baixar minha jornada</button><button type="button" disabled={!ready} onClick={() => file.current?.click()}><Upload size={17} aria-hidden="true" />Importar jornada</button></div><input hidden type="file" accept="application/json,.json" ref={file} aria-label="Backup da jornada" onChange={async event => {
      const importedFile = event.currentTarget.files?.[0]; event.currentTarget.value = ''; if (!importedFile) return
      try { if (importedFile.size > 32768) throw new Error('Use um backup de até 32 KB.'); const imported = parseJourney(await importedFile.text()); save({ ...imported, completed: [...new Set([...progress.completed, ...imported.completed])] }) }
      catch (error) { setNotice(error instanceof Error ? error.message : 'Não foi possível importar. Seu progresso foi preservado.') }
    }} /><p role="status">{notice || (ready ? 'Escolha seu momento para começar.' : 'Abrindo sua jornada…')}</p></section>
  </>
}
