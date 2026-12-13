import { AuthWidget } from '@/components/network/AuthWidget'
import Link from 'next/link'
import { safeReturnPath } from '@/lib/community/redirect'

export default async function EntrarPage({ searchParams }: { searchParams: Promise<{ redirect_url?: string }> }) {
  const destination = safeReturnPath((await searchParams).redirect_url, '/painel')
  return <main className="market-auth"><Link href="/">Voltar ao início</Link><h1>Entre na sua conta</h1><p>Use uma conta com e-mail verificado para participar da comunidade e de campanhas.</p><AuthWidget mode="signin" destination={destination} /></main>
}
