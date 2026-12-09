import Link from 'next/link'

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className={`site-brand${compact ? ' site-brand-compact' : ''}`} aria-label="1 Milhão de Influencer — início"><span className="site-brand-mark">1M</span><span className="site-brand-name">milhão de<br />influencer.</span></Link>
}
