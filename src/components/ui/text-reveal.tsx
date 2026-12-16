'use client'

// Adaptado do Text Reveal da Magic UI (https://magicui.design/docs/components/text-reveal, licença MIT),
// trazido pelo dono em 16/12/2026. Cada palavra começa apagada e acende conforme o bloco sobe na tela.
// Diferenças do original: sem a área de 200vh com texto fixo (o bloco fica do tamanho do texto),
// linhas separadas por "\n" com classe própria, texto completo para leitores de tela e
// texto já aceso para quem pede menos movimento.
import { useRef, type ReactNode, type RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

export interface TextRevealProps {
  /** Texto a revelar; "\n" quebra a linha. */
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  id?: string
  className?: string
  /** Classe de cada linha, na ordem (ex.: a segunda linha em destaque). */
  lineClassNames?: (string | undefined)[]
  /** Trecho da rolagem em que as palavras acendem: começa com o topo do texto a 88% da tela e termina a 42%. */
  offset?: ScrollOffset
  /** Opacidade da palavra ainda apagada. */
  ghostOpacity?: number
}

export function TextReveal({ children, as = 'div', id, className, lineClassNames, offset = ['start 0.88', 'start 0.42'], ghostOpacity = 0.16 }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset })

  const lines = children.split('\n').map(line => line.split(' ').filter(Boolean))
  const total = lines.reduce((sum, words) => sum + words.length, 0)
  let index = 0
  const Tag = as as 'h2'

  return (
    <Tag ref={ref as RefObject<HTMLHeadingElement>} id={id} className={className}>
      <span className="sr-only">{children.replace(/\n/g, ' ')}</span>
      <span aria-hidden="true">
        {lines.map((words, line) => (
          <span key={line} className={lineClassNames?.[line]} style={{ display: 'block' }}>
            {words.map((word, i) => {
              const start = index / total
              index += 1
              return <span key={i}>
                <Word progress={scrollYProgress} range={[start, start + 1 / total]} ghostOpacity={ghostOpacity} still={!!reduce}>{word}</Word>
                {i < words.length - 1 ? ' ' : null}
              </span>
            })}
          </span>
        ))}
      </span>
    </Tag>
  )
}

function Word({ children, progress, range, ghostOpacity, still }: { children: ReactNode, progress: MotionValue<number>, range: [number, number], ghostOpacity: number, still: boolean }) {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ position: 'absolute', inset: 0, opacity: ghostOpacity }}>{children}</span>
      <motion.span style={{ opacity: still ? 1 : opacity, display: 'inline-block' }}>{children}</motion.span>
    </span>
  )
}

export default TextReveal
