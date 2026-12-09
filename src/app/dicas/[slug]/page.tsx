import { Clock3 } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DICAS, getDicaBySlug } from '@/lib/content/dicas'
import { DicaSpine } from '@/components/dicas/DicaSpine'
import { Reveal } from '@/components/ui/Reveal'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return DICAS.map(d => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const dica = getDicaBySlug(slug)
  if (!dica) return { title: 'Dica não encontrada' }
  return {
    title:       `${dica.title} — Dicas de Crescimento`,
    description: dica.excerpt,
  }
}

export default async function DicaPage({ params }: Props) {
  const { slug } = await params
  const dica = getDicaBySlug(slug)
  if (!dica) notFound()

  const others = DICAS.filter(d => d.slug !== dica.slug).slice(0, 2)

  return (
    <main className="relative min-h-screen overflow-hidden bg-paper px-4 pb-20 pt-10 lg:pt-12">


      <div className="relative mx-auto max-w-2xl">
        <Link href="/dicas" className="mb-8 inline-block text-xs text-muted transition-colors hover:text-ink">
          Todas as dicas
        </Link>

        <Reveal>
<h1 className="font-display text-4xl leading-[1.05] tracking-normal text-ink md:text-5xl">
            {dica.title}
          </h1><p className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted"><span>{dica.category}</span><span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden="true" />{dica.readTime} de leitura</span></p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            {dica.excerpt}
          </p>
        </Reveal>

        {/* Resumo rápido pra quem só quer escanear */}
        <Reveal delay={80}>
          <div className="mt-8 rounded-2xl border border-line bg-white p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-normal text-muted">
              Resumo rápido
            </p>
            <ul className="space-y-2">
              {dica.summary.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full" style={{ background: '#2544d8' }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-10">
          <DicaSpine blocks={dica.blocks} accent={dica.accent} />
        </div>

        {/* Fecho com CTA do produto, coerente com o assunto do artigo */}
        <Reveal delay={100}>
          <div
            className="mt-10 rounded-2xl border p-6 text-center"
            style={{ borderColor: '#d5dbea', background: '#edf0ff' }}
          >
            <p className="text-sm font-bold text-ink">{dica.closing.text}</p>
            <Link href={dica.closing.ctaHref} className="btn-primary mt-4 inline-block px-7 py-3 text-sm">
              {dica.closing.ctaLabel}
            </Link>
          </div>
        </Reveal>

        {others.length > 0 && (
          <div className="mt-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-normal text-muted">
              Continue lendo
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {others.map(o => (
                <Link
                  key={o.slug}
                  href={`/dicas/${o.slug}`}
                  className="group rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-line"
                >

                  <p className="mt-2 text-sm font-bold text-ink">{o.title}</p>
                  <p className="mt-1 text-xs text-muted transition-colors group-hover:text-cobalt">Ler →</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
