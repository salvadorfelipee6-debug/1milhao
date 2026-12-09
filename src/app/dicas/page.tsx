import type { Metadata } from 'next'
import { DICAS } from '@/lib/content/dicas'
import { DicasFilter } from '@/components/dicas/DicasFilter'
import { Reveal } from '@/components/ui/Reveal'

export const metadata: Metadata = {
  title: 'Dicas de Crescimento — 1 Milhão de Influencer',
  description: 'Ferramentas gratuitas, como gravar vídeo de apresentação pra UGC, como gravar vídeos melhores e como crescer nas redes de verdade. Dicas práticas, sem enrolação.',
}

export default function DicasPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-paper px-4 pb-20 pt-4 lg:pt-4">


      <div className="relative mx-auto max-w-5xl">
        <Reveal className="page-intro mb-10 text-center">
          <h1 className="font-display text-5xl tracking-normal text-ink md:text-6xl">
            Aprenda a criar.<br /><span className="text-cobalt">Melhore a cada vídeo.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted">
            Ferramentas grátis, como gravar vídeo, como crescer de verdade. Feito pra quem está
            começando a ganhar seguidores e pra quem já é grande e quer continuar crescendo.
          </p>
        </Reveal>

        <DicasFilter dicas={DICAS} />
      </div>
    </main>
  )
}
