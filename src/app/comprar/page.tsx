import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getGridStats } from '@/lib/db/blocks'
import { RegisterForm } from '@/components/forms/RegisterForm'

export const metadata: Metadata = { title: 'Garantir meu espaço', description: 'Seu lugar permanente no mapa. R$ 0,99 por pixel, a partir de 1 pixel. Uma compra só, sem mensalidade nem renovação.' }

export default async function ComprarPage() {
  const stats = await getGridStats()
  return <main className="purchase-page"><div className="purchase-wrap">
    <div className="purchase-heading"><h1>Seu lugar no mapa.<br /><span>Para sempre.</span></h1><p>Escolha o tamanho do seu espaço e apresente seu trabalho. R$ 0,99 por pixel, a partir de 1 pixel. Você paga uma vez, sem mensalidade nem renovação.</p><p className="app-availability">{stats.available.toLocaleString('pt-BR')} pixels disponíveis no mapa</p></div>
    <div className="purchase-layout"><div className="purchase-form"><Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-ink/5" aria-label="Carregando as opções de espaço" />}><RegisterForm stats={stats} /></Suspense></div>
      <aside className="purchase-note"><h2>Uma compra só.<br />Um espaço seu.</h2><p>Cada bloco no mapa leva a um perfil. Seu espaço continua lá depois da compra, sem precisar renovar.</p><dl><div><dt>Você escolhe o tamanho</dt><dd>Comece com 1 pixel ou escolha uma área maior. O preço acompanha a quantidade.</dd></div><div><dt>Seu bloco apresenta você</dt><dd>Adicione seu nome, foto e redes na próxima etapa.</dd></div><div><dt>O mapa mostra o espaço</dt><dd>O tamanho do bloco representa a área comprada, não o tamanho da sua audiência.</dd></div></dl></aside>
    </div>
  </div></main>
}
