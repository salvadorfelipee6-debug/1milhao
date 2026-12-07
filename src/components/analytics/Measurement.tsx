'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { captureSource, measurementAllowed, measurementChoice, setMeasurementAllowed, trackFunnel } from '@/lib/analytics/client'
import type { FunnelEvent } from '@/lib/analytics/funnel'

export function Measurement() {
  const pathname = usePathname()
  const [choice, setChoice] = useState<'yes' | 'no' | null | 'loading'>('loading')
  useEffect(() => {
    const update = () => setChoice(measurementChoice())
    update()
    window.addEventListener('1m-consent-change', update)
    return () => window.removeEventListener('1m-consent-change', update)
  }, [])
  useEffect(() => {
    if (choice !== 'yes') return
    captureSource()
    const pageEvent: FunnelEvent | undefined = pathname === '/' || pathname === '/tiktok' ? 'landing_view' : pathname === '/criar' ? 'builder_view' : pathname === '/comprar' ? 'checkout_view' : pathname === '/marcas' ? 'brand_view' : undefined
    if (pageEvent) trackFunnel(pageEvent)
  }, [pathname, choice])
  if (choice !== null) return null
  return <aside aria-label="Preferências de medição" className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#172c20] p-5 text-white shadow-2xl sm:left-auto sm:w-[430px]"><h2 className="text-sm font-bold">Ajude a melhorar a plataforma</h2><p className="mt-2 text-xs leading-relaxed text-white/75">Com sua autorização, contamos etapas de navegação e o canal de origem, sem guardar seu nome ou os links que você preenche. Sua escolha não impede o uso da plataforma.</p><div className="mt-4 flex flex-wrap items-center gap-2"><button type="button" onClick={() => setMeasurementAllowed(true)} className="rounded-lg bg-[#c5efcf] px-4 py-2 text-xs font-bold text-[#173824]">Aceitar medição</button><button type="button" onClick={() => setMeasurementAllowed(false)} className="rounded-lg border border-white/25 px-4 py-2 text-xs font-bold">Recusar</button><Link className="px-1 text-xs underline" href="/privacidade">Mais detalhes</Link></div></aside>
}

export function MeasurementSettings() {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null)
  const [error, setError] = useState(false)
  useEffect(() => { setChoice(measurementChoice()) }, [])
  function choose(allowed: boolean) {
    if (!setMeasurementAllowed(allowed)) { setError(true); return }
    setError(false)
    setChoice(allowed ? 'yes' : 'no')
  }
  return <div><p className="mb-4">Medição opcional: <strong>{choice === 'yes' ? 'ativada' : choice === 'no' ? 'desativada' : 'nenhuma escolha registrada'}</strong>.</p><div className="flex flex-wrap gap-2"><button className="market-button" type="button" onClick={() => choose(true)}>Permitir medição</button><button className="market-button secondary" type="button" onClick={() => choose(false)}>Desativar medição</button></div>{error && <p role="alert" className="mt-3">Não foi possível salvar sua preferência neste navegador.</p>}</div>
}

export function TrackOnce({ event }: { event: FunnelEvent }) {
  useEffect(() => {
    if (!measurementAllowed()) return
    try {
      const key = `1m-event-${event}`
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
      trackFunnel(event)
    } catch { /* Sem armazenamento, não registrar o evento novamente. */ }
  }, [event])
  return null
}
