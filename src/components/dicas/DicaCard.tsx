import Link from 'next/link'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import type { DicaArticle } from '@/lib/content/dicas'
import { Reveal } from '@/components/ui/Reveal'

export function DicaCard({ dica, delay = 0 }: { dica: DicaArticle; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/dicas/${dica.slug}`}
        className="group flex h-full flex-col border-t border-line py-6 transition-colors hover:border-cobalt"
      >
        <h3 className="mb-2 text-xl font-semibold leading-snug text-ink">{dica.title}</h3>
        <span className="mb-3 text-xs text-cobalt">{dica.category}</span>
        <p className="mb-4 flex-1 text-[13px] leading-relaxed text-muted">{dica.excerpt}</p>

        <div className="flex items-center justify-between border-t border-line pt-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden="true" />{dica.readTime} de leitura</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-cobalt">
            Ler <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>

      </Link>
    </Reveal>
  )
}
