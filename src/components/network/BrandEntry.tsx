'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { campaignGoals } from '@/lib/network'
import { LandingMotion } from './LandingMotion'
import styles from './network.module.css'

export function BrandEntry() {
  const [goal, setGoal] = useState(0)
  return <LandingMotion><section className={styles.landingHero}>
    <div className={styles.landingCopy}><h1>Seu próximo projeto.<br /><span>O creator certo para criar.</span></h1><p>Conheça o trabalho antes de começar a conversa. Encontre creators, combine as condições e acompanhe cada entrega no seu espaço de marca.</p>
      <div className={styles.goalTabs} role="group" aria-label="O que sua empresa precisa?">{campaignGoals.map((item, index) => <button type="button" aria-pressed={goal === index} key={item.id} onClick={() => setGoal(index)}>{item.short}</button>)}</div>
      <p className={styles.goalDescription} aria-live="polite">{(campaignGoals[goal] || campaignGoals[0]!).description}</p>
      <div className={styles.landingLinks}><Link href={`/marcas/painel?aba=nova&objetivo=${(campaignGoals[goal] || campaignGoals[0]!).id}`} className="btn-primary">Preparar meu projeto<ArrowUpRight size={18} /></Link><a href="#encontrar">Explorar creators<ArrowDown size={16} /></a></div><small>A base está começando. Você vê os perfis disponíveis e decide com quem conversar.</small>
    </div>
    <div><div className={styles.contactSheet} data-contact-sheet><figure data-contact-photo><Image src="/images/home/food.jpg" alt="Produção editorial de conteúdo de gastronomia com celular" width={700} height={950} priority sizes="(max-width: 800px) 42vw, 22vw" /><figcaption>Conteúdo com seu jeito.</figcaption></figure><figure data-contact-photo><Image src="/images/home/creator.jpg" alt="Cena editorial de gravação com celular e tripé" width={700} height={950} priority sizes="(max-width: 800px) 42vw, 22vw" /><figcaption>Uma ideia. Novas possibilidades.</figcaption></figure><div className={styles.sheetLabel}>Gente que cria.<span>Marcas que se conectam.</span></div></div><p className={styles.editorialNote}>Imagens editoriais. Não representam creators cadastrados.</p></div>
  </section></LandingMotion>
}
