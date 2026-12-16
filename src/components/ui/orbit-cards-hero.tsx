'use client'

/*
 * Cena de órbita: uma foto central com um anel 3D de painéis curvos girando em volta.
 *
 * Adaptada do componente "orbit-cards-hero" (21st.dev), trazido pelo dono em 15/12/2026.
 * A geometria do anel é a mesma: cada painel é fatiado em tiras finas sobre um cilindro,
 * por isso ele parece curvo. Fontes, imagens, cores e textos vêm da 1M (DESIGN.md); não há
 * fonte embutida nem imagem externa. O conteúdo de cada painel vem das props.
 *
 * O palco tem 1440 x 781 e é escalado para a largura do bloco. Até 999 px, só o miolo
 * (anel e foto) aparece, ampliado. Com "prefers-reduced-motion", o anel fica parado.
 */

import Image, { getImageProps } from 'next/image'
import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import styles from './orbit-cards-hero.module.css'

type PanelPlace = {
  /** Posição no anel, em graus. 0 fica de frente. */
  angle: number
  /** Largura do painel no anel, em graus. */
  arc: number
  /** Altura do centro do painel em relação ao centro do anel. */
  y: number
  height: number
}

export type OrbitTone = 'yellow' | 'cobalt' | 'lilac' | 'ink'

export type OrbitPanel = PanelPlace & (
  | { kind: 'card', tone: OrbitTone, icon: ReactNode, title: string, text: string, highlight?: boolean }
  | { kind: 'photo', src: string, position?: string }
  | { kind: 'glass' | 'deep' }
)

export type OrbitSideCard = { icon: ReactNode, title: ReactNode, text: ReactNode }

/** Chip pequeno ligado por um galho à linha de um cartão lateral (ex.: o painel do creator). */
export type OrbitBranch = { icon: ReactNode, title: ReactNode, text: ReactNode }

export interface OrbitSceneProps {
  /** cutout: retrato recortado sem fundo (PNG/WebP com transparência); o anel passa por trás e pela frente da cabeça. Sem ele, a foto entra no arco. */
  center: { src: string, alt?: string, position?: string, cutout?: boolean }
  panels: OrbitPanel[]
  leftCard?: OrbitSideCard
  rightCard?: OrbitSideCard
  /** Galho que sai da linha do cartão da esquerda/direita até um chip. Só aparece com o cartão correspondente. */
  leftBranch?: OrbitBranch
  rightBranch?: OrbitBranch
  badge?: { href: string, label: string, ring: string }
  cornerLeft?: ReactNode
  cornerRight?: ReactNode
  /** Segundos para uma volta completa do anel. */
  ringSeconds?: number
  className?: string
}

const R = 339
const MAX_STEP = 3.4
const RAD = Math.PI / 180

const TONES: Record<OrbitTone, string> = {
  yellow: styles.toneYellow!, cobalt: styles.toneCobalt!, lilac: styles.toneLilac!, ink: styles.toneInk!,
}

function isBack(angle: number) {
  return Math.cos(angle * RAD) < 0.02
}

function photoUrl(src: string) {
  // ~384 px de largura: os painéis de foto aparecem com no máximo ~200 px.
  return getImageProps({ src, alt: '', width: 192, height: 240, quality: 75 }).props.src
}

function PanelFace({ panel, width }: { panel: OrbitPanel, width: number }) {
  const size: CSSProperties = { width, height: panel.height }
  if (panel.kind === 'card') {
    const half = panel.height / 2
    return <div className={`${styles.face} ${styles.glass} ${panel.highlight ? styles.highlight : ''}`} style={size}>
      <div className={styles.faceContent}>
        <i className={TONES[panel.tone]}>{panel.icon}</i>
        <b style={{ top: half - 21 }}>{panel.title}</b>
        <small style={{ top: half + 4 }}>{panel.text}</small>
      </div>
    </div>
  }
  if (panel.kind === 'photo') {
    return <div className={`${styles.face} ${styles.photo}`} style={{ ...size, backgroundImage: `url(${photoUrl(panel.src)})`, backgroundPosition: panel.position ?? '50% 40%' }} />
  }
  return <div className={`${styles.face} ${panel.kind === 'deep' ? styles.deep : styles.glass}`} style={size} />
}

