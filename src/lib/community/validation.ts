import { z } from 'zod'

export const TERMS_VERSION = '2026-12-07'
export const NICHES = { beleza: 'Beleza', moda: 'Moda', fitness: 'Fitness e bem-estar', gastronomia: 'Gastronomia', tecnologia: 'Tecnologia', familia: 'Família', casa: 'Casa e decoração', viagens: 'Viagens', games: 'Games', educacao: 'Educação', financas: 'Finanças', humor: 'Humor', outros: 'Outros' } as const
export const PLATFORMS = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', kwai: 'Kwai' } as const
export const FORMATS = { ugc: 'Vídeos UGC', reels: 'Vídeos curtos', live: 'Lives de venda', review: 'Reviews e unboxing', stories: 'Stories', photo: 'Fotos de produto' } as const
export const STATES = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'] as const
export const MEMBER_STATUS = { pending: 'Em análise', approved: 'Aprovado', paused: 'Participação pausada', declined: 'Precisa de ajustes', withdrawn: 'Fora da comunidade' } as const
export const INVITE_STATUS = { invited: 'Aguardando resposta', accepted: 'Participação aceita', declined: 'Convite recusado' } as const
export const PROGRAM_STATUS = { draft: 'Rascunho', open: 'Aberta', closed: 'Encerrada' } as const
export const EXPERIENCE = { beginner: 'Estou começando', some: 'Já produzi para marcas', experienced: 'Trabalho com isso regularmente' } as const

const text = (min: number, max: number) => z.string().trim().min(min).max(max)
export const httpsUrl = z.string().trim().max(1000).refine(value => {
  if (!value) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && url.hostname.includes('.') && !/^(localhost|127\.|0\.|169\.254\.|10\.|192\.168\.|\[)/i.test(url.hostname)
  } catch { return false }
}, 'Use um link HTTPS completo.')
const socialUrl = (domains: string[]) => httpsUrl.refine(value => {
  if (!value) return true
  try { const h = new URL(value).hostname.toLowerCase(); return domains.some(d => h === d || h.endsWith(`.${d}`)) } catch { return false }
}, 'Confira o endereço da rede social.')
const selection = (options: Record<string, string>, max: number) => z.array(z.string().refine(value => Object.hasOwn(options, value))).min(1).max(max).transform(values => [...new Set(values)])
export const SAMPLE_STAGE = { not_required: 'Sem envio de amostra', preparing: 'Amostra em preparação', shipped: 'Amostra enviada', received: 'Recebimento confirmado pela equipe' } as const
export const membershipInput = z.object({
  displayName: text(2, 150), phone: z.string().trim().transform(v => v.replace(/\D/g, '')).refine(v => /^(55)?\d{10,11}$/.test(v)),
  city: text(2, 80), state: z.enum(STATES), bio: text(30, 1200),
  instagramUrl: socialUrl(['instagram.com']), tiktokUrl: socialUrl(['tiktok.com']), youtubeUrl: socialUrl(['youtube.com', 'youtu.be']), portfolioUrl: httpsUrl,
  niches: selection(NICHES, 5), formats: selection(FORMATS, 6), platforms: selection(PLATFORMS, 4),
  followers: z.coerce.number().int().min(0).max(1_000_000_000),
  experience: z.enum(['beginner', 'some', 'experienced']), availability: z.enum(['available', 'busy']), weeklyHours: z.coerce.number().int().min(1).max(80),
  contactConsent: z.boolean(), shareConsent: z.boolean(), adult: z.literal(true), terms: z.literal(true),
}).refine(v => !!(v.instagramUrl || v.tiktokUrl || v.youtubeUrl || v.portfolioUrl), 'Informe pelo menos uma rede ou portfólio.')

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(`${value}T12:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}
export function todayBrazil() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()) }
export const programInput = z.object({
  title: text(5, 120), brandName: text(2, 150), description: text(30, 3000), brief: text(30, 5000), compensation: text(10, 1500),
  paymentTerms: text(10, 1500), usageRights: text(10, 1500), samplePolicy: text(10, 1500), productUrl: httpsUrl, affiliateUrl: httpsUrl,
  niches: selection(NICHES, 5), platforms: selection(PLATFORMS, 4), deadline: z.string().refine(validDate),
})
export const listInput = z.object({ name: text(3, 120), brandName: text(2, 150), description: text(0, 1500) })
export const postInput = z.object({ title: text(3, 150), body: text(20, 5000), url: httpsUrl, pinned: z.boolean() })
export const submissionInput = z.object({ inviteId: z.string().uuid(), url: httpsUrl.refine(Boolean), notes: text(5, 2000) })
export const uuid = z.string().uuid()
export function parseMembershipForm(form: FormData) {
  return membershipInput.safeParse({ ...Object.fromEntries(form), niches: form.getAll('niches'), formats: form.getAll('formats'), platforms: form.getAll('platforms'), contactConsent: form.get('contactConsent') === 'on', shareConsent: form.get('shareConsent') === 'on', adult: form.get('adult') === 'on', terms: form.get('terms') === 'on' })
}
export function csvCell(value: unknown) {
  let s = String(value ?? '').replace(/[\r\n]+/g, ' ')
  if (/^[\s\uFEFF]*[=+\-@\t]/.test(s)) s = `'${s}`
  return `"${s.replaceAll('"', '""')}"`
}
export function labels(values: string[], options: Record<string, string>) { return values.map(v => options[v] ?? v).join(', ') }
export function isReadyForInvite(member: { status: string, availability: string }) { return member.status === 'approved' && member.availability === 'available' }
