import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlockByHandle } from '@/lib/db/blocks'
import { NICHE_LABELS } from '@/types'
import { ProfileTracking } from './ProfileTracking'
import { PublicCreator } from '@/components/network/PublicCreator'

interface Props { params: Promise<{ handle: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const block = await getBlockByHandle((await params).handle)
  if (!block) return { title: 'Creator não encontrado' }
  return { title: `${block.displayName} — @${block.instagramHandle}`, description: block.bio || `${block.displayName} · ${NICHE_LABELS[block.niche]} · Portfólio e redes na 1M Influencer.`, openGraph: { type: 'profile', title: `${block.displayName} na 1M Influencer` } }
}
export const revalidate = 300
export default async function InfluencerProfilePage({ params }: Props) {
  const block = await getBlockByHandle((await params).handle)
  if (!block) notFound()
  const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://1milhao-sigma.vercel.app'}/influencer/${encodeURIComponent(block.instagramHandle)}`
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: block.displayName, alternateName: block.instagramHandle, description: block.bio, url: shareUrl, jobTitle: NICHE_LABELS[block.niche] }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} /><ProfileTracking blockId={block.id} /><PublicCreator block={block} shareUrl={shareUrl} /></>
}
