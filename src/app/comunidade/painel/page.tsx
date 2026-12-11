import Link from 'next/link'
import { JourneyNext } from '@/components/journey/Journey'
import { and, desc, eq, sql } from 'drizzle-orm'
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react'
import { db } from '@/lib/db'
import { requireMember } from '@/lib/community/access'
import { communityInvites, communityPrograms, communityLessonProgress } from '@/lib/community/schema'
import { MEMBER_STATUS, INVITE_STATUS, todayBrazil } from '@/lib/community/validation'
import { LESSONS } from '@/lib/community/content'
import { CommunityShell, Notice, Status, Empty, DateLabel } from '@/components/community/CommunityUI'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Minha comunidade', robots: { index: false, follow: false } }
export default async function CommunityDashboard({ searchParams }: { searchParams: Promise<{ ok?: string, erro?: string }> }) {
  const { member } = await requireMember()
  const params = await searchParams
  const [invites, progress] = await Promise.all([
    db.select({ id: communityInvites.id, status: communityInvites.status, programId: communityPrograms.id, title: communityPrograms.title, brandName: communityPrograms.brandName, deadline: communityPrograms.deadline, programStatus: communityPrograms.status, compensation: communityPrograms.compensation }).from(communityInvites).innerJoin(communityPrograms, eq(communityPrograms.id, communityInvites.programId)).where(eq(communityInvites.memberId, member.id)).orderBy(desc(communityInvites.invitedAt)).limit(100),
    db.select({ lessonId: communityLessonProgress.lessonId }).from(communityLessonProgress).where(eq(communityLessonProgress.memberId, member.id)),
  ])
  const done = new Set(progress.map(p => p.lessonId))
  const nextLesson = LESSONS.find(l => !done.has(l.id))
  const pending = invites.filter(i => i.status === 'invited' && i.programStatus === 'open' && i.deadline >= todayBrazil()).length
  return <CommunityShell active="/comunidade/painel" title={`Olá, ${member.displayName.split(' ')[0]}. Seu espaço está aqui.`} description="Prepare seu próximo conteúdo, acompanhe os convites e mantenha contato com a equipe.">
    <Notice ok={params.ok} error={params.erro} />
    <JourneyNext />
    <div className="network-member-summary"><div><Status tone={member.status === 'approved' ? 'green' : 'neutral'}>{MEMBER_STATUS[member.status as keyof typeof MEMBER_STATUS]}</Status><p>{member.status === 'pending' ? 'Sua inscrição está com a equipe. Enquanto isso, comece sua trilha de preparação.' : member.status === 'approved' ? 'Seu perfil pode receber convites compatíveis. Você escolhe quais aceitar.' : member.feedback || 'Atualize sua inscrição ou fale com a equipe para revisar sua participação.'}</p></div><Link href="/comunidade/participar">Revisar inscrição <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    <div className="network-dashboard-grid"><section className="network-learning-callout"><h2>{nextLesson ? nextLesson.title : 'Você percorreu a trilha inicial.'}</h2><p>{nextLesson ? nextLesson.summary : 'Volte aos materiais sempre que precisar preparar uma nova campanha.'}</p><div className="network-progress" role="progressbar" aria-label="Trilha concluída" aria-valuemin={0} aria-valuemax={LESSONS.length} aria-valuenow={done.size}><span style={{ width: `${done.size / LESSONS.length * 100}%` }} /></div><span className="network-muted">{done.size} de {LESSONS.length} etapas concluídas</span><Link className="network-button" href={nextLesson ? `/comunidade/aprender/${nextLesson.id}` : '/comunidade/aprender'}>{nextLesson ? 'Continuar minha preparação' : 'Revisitar a trilha'} <ArrowRight size={17} aria-hidden="true" /></Link></section><section className="network-next"><h2>Antes do próximo convite.</h2><ul><li><Check size={17} aria-hidden="true" />Confira se seu portfólio abre sem pedir acesso.</li><li><Check size={17} aria-hidden="true" />Mantenha sua disponibilidade atualizada.</li><li><Check size={17} aria-hidden="true" />Leia as condições antes de aceitar.</li></ul><Link href="/comunidade/mural">Ver avisos e tirar uma dúvida <ArrowUpRight size={16} aria-hidden="true" /></Link></section></div>
    <section className="network-section"><div className="network-section-heading"><div><h2>Seus convites</h2><p>{pending ? `${pending} convite${pending > 1 ? 's' : ''} aguardando sua resposta.` : 'Oportunidades enviadas pela equipe para você.'}</p></div><span className="network-muted">{invites.length} no histórico</span></div>
      {member.status !== 'approved' ? <Empty title="Sua preparação já pode começar.">Os detalhes das oportunidades ficam disponíveis após a aprovação da inscrição. Acompanhe a análise e os retornos da equipe por aqui.</Empty> : !invites.length ? <Empty title="O próximo encontro ainda está sendo preparado.">Quando uma marca e seu perfil combinarem, o convite aparecerá aqui. Enquanto isso, complete a trilha e atualize seus exemplos.</Empty> : <div className="network-opportunities">{invites.map(i => <Link className="network-opportunity" href={`/comunidade/oportunidades/${i.programId}`} key={i.id}><div><span>{i.brandName}</span><h3>{i.title}</h3><p>{i.compensation.slice(0, 150)}</p></div><div><Status tone={i.status === 'accepted' ? 'green' : 'neutral'}>{i.programStatus === 'closed' || i.deadline < todayBrazil() ? 'Encerrada' : INVITE_STATUS[i.status as keyof typeof INVITE_STATUS]}</Status><span>Até <DateLabel date={i.deadline} /></span><ArrowUpRight size={20} aria-hidden="true" /></div></Link>)}</div>}
    </section>
  </CommunityShell>
}
