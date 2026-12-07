import { z } from 'zod'

export const funnelEvents = ['landing_view', 'builder_view', 'builder_start', 'account_start', 'profile_published', 'checkout_view', 'checkout_start', 'brand_view', 'briefing_sent'] as const
export const funnelSources = ['instagram', 'tiktok', 'google', 'facebook', 'youtube', 'linkedin', 'direct', 'other'] as const
export const funnelEventInput = z.object({ event: z.enum(funnelEvents), source: z.enum(funnelSources) }).strict()
export type FunnelEvent = typeof funnelEvents[number]
export type FunnelSource = typeof funnelSources[number]

export function sourceFrom(value: string | null): FunnelSource {
  const source = (value || '').trim().toLowerCase()
  if (!source) return 'direct'
  if (source === 'instagram' || source === 'ig') return 'instagram'
  if (source === 'tiktok' || source === 'tik_tok') return 'tiktok'
  if (source === 'google') return 'google'
  if (source === 'facebook' || source === 'fb') return 'facebook'
  if (source === 'youtube') return 'youtube'
  if (source === 'linkedin') return 'linkedin'
  return 'other'
}
