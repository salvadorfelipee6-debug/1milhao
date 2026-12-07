import Link from 'next/link'
import { desc, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { requireCommunityAdmin } from '@/lib/community/access'
import { communityPrograms } from '@/lib/community/schema'
import { PROGRAM_STATUS } from '@/lib/community/validation'
import { CommunityShell, Notice, Status, DateLabel, Empty } from '@/components/community/CommunityUI'

export default async function CommunityPrograms({ searchParams }: { searchParams: Promise<{ ok?:string, erro?:string }> }) {
  await requireCommunityAdmin()
  const p = await searchParams
  const programs = await db.select({ program: communityPrograms, invites: sql<number>`(SELECT count(*)::int FROM community_invites i WHERE i.program_id = community_programs.id)`, accepted: sql<number>`(SELECT count(*)::int FROM community_invites i WHERE i.program_id = community_programs.id AND i.status = 'accepted')` }).from(communityPrograms).orderBy(desc(communityPrograms.createdAt)).limit(200)
  return <CommunityShell admin active="/administracao/comunidade/oportunidades" title="Parcerias prontas para acontecer." description="Defina o combinado com a marca, convide sua base e acompanhe cada entrega."><Notice ok={p.ok} error={p.erro} /><div className="network-section-heading"><p>{programs.length} oportunidades · até 200 mais recentes</p><Link className="network-button" href="/administracao/comunidade/oportunidades/nova">Criar oportunidade</Link></div>{!programs.length ? <Empty title="A próxima marca começa aqui.">Crie um briefing com remuneração, amostras, prazo e direitos antes de convidar seus creators.</Empty> : <div className="network-opportunities">{programs.map(({program,invites,accepted}) => <article className="network-opportunity" key={program.id}><div><Status tone={program.status === 'open' ? 'green' : 'neutral'}>{PROGRAM_STATUS[program.status as keyof typeof PROGRAM_STATUS]}</Status><h3><Link href={`/administracao/comunidade/oportunidades/${program.id}`}>{program.title}</Link></h3><p>{program.brandName} · {invites} convites · {accepted} aceites</p></div><div><DateLabel date={program.deadline} /><Link href={`/administracao/comunidade/oportunidades/${program.id}`}>Gerenciar oportunidade</Link></div></article>)}</div>}</CommunityShell>
}
