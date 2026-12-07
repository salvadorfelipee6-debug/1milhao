import '@/components/community/community.css'
import { requireCommunityAdmin } from '@/lib/community/access'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Gestão da comunidade', robots: { index: false, follow: false } }
export default async function AdminCommunityLayout({ children }: { children: React.ReactNode }) { await requireCommunityAdmin(); return children }
