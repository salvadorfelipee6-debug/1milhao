'use client'

import { useMemo, useState } from 'react'
import type { DicaArticle } from '@/lib/content/dicas'
import { DicaCard } from './DicaCard'

export function DicasFilter({ dicas }: { dicas: DicaArticle[] }) {
  const [category, setCategory] = useState('')

  const categories = useMemo(() => {
    const seen = new Map<string, string>() // categoria -> cor de destaque
    for (const d of dicas) if (!seen.has(d.category)) seen.set(d.category, d.accent)
    return Array.from(seen.entries())
  }, [dicas])

  const filtered = category ? dicas.filter(d => d.category === category) : dicas

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => setCategory('')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
            category === ''
              ? 'bg-cobalt text-white'
              : 'border border-line text-muted hover:border-line hover:text-ink'
          }`}
        >
          Todas ({dicas.length})
        </button>
        {categories.map(([cat]) => {
          const count = dicas.filter(d => d.category === cat).length
          const active = category === cat
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${active ? 'border-cobalt bg-cobalt text-white' : 'border-line text-muted hover:border-cobalt'}`}
            >
              {cat} ({count})
            </button>
          )
        })}
      </div>

      <div className="grid gap-x-10 sm:grid-cols-2">
        {filtered.map((dica, i) => (
          <DicaCard key={dica.slug} dica={dica} delay={(i % 4) * 80} />
        ))}
      </div>
    </>
  )
}
