'use client'
import { useEffect, useRef, useState } from 'react'
import { createCampaign } from '@/app/campanhas/actions'
import { campaignGoals } from '@/lib/network'
import { Submit } from './Submit'
import styles from './network.module.css'

const blank = { title: '', description: '', deliverables: '', usageRights: '', compensationType: 'paid', compensation: '', platforms: '', deadline: '' }
type Draft = typeof blank

export function CampaignComposer({ brandId, today, initialGoal }: { brandId: string, today: string, initialGoal?: string }) {
  const key = `1m-brand-brief-v1:${brandId}`
  const [goal, setGoal] = useState(campaignGoals.findIndex(item => item.id === initialGoal) < 0 ? 0 : campaignGoals.findIndex(item => item.id === initialGoal))
  const [draft, setDraft] = useState<Draft>(blank)
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState('')
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    try { const stored = JSON.parse(localStorage.getItem(key) || 'null'); if (stored?.draft) { const clean = { ...blank }; for (const name of Object.keys(blank) as (keyof Draft)[]) if (typeof stored.draft[name] === 'string') clean[name] = stored.draft[name].slice(0, 3000); setDraft(clean); if ((clean.title || clean.description || clean.deliverables) && Number.isInteger(stored.goal) && stored.goal >= 0 && stored.goal < campaignGoals.length) setGoal(stored.goal) } } catch { /* A missing draft does not block the form. */ }
    setReady(true)
  }, [key, initialGoal])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(key, JSON.stringify({ draft, goal })); setStatus('Rascunho salvo neste navegador. Ainda não foi publicado.') } catch { setStatus('Não foi possível guardar o rascunho. Mantenha esta página aberta.') }
  }, [draft, goal, key, ready])
  const props = (name: keyof Draft) => ({ name, value: draft[name], onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setDraft(current => ({ ...current, [name]: event.target.value })) })
  const chosen = campaignGoals[goal] || campaignGoals[0]!
  function useModel() {
    setDraft(current => ({ ...current, title: current.title || chosen.titleExample, description: current.description || chosen.descriptionExample, deliverables: current.deliverables || chosen.deliveryExample, usageRights: current.usageRights || chosen.rightsExample, platforms: current.platforms || 'Instagram, TikTok' }))
    setStatus('Modelo aplicado nos campos vazios. Personalize as condições antes de publicar.')
    form.current?.querySelector<HTMLInputElement>('[name=title]')?.focus()
  }
  function clearDraft() { setDraft(blank); setStatus('Rascunho limpo.'); form.current?.querySelector<HTMLInputElement>('[name=title]')?.focus() }
  return <section className={`${styles.panel} ${styles.composer}`} id="nova-campanha"><div className={styles.composerIntro}><div><h2>O que vamos criar?</h2><p>Escolha o objetivo e transforme a ideia em um combinado claro.</p></div><button type="button" onClick={clearDraft}>Limpar rascunho</button></div>
    <div className={styles.goals} role="group" aria-label="Objetivo da campanha">{campaignGoals.map((item, index) => <button type="button" key={item.id} aria-pressed={goal === index} onClick={() => setGoal(index)}>{item.title}</button>)}</div><p className={styles.goalDescription}>{chosen.description}</p><button type="button" className="btn-secondary" onClick={useModel}>Usar modelo de briefing</button>
    <form action={createCampaign} ref={form} className={styles.form}>
      <label>Nome do projeto<input {...props('title')} minLength={5} maxLength={120} required placeholder={chosen.titleExample} /></label>
      <label>O que a marca quer comunicar?<textarea {...props('description')} minLength={30} maxLength={3000} rows={5} required placeholder="Apresente o produto, o público e o perfil de creator que procura." /></label>
      <div className={styles.twoFields}><label>O que precisa ser entregue?<textarea {...props('deliverables')} minLength={10} maxLength={1500} rows={5} required placeholder={chosen.deliveryExample} /></label><label>Onde e por quanto tempo será usado?<textarea {...props('usageRights')} minLength={10} maxLength={1500} rows={5} required placeholder={chosen.rightsExample} /></label></div>
      <div className={styles.twoFields}><label>Tipo de contrapartida<select {...props('compensationType')}><option value="paid">Remuneração</option><option value="product">Permuta / produto</option><option value="negotiable">A combinar, incluindo comissão</option></select></label><label>Valor e condições<input {...props('compensation')} required minLength={3} maxLength={100} placeholder={goal === 2 ? 'Comissão, base de cálculo e prazo de repasse' : 'Ex.: R$ 500 por vídeo; informe também o pagamento'} /></label></div>
      <div className={styles.twoFields}><label>Em quais canais?<input {...props('platforms')} required minLength={2} maxLength={200} placeholder="Ex.: TikTok e Instagram" /></label><label>Receber candidaturas até<input {...props('deadline')} type="date" required min={today} /></label></div>
      <p className={styles.briefHelp}><strong>Antes de publicar:</strong> revise quantidade, prazo, uso da imagem e contrapartida. Para afiliados, registre também rastreio, comissão, devoluções e datas de repasse. A contratação e o pagamento são combinados diretamente entre as partes; a 1M organiza a conversa e as entregas.</p>
      <Submit pending="Publicando…">Publicar campanha</Submit>
    </form><p role="status" className={styles.draftStatus}>{status}</p>
  </section>
}
