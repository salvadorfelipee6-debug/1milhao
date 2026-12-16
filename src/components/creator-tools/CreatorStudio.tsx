'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Bookmark, Check, Clipboard, Download, FileText, Lightbulb, ListChecks, MessageCircle, Play, TrendingUp, Upload, X } from 'lucide-react'
import { Recorder } from './Recorder'
import { aiBrief, brandMessage, buildCaption, buildScript, compareResults, contentIdeas, continuationRate, emptyWorkspace, EXAMPLE_DRAFT, firstSteps, makeId, openings, parseBackup, PRE_PUBLISH, readingSeconds, resultInputSchema, shotList, STEPS, STORAGE_KEY, type CreatorDraft, type CreatorWorkspace, type ToolStep } from '@/lib/creator-tools/engine'
import { RESOURCES } from '@/lib/creator-tools/resources'
import styles from './tools.module.css'

const icons = [ListChecks, Lightbulb, FileText, Play, Check, TrendingUp, MessageCircle]
type TextField = 'name' | 'topic' | 'audience' | 'subject' | 'product' | 'problem' | 'demonstration' | 'observation' | 'brand' | 'portfolio'
function downloadFile(name: string, content: string, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a'); link.href = url; link.download = name; link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function csvCell(value: string | number) {
  const text = String(value)
  return `"${(/^[\s]*[=+@\-]|^[\t\r\n]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`
}

