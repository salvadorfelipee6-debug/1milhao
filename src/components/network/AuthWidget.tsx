'use client'
import dynamic from 'next/dynamic'

function Loading() { return <p role="status" className="market-muted">Carregando acesso seguro…</p> }
const SignIn = dynamic(() => import('@clerk/nextjs').then(module => module.SignIn), { ssr: false, loading: Loading })
const SignUp = dynamic(() => import('@clerk/nextjs').then(module => module.SignUp), { ssr: false, loading: Loading })

export function AuthWidget({ mode, destination }: { mode: 'signin' | 'signup', destination: string }) {
  return mode === 'signin' ? <SignIn routing="hash" signUpUrl={`/cadastro?redirect_url=${encodeURIComponent(destination)}`} forceRedirectUrl={destination} /> : <SignUp routing="hash" signInUrl={`/entrar?redirect_url=${encodeURIComponent(destination)}`} forceRedirectUrl={destination} />
}
