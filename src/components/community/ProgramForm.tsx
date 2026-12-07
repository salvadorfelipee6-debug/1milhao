'use client'
import { useActionState, useState } from 'react'
import { saveCommunityProgram, type ProgramState } from '@/app/administracao/comunidade/actions'
import { NICHES, PLATFORMS, todayBrazil } from '@/lib/community/validation'
import { SubmitButton } from './SubmitButton'

export type ProgramDraft = { id?: string, title: string, brandName: string, description: string, brief: string, compensation: string, paymentTerms: string, usageRights: string, samplePolicy: string, productUrl: string, affiliateUrl: string, deadline: string, niches: string[], platforms: string[] }
const blank: ProgramDraft = { title:'', brandName:'', description:'', brief:'', compensation:'', paymentTerms:'', usageRights:'', samplePolicy:'', productUrl:'', affiliateUrl:'', deadline:'', niches:[], platforms:[] }
export function ProgramForm({ initial }: { initial?: ProgramDraft }) {
  const [values, setValues] = useState(initial ?? blank)
  const [state, action] = useActionState<ProgramState, FormData>(saveCommunityProgram, {})
  const field = (name: keyof ProgramDraft, label: string, hint: string, min: number, max: number, rows = 0, type = 'text') => <label className={`network-field ${rows ? 'network-full' : ''}`}>{label}{rows ? <textarea name={name} value={String(values[name] ?? '')} onChange={e => setValues(v => ({ ...v,[name]:e.target.value }))} rows={rows} required minLength={min} maxLength={max} /> : <input type={type} name={name} value={String(values[name] ?? '')} onChange={e => setValues(v => ({ ...v,[name]:e.target.value }))} required={min > 0} minLength={min || undefined} maxLength={max} min={type === 'date' ? todayBrazil() : undefined} />}<small>{hint}</small></label>
  const options = (name: 'niches'|'platforms', title: string, choices: Record<string,string>) => <fieldset className="network-checks"><legend>{title}<span>Escolha ao menos uma opção{ name === 'niches' ? ', até cinco' : ''}.</span></legend><div>{Object.entries(choices).map(([value,label]) => <label key={value}><input type="checkbox" name={name} value={value} checked={values[name].includes(value)} onChange={e => setValues(v => ({ ...v,[name]:e.target.checked ? [...v[name],value] : v[name].filter(x => x !== value) }))} /><span>{label}</span></label>)}</div></fieldset>
  return <form action={action} className="network-program-form">
    {initial?.id && <input type="hidden" name="programId" value={initial.id} />}{state.error && <p role="alert" className="network-notice error">{state.error}</p>}
    <div className="network-fields">
      {field('title','Título da oportunidade','Nome que o creator verá no convite.',5,120)}{field('brandName','Marca','Nome da empresa responsável pelo programa.',2,150)}
      {field('description','Apresentação','Explique o produto, o público e o objetivo.',30,3000,3)}
      {field('brief','Briefing e entregas','Formatos, quantidade, argumentos, restrições, canal de entrega e critérios de aprovação.',30,5000,6)}
      {field('compensation','Comissão e remuneração','Informe percentual ou valor, base de cálculo, atribuição, cancelamentos e eventual cachê. Se não houver cachê, diga claramente.',10,1500,3)}
      {field('paymentTerms','Regras de pagamento','Responsável, sistema de vendas, prazo, valor mínimo, documentos e como conferir resultados.',10,1500,3)}
      {field('samplePolicy','Produto e amostras','Informe elegibilidade, quem paga frete, prazo e se há devolução. Se não houver amostra, diga claramente.',10,1500,3)}
      {field('usageRights','Direitos de uso e identificação','Prazo, canais, edição, mídia paga, exclusividade e como identificar a publicidade.',10,1500,3)}
      {field('productUrl','Link do produto (opcional)','Link HTTPS para conhecer o produto.',0,1000,0,'url')}{field('affiliateUrl','Cadastro na afiliação (opcional)','Link geral do programa. Cada participante pode receber seu próprio link após aceitar.',0,1000,0,'url')}
      {field('deadline','Prazo de resposta e entrega','Este prazo encerra novos aceites e envios. Planeje a revisão antes dele.',10,10,0,'date')}
      {options('niches','Nichos',NICHES)}{options('platforms','Redes',PLATFORMS)}
    </div><p className="network-muted">Salva como rascunho. Revise antes de abrir: as condições ficam preservadas depois da abertura.</p><SubmitButton>Salvar rascunho</SubmitButton>
  </form>
}