export function CreatorStudio({ initialStep }: { initialStep: ToolStep }) {
  const [data, setData] = useState<CreatorWorkspace>(emptyWorkspace)
  const [step, setStep] = useState<ToolStep>(initialStep)
  const [ready, setReady] = useState(false)
  const [canPersist, setCanPersist] = useState(true)
  const [storageStatus, setStorageStatus] = useState('Abrindo seu espaço…')
  const [rawRecovery, setRawRecovery] = useState('')
  const [notice, setNotice] = useState('')
  const [metricError, setMetricError] = useState('')
  const [compareA, setCompareA] = useState('')
  const [compareB, setCompareB] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const importInput = useRef<HTMLInputElement>(null)
  const d = data.draft
  const current = STEPS.find(s => s.id === step)!
  const ideas = contentIdeas(d), hooks = openings(d), plan = firstSteps(d)
  const firstResult = data.results.find(r => r.id === compareA) ?? data.results[0]
  const secondResult = data.results.find(r => r.id === compareB) ?? data.results[1]

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        try { setData(parseBackup(raw)) }
        catch { setRawRecovery(raw); setCanPersist(false); setStorageStatus('Não consegui abrir o rascunho antigo. Ele foi preservado. Baixe uma cópia antes de importar um backup válido.') }
      }
    } catch { setCanPersist(false); setStorageStatus('O navegador não permitiu salvar. Você pode usar as ferramentas nesta aba e baixar seu backup.') }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready || !canPersist) return
    const timer = window.setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); setStorageStatus('Rascunho salvo neste navegador.') }
      catch { setCanPersist(false); setStorageStatus('Não há espaço para salvar no navegador. Baixe seu backup para guardar o trabalho desta aba.') }
    }, 400)
    return () => clearTimeout(timer)
  }, [data, ready, canPersist])

  function update<K extends keyof CreatorDraft>(key: K, value: CreatorDraft[K]) { setData(prev => ({ ...prev, draft: { ...prev.draft, [key]: value } })) }
  function move(next: ToolStep) {
    setStep(next); setNotice(''); setMetricError('')
    window.requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); if (innerWidth < 850) heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' }) })
  }
  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); setNotice('Texto copiado. Agora é só colar onde você quiser.') }
    catch { setNotice('O navegador não deixou copiar. Selecione o texto na tela e copie, ou use o botão para baixar.') }
  }
  function useIdea(title: string) { setData(prev => ({ ...prev, draft: { ...prev.draft, subject: title.slice(0, 180), selectedHook: 0 } })); move('roteiro') }
  function makeScript(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (![d.subject, d.problem, d.demonstration].every(value => value.trim().length >= 2)) { setNotice('Preencha o assunto, o que quer ajudar a pessoa a fazer e o que vai mostrar.'); return }
    update('script', buildScript(d)); setNotice('Roteiro montado. Leia em voz alta e troque o que não parece com você.')
  }
  function saveScript() {
    if (!d.script.trim()) return
    if (data.scripts.some(s => s.text === d.script)) { setNotice('Esse roteiro já está guardado na sua lista.'); return }
    if (data.scripts.length >= 30) { setNotice('Você já guardou 30 roteiros. Baixe seu backup e exclua um da lista para guardar outro.'); return }
    setData(prev => ({ ...prev, scripts: [{ id: makeId(), title: d.subject.trim() || 'Meu roteiro', text: d.script, createdAt: new Date().toISOString() }, ...prev.scripts] }))
    setNotice('Roteiro guardado na sua lista, neste navegador.')
  }
  function saveIdea(title: string) {
    if (data.ideas.includes(title)) { setNotice('Essa ideia já está na sua lista.'); return }
    if (data.ideas.length >= 30) { setNotice('Sua lista tem 30 ideias. Use ou remova uma antes de guardar outra.'); return }
    setData(prev => ({ ...prev, ideas: [...prev.ideas, title] })); setNotice('Ideia guardada neste navegador.')
  }
  function toggle(list: 'completed' | 'checks', index: number) { setData(prev => ({ ...prev, [list]: prev[list].includes(index) ? prev[list].filter(n => n !== index) : [...prev[list], index] })) }
  async function importBackup(file?: File) {
    if (!file) return
    try {
      if (file.size > 2_000_000) throw new Error('size')
      const restored = parseBackup(await file.text())
      if (!window.confirm('Importar este backup vai substituir o rascunho desta aba. Baixe o backup atual antes se quiser guardar os dois. Continuar?')) return
      setData(restored); setCanPersist(true); setRawRecovery(''); setNotice('Backup importado. Seu trabalho está disponível novamente.')
    } catch { setNotice('Não consegui importar. Escolha um backup JSON baixado aqui, com até 2 MB. Nenhum dado atual foi substituído.') }
    finally { if (importInput.current) importInput.current.value = '' }
  }
  function addResult(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMetricError('')
    const form = event.currentTarget
    const parsed = resultInputSchema.safeParse(Object.fromEntries(new FormData(form)))
    if (!parsed.success) { setMetricError(parsed.error.issues.find(i => i.code === 'custom')?.message ?? 'Confira o nome, o começo do vídeo e os números. Use quantidades inteiras a partir de zero.'); return }
    if (data.results.length >= 50) { setMetricError('Você já registrou 50 resultados. Baixe o backup e remova um registro antes de adicionar outro.'); return }
    setData(prev => ({ ...prev, results: [{ ...parsed.data, id: makeId(), createdAt: new Date().toISOString() }, ...prev.results] }))
    form.reset(); setNotice('Resultado registrado. Escolha duas versões para comparar.')
  }
  function exportResults() {
    const rows = [['Vídeo', 'Começo', 'Rede', 'Horas depois de publicar', 'Visualizações', 'Continuaram após 3s', 'Registro'], ...data.results.map(r => [r.title, r.opening, r.platform, r.hours, r.views, r.continued ?? '', r.createdAt])]
    downloadFile('meus-testes-1m.csv', '\uFEFF' + rows.map(row => row.map(csvCell).join(';')).join('\r\n'), 'text/csv;charset=utf-8')
  }
  function field(key: TextField, label: string, placeholder: string, max: number, multiline = false, required = false) {
    return <label>{label}{multiline ? <textarea name={key} value={d[key]} maxLength={max} rows={3} required={required} minLength={required ? 2 : undefined} placeholder={placeholder} onChange={e => update(key, e.target.value)} /> : <input name={key} value={d[key]} maxLength={max} required={required} minLength={required ? 2 : undefined} placeholder={placeholder} onChange={e => update(key, e.target.value)} />}</label>
  }
  return <main className={styles.studio}>
    <a className={styles.skip} href="#ferramenta-atual">Pular para a ferramenta</a>
    <header className={styles.header}><Link href="/ferramentas" className={styles.sectionHome}><FileText size={20} aria-hidden="true" />Ferramentas grátis</Link><nav aria-label="Atalhos para criar"><Link href="/comecar">Meu próximo passo</Link><Link href="/#mapa">O mapa</Link><Link href="/comunidade">Comunidade</Link><Link href="/criar">Link na bio grátis <ArrowUpRight size={16} aria-hidden="true" /></Link></nav></header>
    <div className={styles.layout}>
      <aside className={styles.sidebar}><div className={styles.sidebarTitle}>Seu espaço de criação<span>Grátis. Sem precisar criar conta.</span></div><nav aria-label="Ferramentas de criação">{STEPS.map((item, i) => { const Icon = icons[i]!; return <button key={item.id} type="button" aria-current={step === item.id ? 'step' : undefined} onClick={() => move(item.id)}><Icon size={19} aria-hidden="true" /><span>{item.label}</span>{step === item.id && <ArrowRight size={16} aria-hidden="true" />}</button> })}</nav><div className={styles.storage}><p role="status">{storageStatus}</p><details data-storage><summary>Guardar uma cópia dos meus textos</summary><p>Seu texto e seus números ficam neste navegador. A gravação fica só na aba até você baixar.</p><button type="button" onClick={() => downloadFile('meu-backup-1m.json', JSON.stringify(data, null, 2), 'application/json')} disabled={!ready}><Download size={15} />Baixar meu backup</button><button type="button" onClick={() => importInput.current?.click()} disabled={!ready}><Upload size={15} />Importar meu backup</button><input ref={importInput} type="file" accept="application/json,.json" aria-label="Arquivo de backup" hidden onChange={e => importBackup(e.target.files?.[0])} />{rawRecovery && <button type="button" onClick={() => downloadFile('rascunho-antigo-1m.txt', rawRecovery)}>Baixar dados antigos preservados</button>}</details></div></aside>
      <div className={styles.workArea}>
        <div className={styles.pageHeading}><div><h1 id="ferramenta-atual" ref={heading} tabIndex={-1}>{current.label}</h1><p>{current.description}</p></div><Link href="/conteudos" className={styles.textLink}>Meu calendário <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        {!ready && <p className={styles.loading}>Carregando seu rascunho…</p>}
        <div className={styles.notice} role="status" aria-live="polite">{notice}</div>
        <noscript><p className={styles.help}>Ative o JavaScript para usar as ferramentas e guardar seu rascunho neste navegador.</p></noscript>
        <fieldset className={styles.workspace} disabled={!ready} aria-busy={!ready}>
        {step === 'plano' && <div className={styles.columns}>
          <section className={styles.formSection}><h2>Vamos começar pelo que você já sabe.</h2><p>Você não precisa de uma câmera cara nem de muitos seguidores. Primeiro, escolha um assunto e alguém para ajudar.</p><div className={styles.fields}>
            {field('name', 'Como você se chama?', 'Seu nome', 60)}
            {field('topic', 'Sobre o que você quer criar?', 'Ex.: receitas fáceis', 120)}
            {field('audience', 'Para quem você quer falar?', 'Ex.: quem mora sozinho', 160)}
            <label>Em que momento você está?<select value={d.level} onChange={e => update('level', e.target.value as CreatorDraft['level'])}><option value="comecando">Quero começar do zero</option><option value="melhorando">Já posto e quero melhorar</option></select></label>
          </div><div className={styles.actions}><button type="button" className={styles.primary} onClick={() => move(d.level === 'melhorando' ? 'testes' : 'ideias')}>{d.level === 'melhorando' ? 'Melhorar meu próximo vídeo' : 'Encontrar minha primeira ideia'}<ArrowRight size={17} /></button><button type="button" className={styles.textButton} onClick={() => { if (d.topic || d.script) { setNotice('Seu rascunho já tem informações. Use os campos para adaptar ao seu assunto.'); return } setData(prev => ({ ...prev, draft: { ...EXAMPLE_DRAFT } })); setNotice('Exemplo preenchido. Troque pelas suas informações quando quiser.') }}>Ver um exemplo preenchido</button></div><p className={styles.fine}>Abra o exemplo de cozinha para entender como funciona. Depois, troque pelo seu assunto: algo que você conhece ou está aprendendo.</p></section>
          <section className={styles.plan}><div className={styles.sectionRow}><h2>Seu plano em 7 passos</h2><span>{new Set(data.completed).size}/7</span></div><progress value={new Set(data.completed).size} max={7} aria-label="Passos concluídos" /><p className={styles.help}>Pode fazer um por dia ou seguir no seu ritmo. Marque o que já conseguiu fazer.</p><ol>{plan.map((item, i) => <li key={item.title}><label className={styles.taskCheck}><input type="checkbox" checked={data.completed.includes(i)} onChange={() => toggle('completed', i)} /><span><strong>{item.title}</strong><span>{item.text}</span></span></label>{i > 0 && <button type="button" className={styles.textButton} onClick={() => move(item.tool)}>Fazer este passo <ArrowRight size={14} /></button>}</li>)}</ol></section>
        </div>}
        {step === 'ideias' && <section><div className={styles.toolIntro}><h2>Uma ideia simples já dá um vídeo.</h2><p>Use seu assunto para responder uma dúvida, mostrar um processo ou contar algo que você aprendeu.</p></div><div className={styles.twoFields}>{field('topic', 'Seu assunto', 'Ex.: organização da casa', 120)}{field('audience', 'Para quem', 'Ex.: quem tem pouco espaço', 160)}</div><div className={styles.ideaList}>{ideas.map(idea => <article key={idea.title}><div><h3>{idea.title}</h3><span className={styles.format}>{idea.format}</span><p>{idea.shot}</p></div><div className={styles.ideaActions}><button type="button" className={styles.secondary} onClick={() => useIdea(idea.title)}>Montar roteiro <ArrowRight size={16} /></button><button type="button" className={styles.textButton} onClick={() => saveIdea(idea.title)} aria-label={`Guardar ideia: ${idea.title}`}><Bookmark size={16} />{data.ideas.includes(idea.title) ? 'Guardada' : 'Guardar'}</button></div></article>)}</div>{data.ideas.length > 0 && <section className={styles.savedSection}><h2>Ideias que você guardou</h2>{data.ideas.map(idea => <div className={styles.savedRow} key={idea}><button type="button" className={styles.textButton} onClick={() => useIdea(idea)}>{idea}<ArrowRight size={15} /></button><button type="button" className={styles.iconButton} aria-label={`Remover ideia: ${idea}`} onClick={() => setData(prev => ({ ...prev, ideas: prev.ideas.filter(s => s !== idea) }))}><X size={17} /></button></div>)}</section>}</section>}
        {step === 'roteiro' && <div className={styles.columns}><form className={styles.formSection} onSubmit={makeScript}><h2>O que vai acontecer no seu vídeo?</h2><p>Preencha com coisas que você pode mostrar de verdade. O roteiro organiza essas informações para você adaptar.</p><div className={styles.fields}>
          {field('subject', 'Qual é a ideia do vídeo?', 'Ex.: macarrão em uma panela', 180, false, true)}
          {field('product', 'Vai mostrar algum produto? (opcional)', 'Ex.: minha panela', 120)}
          {field('problem', 'O que você quer ajudar a pessoa a fazer?', 'Ex.: cozinhar sem sujar um monte de louça', 300, true, true)}
          {field('demonstration', 'O que você vai mostrar na prática?', 'Ex.: coloco os ingredientes na mesma panela e mostro o ponto do macarrão', 600, true, true)}
          {field('observation', 'O que você observou ou aprendeu? (opcional)', 'Ex.: no fim, tenho só uma panela para lavar', 400, true)}
          <div className={styles.twoFields}><label>Tempo que você quer tentar<select value={d.seconds} onChange={e => update('seconds', Number(e.target.value) as CreatorDraft['seconds'])}><option value={30}>30 segundos</option><option value={45}>45 segundos</option><option value={60}>1 minuto</option></select></label><label>Como quer terminar?<select value={d.action} onChange={e => update('action', e.target.value as CreatorDraft['action'])}><option value="salvar">Pedir para salvar</option><option value="comentar">Fazer uma pergunta</option><option value="perfil">Convidar para o perfil</option><option value="produto">Indicar o link do produto</option></select></label></div>
          <label>Escolha um começo<select value={d.selectedHook} onChange={e => update('selectedHook', Number(e.target.value))}>{hooks.map((hook, i) => <option key={hook.angle} value={i}>{hook.angle}: {hook.text}</option>)}</select></label>
        </div><button type="submit" className={styles.primary}>Montar meu roteiro <ArrowRight size={17} /></button><p className={styles.fine}>Montar novamente substitui o texto ao lado. Guarde a versão atual se quiser manter as duas.</p></form><section className={styles.output}><h2>Seu texto para falar</h2><label className={styles.scriptLabel}>Edite para ficar com a sua cara<textarea name="script" rows={14} value={d.script} maxLength={10000} onChange={e => update('script', e.target.value)} placeholder="Seu roteiro aparece aqui depois de preencher as informações." /></label><p className={styles.fine}>{d.script.trim() ? `Cerca de ${readingSeconds(d.script)} segundos de fala. É uma estimativa; ensaie para ajustar ao seu ritmo.` : 'Use suas próprias palavras. Você pode alterar qualquer parte.'}</p><div className={styles.actions}><button type="button" className={styles.primary} onClick={() => move('gravar')} disabled={!d.script.trim()}>Ensaiar e gravar <Play size={17} /></button><button type="button" className={styles.secondary} onClick={() => copy(d.script)} disabled={!d.script.trim()}><Clipboard size={16} />Copiar</button><button type="button" className={styles.secondary} onClick={saveScript} disabled={!d.script.trim()}><Bookmark size={16} />Guardar roteiro</button><button type="button" className={styles.textButton} onClick={() => downloadFile('meu-roteiro-1m.txt', d.script)} disabled={!d.script.trim()}><Download size={16} />Baixar texto</button></div><h3>O que filmar em cada parte</h3><ol className={styles.shots}>{shotList(d).map(shot => <li key={shot.title}><span>{shot.time}</span><div><strong>{shot.title}</strong><p>{shot.instruction}</p></div></li>)}</ol><details className={styles.details}><summary>Já usa uma IA para escrever?</summary><p>Leve suas informações para a ferramenta que você já usa. Confira e adapte a resposta antes de gravar.</p><button type="button" className={styles.secondary} onClick={() => copy(aiBrief(d))}>Copiar pedido com minhas informações</button></details></section></div>}
        <div hidden={step !== 'gravar'}><section className={styles.recordingTool}><div className={styles.toolIntro}><h2>Leia com calma. Fale do seu jeito.</h2><p>Não precisa decorar. Você pode ensaiar aqui e gravar pelo aplicativo do celular, ou usar a câmera nesta página.</p></div><Recorder text={d.script} active={step === 'gravar'} /><div className={styles.actions}><button type="button" className={styles.secondary} onClick={() => move('roteiro')}>Voltar ao meu texto</button><button type="button" className={styles.primary} onClick={() => move('revisar')}>Conferir antes de publicar <ArrowRight size={17} /></button></div></section></div>
        {step === 'revisar' && <div className={styles.columns}><section><h2>Assista uma vez com atenção.</h2><p className={styles.help}>Seu próximo vídeo não precisa ser perfeito. Veja se a ideia está clara e se tudo o que você diz combina com o que aparece.</p><div className={styles.checklist}>{PRE_PUBLISH.map((item, i) => <label className={styles.taskCheck} key={item}><input type="checkbox" checked={data.checks.includes(i)} onChange={() => toggle('checks', i)} /><span>{item}</span></label>)}</div><p className={styles.fine}>{new Set(data.checks).size} de {PRE_PUBLISH.length} pontos conferidos.</p><div className={styles.teaching}><h3>Vai criar para uma marca?</h3><p>UGC é um vídeo que você produz para uma marca usar. Você pode mostrar um produto mesmo sem ter muitos seguidores. Antes de aceitar um trabalho, combine entregas, prazo, pagamento e onde o vídeo poderá ser usado.</p><Link href="/comunidade/aprender">Aprender com a comunidade <ArrowUpRight size={16} /></Link></div></section><section className={styles.output}><h2>Uma legenda para adaptar</h2><textarea aria-label="Modelo de legenda" value={buildCaption(d)} rows={7} readOnly /><button type="button" className={styles.secondary} onClick={() => copy(buildCaption(d))}><Clipboard size={16} />Copiar legenda</button><p className={styles.help}>Publique pelo aplicativo da sua rede. Depois, volte e anote os resultados para escolher a próxima melhoria.</p><button type="button" className={styles.primary} onClick={() => move('testes')}>Anotar meus resultados <ArrowRight size={17} /></button></section></div>}
        {step === 'testes' && <section><div className={styles.toolIntro}><h2>Teste o começo. Aprenda com o que aconteceu.</h2><p>Grave duas aberturas para uma ideia sua. Mantenha o restante parecido e anote os números depois do mesmo tempo. É uma comparação entre tentativas suas, sem previsão de alcance.</p></div><div className={styles.openingList}>{hooks.slice(0, 6).map((hook, i) => <div key={hook.angle}><div><strong>{hook.angle}</strong><p>{hook.text}</p></div><button type="button" className={styles.textButton} onClick={() => { update('selectedHook', i); move('roteiro') }}>Usar este começo <ArrowRight size={15} /></button></div>)}</div><div className={styles.columns}><form className={styles.formSection} onSubmit={addResult}><h2>Anotar uma versão</h2><div className={styles.fields}><label>Nome para reconhecer o vídeo<input name="title" required minLength={2} maxLength={120} placeholder="Ex.: macarrão — começo A" /></label><label>Como o vídeo começou?<textarea name="opening" required minLength={2} maxLength={400} rows={2} placeholder="A primeira frase ou a primeira cena" /></label><div className={styles.twoFields}><label>Em qual rede?<select name="platform"><option>Instagram</option><option>TikTok</option><option>YouTube</option></select></label><label>Quantas horas depois de publicar?<input name="hours" type="number" required min={1} max={720} defaultValue={24} /></label></div><label>Visualizações<input name="views" type="number" required min={0} max={1000000000} placeholder="Ex.: 500" /></label><label>Continuaram depois de 3 segundos (opcional)<input name="continued" type="number" min={0} max={1000000000} placeholder="Preencha só se a rede mostrar esse dado" /><small>Use dados do mesmo vídeo e período. Se não encontrar esse número, deixe vazio.</small></label></div>{metricError && <p className={styles.error} role="alert">{metricError}</p>}<button type="submit" className={styles.primary}>Guardar resultado <Check size={17} /></button><p className={styles.fine}>Você informa os números que vê na rede. Eles não são importados automaticamente.</p></form><section className={styles.output}><h2>Comparar duas versões</h2>{data.results.length >= 2 ? <><div className={styles.fields}><label>Versão A<select value={firstResult?.id ?? ''} onChange={e => setCompareA(e.target.value)}>{data.results.map(r => <option key={r.id} value={r.id}>{r.title} · {r.platform} · {r.hours}h</option>)}</select></label><label>Versão B<select value={secondResult?.id ?? ''} onChange={e => setCompareB(e.target.value)}>{data.results.map(r => <option key={r.id} value={r.id}>{r.title} · {r.platform} · {r.hours}h</option>)}</select></label></div><p className={styles.comparison} role="status">{firstResult && secondResult && (firstResult.id === secondResult.id ? 'Escolha dois registros diferentes.' : compareResults(firstResult, secondResult))}</p></> : <p className={styles.empty}>Registre dois vídeos. Aqui você verá o que mudou nas visualizações e, se informado, na proporção de pessoas que continuaram assistindo.</p>}<h3>Um teste por vez</h3><p>Uma abertura pode fazer mais sentido para um público do que para outro. Use o resultado como pista, grave uma nova tentativa e observe novamente.</p><a className={styles.textLink} href="https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfoms-best/" target="_blank" rel="noopener noreferrer">Como funcionam os Reels de teste <ArrowUpRight size={16} /></a></section></div>{data.results.length > 0 && <section className={styles.savedSection}><div className={styles.sectionRow}><h2>Meus resultados</h2><button type="button" className={styles.secondary} onClick={exportResults}><Download size={16} />Baixar planilha CSV</button></div>{data.results.map(result => <article key={result.id} className={styles.resultRow}><div><h3>{result.title}</h3><p>{result.platform} · depois de {result.hours}h · {result.opening}</p></div><div><strong>{result.views.toLocaleString('pt-BR')}</strong><span>visualizações</span></div><div><strong>{continuationRate(result) == null ? '—' : `${continuationRate(result)!.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`}</strong><span>continuaram após 3s</span></div><button type="button" className={styles.iconButton} aria-label={`Excluir resultado: ${result.title}`} onClick={() => { if (window.confirm('Excluir este resultado do navegador?')) setData(prev => ({ ...prev, results: prev.results.filter(r => r.id !== result.id) })) }}><X size={17} /></button></article>)}</section>}</section>}
        {step === 'marca' && <div className={styles.columns}><section className={styles.formSection}><h2>Uma boa conversa começa com uma ideia.</h2><p>Mostre o que você sabe fazer. Se ainda não trabalhou com marcas, grave um exemplo com algo que você já usa e apresente como uma demonstração sua.</p><div className={styles.fields}>{field('name', 'Seu nome', 'Como você se apresenta', 60)}{field('topic', 'Sobre o que você cria', 'Ex.: cuidados com o cabelo', 120)}{field('audience', 'Para quem', 'Ex.: quem está aprendendo a cuidar dos cachos', 160)}{field('brand', 'Qual é a marca?', 'Nome da marca', 80)}{field('subject', 'Que ideia você quer propor?', 'Ex.: minha rotina com o creme', 180)}{field('demonstration', 'O que você mostraria no vídeo?', 'Uma demonstração que você consegue gravar', 600, true)}{field('portfolio', 'Link dos seus exemplos (opcional)', 'Seu perfil ou portfólio público', 500)}</div></section><section className={styles.output}><h2>Sua mensagem para adaptar</h2><textarea aria-label="Mensagem para a marca" readOnly rows={15} value={brandMessage(d)} /><div className={styles.actions}><button type="button" className={styles.primary} onClick={() => copy(brandMessage(d))}><Clipboard size={16} />Copiar mensagem</button><button type="button" className={styles.secondary} onClick={() => downloadFile('minha-apresentacao-1m.txt', brandMessage(d))}><Download size={16} />Baixar texto</button></div><p className={styles.fine}>A mensagem não é enviada pelo site. Revise e envie pelo canal de contato que a marca disponibiliza.</p><div className={styles.teaching}><h3>Seus exemplos em um só endereço</h3><p>Garanta seu link na bio grátis, com apresentação, redes e exemplos. Assim a marca consegue conhecer seu trabalho.</p><Link href="/criar">Garantir meu link na bio <ArrowUpRight size={16} /></Link></div></section></div>}
        </fieldset>
        {data.scripts.length > 0 && (step === 'roteiro' || step === 'plano') && <section className={styles.savedSection}><h2>Roteiros que você guardou</h2>{data.scripts.map(script => <div key={script.id} className={styles.savedRow}><button type="button" className={styles.textButton} onClick={() => { setData(prev => ({ ...prev, draft: { ...prev.draft, script: script.text, subject: script.title } })); move('roteiro') }}><FileText size={16} />{script.title}<ArrowRight size={15} /></button><button type="button" className={styles.iconButton} aria-label={`Excluir roteiro: ${script.title}`} onClick={() => { if (window.confirm('Excluir este roteiro da lista? O texto aberto no editor será mantido.')) setData(prev => ({ ...prev, scripts: prev.scripts.filter(s => s.id !== script.id) })) }}><X size={17} /></button></div>)}</section>}
        <section className={styles.resources}><h2>Quando precisar de uma ajuda a mais</h2><div>{RESOURCES.map(resource => <a href={resource.href} target="_blank" rel="noopener noreferrer" key={resource.title}><h3>{resource.title}<ArrowUpRight size={17} aria-hidden="true" /></h3><p>{resource.description}</p><span>{resource.label}</span></a>)}</div></section>
        <footer className={styles.footer}><p>Faça uma primeira versão. Depois, a gente melhora a próxima.</p><Link href="/comunidade">Conhecer a comunidade <ArrowUpRight size={16} /></Link></footer>
      </div>
    </div>
  </main>
}
