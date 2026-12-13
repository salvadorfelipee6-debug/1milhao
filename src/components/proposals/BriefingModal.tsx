'use client'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { trackFunnel } from '@/lib/analytics/client'
import styles from '@/components/network/proposal.module.css'

export function BriefingModal({ blockId, instagramHandle, onClose }: { blockId: string, instagramHandle: string, onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [sent, setSent] = useState(false), [sending, setSending] = useState(false), [error, setError] = useState(''), [destination, setDestination] = useState('')
  useEffect(() => { const element = dialog.current; element?.showModal(); return () => { element?.close() } }, [])
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setDestination(''); setSending(true)
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/proposals', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ blockId, campaignType: form.get('campaignType'), budget: form.get('budget'), deadline: form.get('deadline'), message: form.get('message') }) })
      const result = await response.json()
      if (!response.ok) { setError(result.error || 'Não foi possível enviar. Tente novamente.'); if (response.status === 401) setDestination(`/entrar?redirect_url=${encodeURIComponent(`/influencer/${instagramHandle}`)}`); if (response.status === 409) setDestination('/marcas/painel?aba=empresa'); return }
      setSent(true); trackFunnel('briefing_sent')
    } catch { setError('Confira sua conexão e tente novamente.') } finally { setSending(false) }
  }
  return createPortal(<dialog ref={dialog} className={styles.dialog} onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose() } }} aria-labelledby="proposal-heading"><div className={styles.heading}><h2 id="proposal-heading">{sent ? 'A conversa pode começar.' : `Uma proposta para /${instagramHandle}`}</h2><button type="button" aria-label="Fechar proposta" onClick={onClose}><X size={21} /></button></div>{sent ? <div className={styles.sent}><Check size={32} /><p>Sua proposta foi salva e está disponível no painel do creator. Você acompanha a resposta no espaço da sua marca.</p><Link href="/propostas?visao=marca" className="btn-primary">Ver propostas enviadas<ArrowUpRight size={16} /></Link></div> : <><p className={styles.intro}>Envie pelo cadastro da sua empresa. Conte o que precisa e combine as condições antes de começar a produção.</p><form onSubmit={send} className={styles.form}><label>O que você quer criar?<select name="campaignType"><option>Vídeos para a marca usar</option><option>Divulgação no perfil</option><option>Parceria de vendas</option><option>Outro projeto</option></select></label><div className={styles.two}><label>Orçamento ou condição<input name="budget" maxLength={50} placeholder="Ex.: R$ 500 por vídeo" /></label><label>Prazo desejado<input name="deadline" maxLength={50} placeholder="Ex.: até 20 de janeiro" /></label></div><label>Conte sua ideia<textarea name="message" required minLength={10} maxLength={1000} rows={5} placeholder="Qual é o produto, o que precisa ser feito e onde será usado?" /></label>{error && <div className={styles.error} role="alert">{error}{destination && <Link href={destination}>Continuar<ArrowUpRight size={15} /></Link>}</div>}<button className="btn-primary" disabled={sending}>{sending ? 'Enviando proposta…' : 'Enviar proposta'}<ArrowUpRight size={17} /></button></form><p className={styles.note}>A resposta depende do creator. Contrato e pagamento são alinhados diretamente entre vocês.</p></>}</dialog>, document.body)
}
