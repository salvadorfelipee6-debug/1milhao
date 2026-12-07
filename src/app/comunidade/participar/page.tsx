import Link from 'next/link'
import { CommunityShell, Notice, Status } from '@/components/community/CommunityUI'
import { MembershipForm, type MemberDraft } from '@/components/community/MembershipForm'
import { SubmitButton } from '@/components/community/SubmitButton'
import { requireCommunityIdentity, getOwnMembership } from '@/lib/community/access'
import { MEMBER_STATUS } from '@/lib/community/validation'
import { leaveCommunity, deleteMembership } from '../actions'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Sua inscrição na comunidade', robots: { index: false, follow: false } }
export default async function JoinCommunity({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const identity = await requireCommunityIdentity()
  const member = await getOwnMembership(identity.userId)
  const params = await searchParams
  const initial: MemberDraft = { displayName: member?.displayName ?? '', phone: member?.phone ?? '', city: member?.city ?? '', state: member?.state ?? '', bio: member?.bio ?? '', instagramUrl: member?.instagramUrl ?? '', tiktokUrl: member?.tiktokUrl ?? '', youtubeUrl: member?.youtubeUrl ?? '', portfolioUrl: member?.portfolioUrl ?? '', followers: String(member?.followers ?? 0), experience: member?.experience ?? 'beginner', availability: member?.availability ?? 'available', weeklyHours: String(member?.weeklyHours ?? 3), niches: member?.niches ?? [], formats: member?.formats ?? [], platforms: member?.platforms ?? [], contactConsent: member?.contactConsent ?? false, shareConsent: member?.shareConsent ?? false }
  return <CommunityShell active="/comunidade/participar" title={member ? 'Sua inscrição, sempre atualizada.' : 'Vamos começar pelo seu talento.'} description="Apresente seu trabalho para a equipe. A comunidade é gratuita e os convites ficam no seu painel.">
    <Notice error={params.erro} />{member && <div className="network-inline-note"><Status tone={member.status === 'approved' ? 'green' : 'neutral'}>{MEMBER_STATUS[member.status as keyof typeof MEMBER_STATUS]}</Status><p>{member.feedback || 'Mantenha sua disponibilidade e suas informações em dia.'}</p></div>}
    <MembershipForm initial={initial} />
    {member && <section className="network-settings"><h2>Sua participação é uma escolha.</h2><p>Sair retira suas autorizações e impede novos convites. Excluir apaga a inscrição, o histórico da comunidade e suas dúvidas. Sua conta e seu perfil público são independentes.</p><details><summary>Sair da comunidade</summary><form action={leaveCommunity}><label className="network-field">Digite SAIR para confirmar<input name="confirm" required pattern="SAIR" /></label><SubmitButton className="network-button secondary">Confirmar saída</SubmitButton></form></details><details><summary>Excluir minha inscrição e dados da comunidade</summary><form action={deleteMembership}><label className="network-field">Digite EXCLUIR para confirmar<input name="confirm" required pattern="EXCLUIR" /></label><SubmitButton className="network-button danger">Excluir minha inscrição</SubmitButton></form></details></section>}
    <p className="network-muted network-bottom-note">Quer organizar também sua página pública? <Link href="/meu-perfil">Editar meu perfil</Link>.</p>
  </CommunityShell>
}
