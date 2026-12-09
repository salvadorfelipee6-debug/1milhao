import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return <main className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-display text-4xl text-ink md:text-5xl">Não encontramos esta página.</h1><p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">O endereço pode ter mudado ou o conteúdo pode não estar disponível. Você pode voltar ao início ou explorar os criadores do mapa.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn-primary"><ArrowLeft size={17} aria-hidden="true" />Voltar ao início</Link><Link href="/descobrir" className="btn-secondary">Descobrir criadores <ArrowUpRight size={17} aria-hidden="true" /></Link></div></main>
}