function RingPanel({ panel }: { panel: OrbitPanel }) {
  const n = Math.ceil(panel.arc / MAX_STEP)
  const step = panel.arc / n
  const width = R * panel.arc * RAD
  const slice = width / n
  const chord = 2 * R * Math.sin(step * RAD / 2) + 1.2
  const depth = R * Math.cos(step * RAD / 2)
  return <div className={`${styles.panel} ${isBack(panel.angle) ? styles.back : ''}`} data-orbit-panel>
    {Array.from({ length: n }, (_, i) => {
      const a = panel.angle - panel.arc / 2 + step * (i + 0.5)
      return <div key={i} className={styles.strip} style={{
        width: chord, height: panel.height, left: -chord / 2, top: panel.y - panel.height / 2,
        transform: `rotateY(${a.toFixed(3)}deg) translateZ(${depth.toFixed(2)}px)`,
      }}>
        <div className={styles.stripInner} style={{ left: -(i * slice) - (chord - slice) / 2 }}><PanelFace panel={panel} width={width} /></div>
      </div>
    })}
  </div>
}

// Linhas no palco de 1440 x 781. Cada galho sai de um ponto da curva principal (t ≈ 0,35).
const LINE_LEFT = 'M219 246C219 340 262 459 420 473'
const LINE_RIGHT = 'M1216 348C1214 430 1176 507 1016 523'
const BRANCH_LEFT = 'M238 348C238 398 226 425 196 425'
const BRANCH_RIGHT = 'M1197 430C1198 466 1210 487 1238 487'

function BranchChip({ branch, side }: { branch: OrbitBranch, side: 'left' | 'right' }) {
  return <div className={`${styles.branch} ${side === 'left' ? styles.branchL : styles.branchR}`}>
    <span className={styles.branchIcon}>{branch.icon}</span>
    <span className={styles.branchCopy}><b>{branch.title}</b><small>{branch.text}</small></span>
  </div>
}

function SideCard({ card, side }: { card: OrbitSideCard, side: 'left' | 'right' }) {
  return <div className={`${styles.card} ${side === 'left' ? styles.cardL : styles.cardR}`}>
    <div className={styles.float}>
      <span className={styles.cardIcon}>{card.icon}</span>
      <p className={styles.cardTitle}>{card.title}</p>
      <p className={styles.cardText}>{card.text}</p>
    </div>
  </div>
}

