type Environment = Record<string, string | undefined>
export type PaymentProvider = 'stripe' | 'mercadopago'

// This checks configuration, not account approval or settlement. The launch
// audit also makes read-only authenticated requests to the providers.
export function paymentConfigurationIssues(provider: PaymentProvider, env: Environment = process.env) {
  const issues: string[] = []
  const checks = provider === 'stripe'
    ? [
      ['STRIPE_SECRET_KEY', /^(sk|rk)_(test|live)_[a-zA-Z0-9]{20,}$/],
      ['STRIPE_WEBHOOK_SECRET', /^whsec_[a-zA-Z0-9]{20,}$/],
    ] as const
    : [
      ['MERCADOPAGO_ACCESS_TOKEN', /^(APP_USR-|TEST-)[a-zA-Z0-9-]{20,}$/],
      ['MERCADOPAGO_WEBHOOK_SECRET', /^\S{20,}$/],
    ] as const
  for (const [name, pattern] of checks) {
    const value = env[name]?.trim() ?? ''
    if (!pattern.test(value) || /placeholder|your[_-]|seu[_-]|example|xxx/i.test(value)) issues.push(name)
  }
  if (!/^re_[a-zA-Z0-9_]{16,}$/.test(env.RESEND_API_KEY?.trim() ?? '')) issues.push('RESEND_API_KEY')
  if (!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test((env.RESEND_FROM_EMAIL ?? '').match(/<([^>]+)>/)?.[1] ?? env.RESEND_FROM_EMAIL ?? '')) issues.push('RESEND_FROM_EMAIL')
  try {
    const url = new URL(env.NEXT_PUBLIC_APP_URL ?? '')
    if (url.username || url.password || url.search || url.hash || url.pathname !== '/' ||
      (url.protocol !== 'https:' && !(env.NODE_ENV !== 'production' && url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))) issues.push('NEXT_PUBLIC_APP_URL')
  } catch { issues.push('NEXT_PUBLIC_APP_URL') }
  return issues
}

// Drizzle may wrap the PostgreSQL error in `cause`.
export function reservationConflict(error: unknown): 'area' | 'handle' | null {
  let current = error
  for (let depth = 0; depth < 4 && current && typeof current === 'object'; depth++) {
    const entry = current as { code?: string; constraint?: string; cause?: unknown }
    if (entry.code === '23P01' && entry.constraint === 'blocks_map_area_exclusion') return 'area'
    if (entry.code === '23505' && entry.constraint === 'blocks_instagram_unique') return 'handle'
    current = entry.cause
  }
  return null
}
