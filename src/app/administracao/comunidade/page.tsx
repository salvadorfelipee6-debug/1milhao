import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { CommunitySelect } from '@/components/community/CommunitySelect'
import { desc, eq, sql, and } from 'drizzle-orm'
import { db } from '@/lib/db'
import { requireCommunityAdmin } from '@/lib/community/access'
import { getMemberPage, getCommunityLists, type MemberFilters } from '@/lib/community/data'
import { communityMembers, communityPrograms } from '@/lib/community/schema'
import { MEMBER_STATUS, NICHES, PLATFORMS, STATES, todayBrazil } from '@/lib/community/validation'
import { CommunityShell, Empty, Notice } from '@/components/community/CommunityUI'
import { MemberSelection } from '@/components/community/MemberSelection'
import { SubmitButton } from '@/components/community/SubmitButton'
import { createCommunityList } from './actions'

export default async function AdminCommunity({ searchParams }: { searchParams: Promise<MemberFilters & { ok?: string, erro?: string }> }) {
  await requireCommunityAdmin()
  const params = Object.fromEntries(Object.entries(await searchParams).filter(([,value]) => typeof value === 'string')) as MemberFilters & { ok?:string, erro?:string }
  const [{ members,total,page },lists,programs,[stats]] = await Promise.all([
    getMemberPage(params), getCommunityLists(),
    db.select({ id: communityPrograms.id, title: communityPrograms.title }).from(communityPrograms).where(and(eq(communityPrograms.status,'open'),sql`${communityPrograms.deadline} >= ${todayBrazil()}`)).orderBy(desc(communityPrograms.createdAt)).limit(200),
    db.select({ total: sql<number>`count(*)::int`, pending: sql<number>`count(*) FILTER (WHERE status = 'pending')::int`, ready: sql<number>`count(*) FILTER (WHERE status = 'approved' AND availability = 'available')::int` }).from(communityMembers),
  ])
  const query = new URLSearchParams(Object.entries(params).filter(([k,v]) => !['ok','erro','page'].includes(k) && !!v) as [string,string][])
  const selectedList = lists.find(l => l.id === params.list)
  return <CommunityShell admin active="/administracao/comunidade" title="A parceria começa pelas pessoas." description="Selecione creators, organize listas por marca e convide quem está pronto para uma oportunidade."><Notice ok={params.ok} error={params.erro} />
    <div className="network-operation-summary"><span><strong>{stats?.total ?? 0}</strong> inscrições</span><span><strong>{stats?.pending ?? 0}</strong> em análise</span><span><strong>{stats?.ready ?? 0}</strong> aprovados e disponíveis</span><Link href="/comunidade/participar">Abrir página de inscrição <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    <div className="network-roster-grid"><aside className="network-list-sidebar"><h2>Suas listas</h2><Link href="/administracao/comunidade" className={!params.list ? 'selected' : ''}>Toda a comunidade</Link>{lists.map(l => <Link href={`/administracao/comunidade?list=${l.id}`} key={l.id} className={l.id === params.list ? 'selected' : ''}><span>{l.name}<small>{l.brandName}</small></span><span>{l.total}</span></Link>)}<details className="network-create-list"><summary>Criar uma lista</summary><form action={createCommunityList} className="network-form"><label className="network-field">Nome da lista<input name="name" minLength={3} maxLength={120} required placeholder="Creators para lançamento" /></label><label className="network-field">Marca ou projeto<input name="brandName" minLength={2} maxLength={150} required /></label><label className="network-field">Objetivo<textarea name="description" rows={3} maxLength={1500} /></label><SubmitButton>Criar lista</SubmitButton></form></details></aside>
    <section className="network-roster"><div className="network-section-heading"><div><h2>{selectedList?.name ?? 'Base de creators'}</h2><p>{selectedList ? `${selectedList.brandName} · ${selectedList.description || 'Seleção interna da equipe.'}` : 'Dados profissionais informados pelos creators. Revise antes de aprovar.'}</p></div></div>
    <form className="network-filters" method="get">{params.list && <input type="hidden" name="list" value={params.list} />}<label className="network-field">Buscar<input name="q" maxLength={100} defaultValue={params.q} placeholder="Nome, cidade, e-mail ou etiqueta" /></label><label className="network-field">Situação<CommunitySelect name="status" defaultValue={params.status ?? ''}><option value="">Todas</option>{Object.entries(MEMBER_STATUS).map(([k,l]) => <option value={k} key={k}>{l}</option>)}</CommunitySelect></label><label className="network-field">Nicho<CommunitySelect name="niche" defaultValue={params.niche ?? ''}><option value="">Todos</option>{Object.entries(NICHES).map(([k,l]) => <option value={k} key={k}>{l}</option>)}</CommunitySelect></label><label className="network-field">Rede<CommunitySelect name="platform" defaultValue={params.platform ?? ''}><option value="">Todas</option>{Object.entries(PLATFORMS).map(([k,l]) => <option value={k} key={k}>{l}</option>)}</CommunitySelect></label><label className="network-field">UF<CommunitySelect name="state" defaultValue={params.state ?? ''}><option value="">Todas</option>{STATES.map(s => <option key={s}>{s}</option>)}</CommunitySelect></label><label className="network-field">Agenda<CommunitySelect name="availability" defaultValue={params.availability ?? ''}><option value="">Todas</option><option value="available">Disponível</option><option value="busy">Cheia</option></CommunitySelect></label><button className="network-button small" type="submit">Aplicar filtros</button><Link className="network-text-link" href={params.list ? `?list=${params.list}` : '/administracao/comunidade'}>Limpar filtros</Link></form>
    <div className="network-export-bar"><span>{total} resultado{total === 1 ? '' : 's'}</span><a href={`/api/comunidade/exportar?${query}&mode=brand`}>Baixar seleção para marca</a><a href={`/api/comunidade/exportar?${query}&mode=internal`}>Baixar base interna</a></div><p className="network-muted network-table-caption">A seleção para marca contém somente aprovados disponíveis que autorizaram a apresentação do perfil, sem e-mail, telefone ou notas. Cada arquivo tem limite de 5.000 linhas.</p>
    {!members.length ? <Empty title="Uma boa base começa pelo primeiro perfil.">Compartilhe a página da comunidade para receber inscrições. Se você aplicou filtros, tente ampliar a busca.</Empty> : <MemberSelection members={members} lists={lists} programs={programs} />}
    {total > 30 && <nav className="network-pagination" aria-label="Paginação da base">{page > 1 && <Link href={`?${query}&page=${page-1}`}><ArrowLeft size={16} aria-hidden="true" /> Anterior</Link>}<span>Página {page} de {Math.ceil(total/30)}</span>{page*30 < total && <Link href={`?${query}&page=${page+1}`}>Próxima <ArrowRight size={16} aria-hidden="true" /></Link>}</nav>}
    </section></div>
  </CommunityShell>
}