export function OrbitScene({ center, panels, leftCard, rightCard, leftBranch, rightBranch, badge, cornerLeft, cornerRight, ringSeconds = 46, className }: OrbitSceneProps) {
  const root = useRef<HTMLDivElement>(null)
  const spinRef = useRef<HTMLDivElement>(null)

  // Escala o palco para a largura do bloco. A proporção (e o recorte do celular) vem do CSS.
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const narrow = matchMedia('(max-width: 999px)')
    const update = () => el.style.setProperty('--oh-s', String(el.clientWidth / (narrow.matches ? 860 : 1440)))
    const observer = new ResizeObserver(update)
    observer.observe(el)
    narrow.addEventListener('change', update)
    update()
    return () => { observer.disconnect(); narrow.removeEventListener('change', update) }
  }, [])

  // Gira o anel. Painéis que passam para trás da foto viram vidro liso, sem conteúdo.
  useEffect(() => {
    const el = root.current, spin = spinRef.current
    if (!el || !spin) return
    const faces = Array.from(spin.querySelectorAll<HTMLElement>('[data-orbit-panel]'))
    const backState = faces.map(face => face.classList.contains(styles.back!))
    const place = (turn: number) => {
      spin.style.transform = `rotateY(${turn.toFixed(2)}deg)`
      faces.forEach((face, i) => {
        const back = isBack((panels[i]?.angle ?? 0) + turn)
        if (back !== backState[i]) { backState[i] = back; face.classList.toggle(styles.back!, back) }
      })
    }
    const still = navigator.webdriver || /[?&]still/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches
    el.classList.toggle(styles.still!, still)
    place(0)
    if (still) return

    const speed = 360 / ringSeconds
    let turn = 0, frame = 0, last = 0
    const tick = (now: number) => {
      turn += Math.min(now - last, 100) / 1000 * speed
      last = now
      place(turn)
      frame = requestAnimationFrame(tick)
    }
    // Só anima enquanto o bloco está na tela.
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !frame) { last = performance.now(); frame = requestAnimationFrame(tick) }
      else if (!entry?.isIntersecting && frame) { cancelAnimationFrame(frame); frame = 0 }
    })
    watcher.observe(el)
    return () => { watcher.disconnect(); cancelAnimationFrame(frame) }
  }, [panels, ringSeconds])

  return <div ref={root} className={`${styles.root} ${center.cutout ? styles.withCutout : ''} ${className ?? ''}`}>
    <div className={styles.stage}>
      {(leftCard || rightCard) && <svg className={styles.lines} viewBox="0 0 1440 781" aria-hidden="true">
        {leftCard && <><path className={styles.lineBase} style={{ '--len': 240 } as CSSProperties} d={LINE_LEFT} /><path className={styles.pulse} d={LINE_LEFT} /></>}
        {rightCard && <><path className={styles.lineBase} style={{ '--len': 230 } as CSSProperties} d={LINE_RIGHT} /><path className={`${styles.pulse} ${styles.pulseLate}`} d={LINE_RIGHT} /></>}
        {leftCard && leftBranch && <><path className={`${styles.lineBase} ${styles.branchLine}`} style={{ '--len': 110 } as CSSProperties} d={BRANCH_LEFT} /><path className={`${styles.pulse} ${styles.branchPulse}`} d={BRANCH_LEFT} /><circle className={styles.knot} cx="238" cy="348" r="4" /></>}
        {rightCard && rightBranch && <><path className={`${styles.lineBase} ${styles.branchLine}`} style={{ '--len': 90 } as CSSProperties} d={BRANCH_RIGHT} /><path className={`${styles.pulse} ${styles.branchPulse} ${styles.branchPulseLate}`} d={BRANCH_RIGHT} /><circle className={styles.knot} cx="1197" cy="430" r="4" /></>}
      </svg>}

      <div className={styles.scene} aria-hidden="true">
        <div className={styles.world}>
          {center.cutout
            ? <div className={`${styles.center} ${styles.cutout}`}>
                <Image src={center.src} alt={center.alt ?? ''} fill priority sizes="(max-width: 999px) 80vw, 700px" style={{ objectFit: 'contain', objectPosition: center.position ?? '50% 100%' }} />
              </div>
            : <div className={styles.center}>
                <Image src={center.src} alt={center.alt ?? ''} fill priority sizes="(max-width: 999px) 45vw, 360px" style={{ objectFit: 'cover', objectPosition: center.position ?? '50% 30%' }} />
              </div>}
          <span className={styles.centerPixel} />
          <span className={styles.centerPixelSmall} />
          <div className={styles.ringWrap}>
            <div className={styles.orb}>
              <div className={styles.path} style={{ width: 2 * (R + 3), height: 2 * (R + 3), left: -(R + 3), top: -(R + 3) }} />
              <div className={styles.spin} ref={spinRef}>
                {panels.map((panel, i) => <RingPanel key={i} panel={panel} />)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {leftCard && <SideCard card={leftCard} side="left" />}
      {rightCard && <SideCard card={rightCard} side="right" />}
      {leftCard && leftBranch && <BranchChip branch={leftBranch} side="left" />}
      {rightCard && rightBranch && <BranchChip branch={rightBranch} side="right" />}

      {badge && <a className={styles.badge} href={badge.href} aria-label={badge.label}>
        <svg className={styles.badgeRing} viewBox="0 0 112 112" aria-hidden="true">
          <defs><path id="oh-badge-circle" d="M56 56m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0" /></defs>
          <text><textPath href="#oh-badge-circle" textLength="250">{badge.ring}</textPath></text>
        </svg>
        <svg className={styles.badgeArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </a>}

      {cornerLeft && <div className={`${styles.corner} ${styles.cornerLeft}`}><span className={styles.cornerLine} aria-hidden="true" />{cornerLeft}</div>}
      {cornerRight && <div className={`${styles.corner} ${styles.cornerRight}`}>
        <svg className={styles.star} viewBox="-11 -12 22 24" aria-hidden="true"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" /></svg>
        <div className={styles.cornerRow}><span className={styles.cornerLine} aria-hidden="true" />{cornerRight}</div>
      </div>}
    </div>
  </div>
}

export default OrbitScene
