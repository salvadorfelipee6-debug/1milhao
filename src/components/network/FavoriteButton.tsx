'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Bookmark, Check } from 'lucide-react'
import styles from './network.module.css'

export function FavoriteButton({ blockId, initialSaved = false }: { blockId: string, initialSaved?: boolean }) {
  const [saved, setSaved] = useState(initialSaved)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [destination, setDestination] = useState('')
  async function save() {
    if (busy) return
    setBusy(true); setError(''); setDestination('')
    try {
      const response = await fetch('/api/favorites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ blockId, saved: !saved }) })
      if (!response.ok) {
        setError(response.status === 401 ? 'Entre para salvar creators.' : response.status === 409 ? 'Cadastre sua empresa para salvar creators.' : 'Não foi possível salvar. Tente novamente.')
        if (response.status === 401) setDestination('/entrar?redirect_url=%2Fmarcas')
        if (response.status === 409) setDestination('/marcas/painel?aba=empresa')
        return
      }
      setSaved(!saved)
    } catch { setError('Confira sua conexão e tente novamente.') } finally { setBusy(false) }
  }
  return <div className={styles.favorite}><button type="button" onClick={save} disabled={busy} aria-pressed={saved}>{saved ? <Check size={16} /> : <Bookmark size={16} />}{busy ? 'Salvando…' : saved ? 'Salvo' : 'Salvar creator'}</button>{error && <p role="status">{error} {destination && <Link href={destination}>Continuar</Link>}</p>}</div>
}
