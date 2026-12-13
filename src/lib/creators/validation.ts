import { z } from 'zod'

const optionalHttpsUrl = z.string().trim().max(500).refine(value => {
  if (!value) return true
  try { return new URL(value).protocol === 'https:' } catch { return false }
}, 'Informe um link HTTPS válido.')

export const creatorInput = z.object({
  handle: z.string().trim().toLowerCase().regex(/^[a-z0-9._]{2,30}$/),
  displayName: z.string().trim().min(2).max(150),
  niche: z.enum(['fitness','moda','tecnologia','gastronomia','beleza','viagens','games','financas','familia','humor','educacao','outros']),
  primaryPlatform: z.enum(['instagram', 'other']),
  isUgcCreator: z.enum(['yes', 'no']),
  bio: z.string().trim().max(500),
  city: z.string().trim().max(80),
  followers: z.string().trim().max(30),
  avatarUrl: optionalHttpsUrl,
  tiktokUrl: optionalHttpsUrl,
  youtubeUrl: optionalHttpsUrl,
  websiteUrl: optionalHttpsUrl,
  portfolioUrl: optionalHttpsUrl,
})

export const creatorLinkInput = z.object({
  label: z.string().trim().min(1).max(60),
  url: z.string().trim().max(500).url().refine(value => {
    try { return new URL(value).protocol === 'https:' } catch { return false }
  }),
})

export const creatorPortfolioInput = z.object({
  label: z.string().trim().min(2).max(100),
  url: optionalHttpsUrl.refine(value => { try { const url = new URL(value); return !!value && !url.username && !url.password } catch { return false } }),
})

export const creatorRateInput = z.object({
  deliverable: z.string().trim().min(2).max(120),
  price: z.string().trim().min(2).max(100),
})

export function creatorCollections(form: FormData) {
  const works = Array.from({ length: 6 }, (_, index) => ({ label: String(form.get(`portfolioLabel${index}`) ?? '').trim(), url: String(form.get(`portfolioUrl${index}`) ?? '').trim() })).filter(item => item.label || item.url)
  const rates = Array.from({ length: 6 }, (_, index) => ({ deliverable: String(form.get(`rateDeliverable${index}`) ?? '').trim(), price: String(form.get(`ratePrice${index}`) ?? '').trim() })).filter(item => item.deliverable || item.price)
  return z.object({ works: z.array(creatorPortfolioInput).max(6), rates: z.array(creatorRateInput).max(6) }).safeParse({ works, rates })
}
