'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import styles from './audience.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((word, index) => <span className={styles.wordMask} aria-hidden="true" key={`${word}-${index}`}><span data-word>{word}&nbsp;</span></span>)}</>
}

export function AudienceMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('[data-title] [data-word]', { yPercent: 110, filter: 'blur(7px)' }, { yPercent: 0, filter: 'blur(0px)', stagger: .045, duration: .9, ease: 'expo.out' })
      gsap.utils.toArray<HTMLElement>('[data-reading]', root.current).forEach(line => {
        gsap.fromTo(line.querySelectorAll('[data-word]'), { opacity: .66 }, { opacity: 1, stagger: .15, ease: 'none', scrollTrigger: { trigger: line, start: 'top 85%', end: 'bottom 45%', scrub: .5 } })
      })
      gsap.utils.toArray<HTMLElement>('[data-tilt]', root.current).forEach(visual => {
        gsap.fromTo(visual, { rotationX: 5, y: 18, transformPerspective: 1200 }, { rotationX: 0, y: -12, ease: 'none', scrollTrigger: { trigger: visual, start: 'top 90%', end: 'bottom 15%', scrub: .6 } })
      })
    }, root.current || undefined)
    return () => media.revert()
  }, { scope: root })
  return <div ref={root} className={styles.page}>{children}</div>
}
