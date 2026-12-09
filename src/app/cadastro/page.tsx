import { SignUp } from '@clerk/nextjs'
import Link from 'next/link'
import { safeReturnPath } from '@/lib/community/redirect'

export default async function CadastroPage({ searchParams }: { searchParams: Promise<{ redirect_url?: string }> }) {
  const destination = safeReturnPath((await searchParams).redirect_url, '/criar')
  return <main className="market-auth"><Link href="/">Voltar ao início</Link><h1>Crie sua conta</h1><p>Participe gratuitamente. Se você já comprou um espaço, use o e-mail informado na compra.</p><SignUp routing="hash" signInUrl={`/entrar?redirect_url=${encodeURIComponent(destination)}`} forceRedirectUrl={destination} /></main>
}
