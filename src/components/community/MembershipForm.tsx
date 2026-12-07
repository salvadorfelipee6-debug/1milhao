'use client'
import { useActionState, useState } from 'react'
import Link from 'next/link'
import { saveMembership, type MembershipState } from '@/app/comunidade/actions'
import { NICHES, PLATFORMS, FORMATS, STATES, EXPERIENCE } from '@/lib/community/validation'
import { SubmitButton } from './SubmitButton'

export type MemberDraft = { displayName: string, phone: string, city: string, state: string, bio: string, instagramUrl: string, tiktokUrl: string, youtubeUrl: string, portfolioUrl: string, followers: string, experience: string, availability: string, weeklyHours: string, niches: string[], formats: string[], platforms: string[], contactConsent: boolean, shareConsent: boolean }
export function MembershipForm({ initial }: { initial: MemberDraft }) {
  const [values, setValues] = useState(initial)
  const [state, action] = useActionState<MembershipState, FormData>(saveMembership, {})
  const field = (name: keyof MemberDraft, label: string, type = 'text', maxLength = 150, required = true) => <label className="network-field" key={name}>{label}<input name={name} type={type} required={required} maxLength={maxLength} value={String(values[name])} onChange={e => setValues(v => ({ ...v, [name]: e.target.value }))} aria-invalid={!!state.fields?.[name]} aria-describedby={state.fields?.[name] ? `${name}-error` : undefined} min={type === 'number' ? 0 : undefined} />{state.fields?.[name] && <span className="network-field-error" id={`${name}-error`}>Confira este campo.</span>}</label>
  const options = (name: 'niches'|'platforms'|'formats', legend: string, choices: Record<string,string>, max: number) => <fieldset className="network-checks"><legend>{legend}<span>Selecione de 1 a {max} opções.</span></legend><div>{Object.entries(choices).map(([value,label]) => <label key={value}><input type="checkbox" name={name} value={value} checked={values[name].includes(value)} onChange={e => setValues(v => ({ ...v, [name]: e.target.checked ? [...v[name], value] : v[name].filter(x => x !== value) }))} /><span>{label}</span></label>)}</div>{state.fields?.[name] && <p className="network-field-error">Escolha entre 1 e {max} opções.</p>}</fieldset>
  return <form action={action} className="network-enrollment">
    {state.error && <div role="alert" className="network-notice error">{state.error}</div>}
    <section className="network-form-section"><div><h2>Vamos conhecer você.</h2><p>Essas informações ajudam nossa equipe a encontrar oportunidades compatíveis com seu perfil.</p></div><div className="network-fields">
      {field('displayName','Seu nome')}{field('phone','WhatsApp com DDD','tel',20)}{field('city','Cidade','text',80)}
      <label className="network-field">Estado<select name="state" value={values.state} required onChange={e => setValues(v => ({ ...v, state: e.target.value }))}><option value="">Selecione</option>{STATES.map(uf => <option key={uf}>{uf}</option>)}</select></label>
      <label className="network-field network-full">Sobre você<textarea name="bio" minLength={30} maxLength={1200} required rows={4} value={values.bio} onChange={e => setValues(v => ({ ...v, bio: e.target.value }))} placeholder="Conte o que gosta de criar, sua experiência e seu jeito de apresentar um produto." /><span>De 30 a 1.200 caracteres.</span></label>
    </div></section>
    <section className="network-form-section"><div><h2>Mostre seu jeito de criar.</h2><p>Informe pelo menos uma rede ou um portfólio. Não existe número mínimo de seguidores. Os números são informados por você.</p></div><div className="network-fields">
      {field('instagramUrl','Instagram (link completo)','url',1000,false)}{field('tiktokUrl','TikTok (link completo)','url',1000,false)}{field('youtubeUrl','YouTube (link completo)','url',1000,false)}{field('portfolioUrl','Portfólio ou exemplos de conteúdo','url',1000,false)}
      {field('followers','Seguidores na sua principal rede','number',10)}
      <label className="network-field">Experiência<select name="experience" value={values.experience} onChange={e => setValues(v => ({ ...v, experience: e.target.value }))}>{Object.entries(EXPERIENCE).map(([k,l]) => <option value={k} key={k}>{l}</option>)}</select></label>
    </div></section>
    <section className="network-form-section"><div><h2>Onde você quer atuar?</h2><p>Escolha os temas, canais e formatos que consegue produzir. Você pode atualizar depois.</p></div><div className="network-options-stack">{options('niches','Seus nichos',NICHES,5)}{options('platforms','Redes em que pretende atuar',PLATFORMS,4)}{options('formats','Formatos que você produz',FORMATS,6)}</div></section>
    <section className="network-form-section"><div><h2>Uma rotina que cabe na sua vida.</h2><p>Uma agenda realista ajuda a equipe a convidar as pessoas certas no momento certo.</p></div><div className="network-fields">
      <label className="network-field">Disponibilidade<select name="availability" value={values.availability} onChange={e => setValues(v => ({ ...v, availability: e.target.value }))}><option value="available">Quero receber oportunidades</option><option value="busy">Minha agenda está cheia agora</option></select></label>
      <label className="network-field">Horas por semana<input type="number" name="weeklyHours" min={1} max={80} required value={values.weeklyHours} onChange={e => setValues(v => ({ ...v, weeklyHours: e.target.value }))} /></label>
    </div></section>
    <section className="network-consents"><h2>Você escolhe como participar.</h2>
      <label><input type="checkbox" name="contactConsent" checked={values.contactConsent} onChange={e => setValues(v => ({ ...v, contactConsent: e.target.checked }))} /><span>Autorizo a equipe 1M a me avisar sobre oportunidades por WhatsApp ou e-mail. Posso retirar esta autorização aqui. <small>Opcional. Os convites também ficam no painel.</small></span></label>
      <label><input type="checkbox" name="shareConsent" checked={values.shareConsent} onChange={e => setValues(v => ({ ...v, shareConsent: e.target.checked }))} /><span>Autorizo incluir meu nome, cidade, redes, portfólio e informações profissionais em seleções apresentadas a marcas. <small>Opcional. E-mail, telefone e observações internas não entram na lista para marcas.</small></span></label>
      <label><input type="checkbox" name="adult" required /><span>Tenho 18 anos ou mais.</span></label>
      <label><input type="checkbox" name="terms" required /><span>Li as <Link href="/comunidade/regras" target="_blank">regras da comunidade</Link> e a <Link href="/privacidade" target="_blank">política de privacidade</Link>. Entendo que participar não garante campanhas ou ganhos.</span></label>
      <SubmitButton>Salvar minha inscrição</SubmitButton><p className="network-muted">Participação gratuita. A equipe analisa seu perfil antes de enviar convites.</p>
    </section>
  </form>
}
