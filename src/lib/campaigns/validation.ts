import { z } from 'zod'

const shortText = (min: number, max: number) => z.string().trim().min(min).max(max)
export const brandInput = z.object({
  companyName: shortText(2, 150),
  segment: shortText(2, 80),
  contactName: shortText(2, 150),
})

export const campaignInput = z.object({
  title: shortText(5, 120),
  description: shortText(30, 3000),
  deliverables: shortText(10, 1500),
  usageRights: shortText(10, 1500),
  compensationType: z.enum(['paid', 'product', 'negotiable']),
  compensation: shortText(3, 100),
  platforms: shortText(2, 200),
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
    const date = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  }),
})

export const applicationInput = z.object({
  campaignId: z.string().uuid(),
  blockId: z.string().uuid(),
  message: shortText(20, 2000),
})

export function todayInBrazil() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}
