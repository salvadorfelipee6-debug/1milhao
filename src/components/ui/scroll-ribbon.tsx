'use client'

/*
 * Fita de rolagem: uma faixa grossa que se desenha conforme a página desce, com um pixel amarelo na ponta.
 *
 * Inspirada no efeito de rolagem da venturaweb.com.br (a fita que acompanha a leitura), pedido do dono
 * em 16/12/2026. O desenho e o código são da 1M: SVG simples, sem WebGL e sem biblioteca.
 *
 * Quem usa passa `route`: os pontos por onde a fita passa, medidos no DOM a cada mudança de tamanho.
 * A ponta segue a rolagem (fica em `tip` da altura da tela). Blocos com z-index acima da fita a cobrem,
 * então ela "mergulha" por baixo deles e reaparece depois. Abaixo de `minWidth` e com movimento reduzido
 * a fita não anima: some no celular e aparece inteira, parada, com movimento reduzido.
 */

import { useEffect, useRef } from 'react'

export type RibbonPoint = { x: number, y: number }
/** Retângulo de um elemento relativo ao contêiner da fita, ou null se não existir. */
export type RibbonRect = (selector: string) => DOMRect | null

export interface ScrollRibbonProps {
  route: (size: { width: number, height: number }, rect: RibbonRect) => RibbonPoint[] | null
  className?: string
  /** Largura mínima da tela para a fita aparecer. */
  minWidth?: number
  /** Posição da ponta, em fração da altura da tela. */
  tip?: number
}

// Curva suave passando por todos os pontos (Catmull-Rom convertida em Bézier cúbica).
function smoothPath(points: RibbonPoint[]) {
  const p = points
  let d = `M${p[0]!.x.toFixed(1)} ${p[0]!.y.toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i]!, b = p[i]!, c = p[i + 1]!, e = p[i + 2] ?? c
    const c1x = b.x + (c.x - a.x) / 6, c1y = b.y + (c.y - a.y) / 6
    const c2x = c.x - (e.x - b.x) / 6, c2y = c.y - (e.y - b.y) / 6
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`
  }
  return d
}

export function ScrollRibbon({ route, className, minWidth = 1000, tip = 0.62 }: ScrollRibbonProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const headRef = useRef<SVGGElement>(null)
  const routeRef = useRef(route)
  routeRef.current = route

  useEffect(() => {
    const svg = svgRef.current, path = pathRef.current, head = headRef.current
    const box = svg?.parentElement
    if (!svg || !path || !head || !box) return
    const wide = matchMedia(`(min-width: ${minWidth}px)`)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')

    let total = 0, lens: number[] = [], ys: number[] = [], frame = 0, active = false

    const rect: RibbonRect = selector => {
      const el = box.querySelector(selector)
      if (!el) return null
      const r = el.getBoundingClientRect(), b = box.getBoundingClientRect()
      return new DOMRect(r.left - b.left, r.top - b.top, r.width, r.height)
    }

    const draw = () => {
      frame = 0
      if (!active) return
      let length = total
      if (!reduced.matches) {
        // Comprimento em que a fita chega na altura da ponta (busca binária nas amostras).
        const target = innerHeight * tip - box.getBoundingClientRect().top
        if (target <= ys[0]!) length = 0
        else if (target >= ys[ys.length - 1]!) length = total
        else {
          let lo = 0, hi = ys.length - 1
          while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ys[mid]! < target) lo = mid; else hi = mid }
          const span = ys[hi]! - ys[lo]!
          length = lens[lo]! + (span > 0 ? (target - ys[lo]!) / span : 0) * (lens[hi]! - lens[lo]!)
        }
      }
      path.style.strokeDashoffset = String(total - length)
      const show = length > 2 && length < total - 2
      head.style.opacity = show ? '1' : '0'
      if (show) {
        const at = path.getPointAtLength(length), back = path.getPointAtLength(Math.max(0, length - 2))
        const angle = Math.atan2(at.y - back.y, at.x - back.x) * 180 / Math.PI
        head.setAttribute('transform', `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) rotate(${angle.toFixed(1)})`)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }

    const measure = () => {
      const width = box.clientWidth, height = box.offsetHeight
      const points = wide.matches ? routeRef.current({ width, height }, rect) : null
      active = !!points && points.length > 1
      svg.style.display = active ? '' : 'none'
      if (!active || !points) return
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      svg.style.height = `${height}px`
      path.setAttribute('d', smoothPath(points))
      total = path.getTotalLength()
      path.style.strokeDasharray = `${total} ${total}`
      // Amostras de comprimento x altura; a altura acumulada só cresce, para a busca funcionar.
      const steps = Math.min(1600, Math.max(40, Math.ceil(total / 10)))
      lens = []; ys = []
      let maxY = -Infinity
      for (let i = 0; i <= steps; i++) {
        const l = total * i / steps
        maxY = Math.max(maxY, path.getPointAtLength(l).y)
        lens.push(l); ys.push(maxY)
      }
      schedule()
    }

    const observer = new ResizeObserver(() => measure())
    observer.observe(box)
    wide.addEventListener('change', measure)
    reduced.addEventListener('change', measure)
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    document.fonts?.ready.then(measure).catch(() => {})
    measure()
    return () => {
      observer.disconnect()
      wide.removeEventListener('change', measure)
      reduced.removeEventListener('change', measure)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [minWidth, tip])

  return <svg ref={svgRef} className={className} aria-hidden="true" focusable="false" style={{ display: 'none' }}>
    <path ref={pathRef} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    <g ref={headRef} style={{ opacity: 0 }}>
      <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#ffe24b" stroke="#161b26" strokeWidth="2" />
      <rect x="6" y="-19" width="9" height="9" rx="1.5" fill="#161b26" />
    </g>
  </svg>
}

export default ScrollRibbon
