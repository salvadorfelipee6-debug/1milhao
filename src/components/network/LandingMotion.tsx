'use client'
import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const sheets = gsap.utils.toArray<HTMLElement>('[data-contact-sheet]', root.current)
      sheets.forEach(sheet => {
        // Original adaptation of the container-scroll / contact-sheet references.
        gsap.fromTo(sheet, { rotationX: 8, scale: .97, transformPerspective: 1100 }, { rotationX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: sheet, start: 'top 85%', end: 'bottom 38%', scrub: .6 } })
        gsap.to(sheet.querySelectorAll('[data-contact-photo]'), { rotation: 0, y: -8, ease: 'none', scrollTrigger: { trigger: sheet, start: 'top 60%', end: 'bottom 10%', scrub: .65 } })
      })
    })
    return () => media.revert()
  }, { scope: root })
  return <div ref={root}>{children}</div>
}
