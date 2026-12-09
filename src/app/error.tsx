'use client'

import Link from 'next/link'
import { RotateCcw } from 'lucide-react'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return <main className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-display text-4xl text-ink md:text-5xl">Não conseguimos abrir esta página.</h1><p role="alert" className="mt-5 max-w-xl text-sm leading-relaxed text-muted">Tente carregar novamente. Se o problema continuar, volte ao início e retome seu caminho.</p><div className="mt-8 flex flex-wrap gap-3"><button type="button" className="btn-primary" onClick={reset}><RotateCcw size={17} aria-hidden="true" />Tentar novamente</button><Link href="/" className="btn-secondary">Voltar ao início</Link></div></main>
}
