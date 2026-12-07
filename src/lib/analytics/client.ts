'use client'

import { sourceFrom, type FunnelEvent, type FunnelSource } from './funnel'

const CONSENT = '1m-measurement-consent'
const SOURCE = '1m-measurement-source'
export function measurementAllowed() {
  try { return localStorage.getItem(CONSENT) === 'yes' } catch { return false }
}
export function setMeasurementAllowed(allowed: boolean) {
  try {
    localStorage.setItem(CONSENT, allowed ? 'yes' : 'no')
    if (!allowed) sessionStorage.removeItem(SOURCE)
    window.dispatchEvent(new Event('1m-consent-change'))
    return true
  } catch { return false }
}
export function measurementChoice(): 'yes' | 'no' | null {
  try { const value = localStorage.getItem(CONSENT); return value === 'yes' || value === 'no' ? value : null } catch { return null }
}
export function captureSource() {
  if (!measurementAllowed()) return
  try {
    const utm = new URLSearchParams(location.search).get('utm_source')
    if (utm) sessionStorage.setItem(SOURCE, sourceFrom(utm))
    else if (!sessionStorage.getItem(SOURCE)) {
      let referrer = ''
      try {
        const host = new URL(document.referrer).hostname.toLowerCase()
        if (host === 'instagram.com' || host.endsWith('.instagram.com')) referrer = 'instagram'
        else if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) referrer = 'tiktok'
        else if (host === 'google.com' || host.endsWith('.google.com') || host.endsWith('.google.com.br')) referrer = 'google'
        else if (host === 'facebook.com' || host.endsWith('.facebook.com')) referrer = 'facebook'
        else if (host === 'youtube.com' || host.endsWith('.youtube.com')) referrer = 'youtube'
        else if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) referrer = 'linkedin'
        else if (host && host !== location.hostname) referrer = 'other'
      } catch { /* Sem referência externa. */ }
      sessionStorage.setItem(SOURCE, sourceFrom(referrer))
    }
  } catch { /* Armazenamento indisponível: a navegação continua sem medição. */ }
}
export function trackFunnel(event: FunnelEvent) {
  if (!measurementAllowed()) return
  try {
    captureSource()
    const source = sourceFrom(sessionStorage.getItem(SOURCE)) as FunnelSource
    void fetch('/api/funil', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, source }), keepalive: true }).catch(() => {})
  } catch { /* A medição nunca deve interromper a jornada. */ }
}
