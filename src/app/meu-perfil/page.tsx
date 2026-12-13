import Link from 'next/link'
import { and, eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { Workspace, WorkspaceHeading, EmptyState } from '@/components/network/Workspace'
import { CreatorEditor } from '@/components/network/CreatorEditor'
import { TrackOnce } from '@/components/analytics/Measurement'
import styles from '@/components/network/network.module.css'

export const dynamic = 'force-dynamic'
export default async function CreatorDashboard({ searchParams }: { searchParams: Promise<{ erro?: string, salvo?: string, publicado?: string }> }) {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fmeu-perfil')
  const params = await searchParams
  const [profile] = await db.select().from(schema.blocks).where(and(eq(schema.blocks.userId, identity.userId), eq(schema.blocks.pixelCount, 0))).limit(1)
  const errors: Record<string, string> = { nome: 'Esse endereço já está em uso. Escolha outro para sua página.', email: 'Verifique o e-mail da sua conta para continuar.', jaexiste: 'Sua página já existe. Edite os dados abaixo para preservar seu endereço.', indisponivel: 'Este perfil está indisponível para edição.', limite: 'Muitas tentativas. Aguarde um minuto e tente novamente.' }
  return <Workspace role="creator" active="profile">{params.publicado === '1' && <TrackOnce event="profile_published" />}<WorkspaceHeading title="Uma página com seu jeito." description="Suas redes abrem a conversa. Seus exemplos mostram o que você pode criar." action={profile && profile.status === 'active' ? <Link className="btn-primary" href={`/influencer/${profile.instagramHandle}`}>Ver página publicada<ArrowUpRight size={17} /></Link> : undefined} />
    {params.erro && <p role="alert" className={`${styles.notice} ${styles.error}`}>{errors[params.erro] || 'Confira os nomes e os links HTTPS. Cada trabalho precisa de título e endereço; cada formato precisa de descrição e preço ou condição.'}</p>}
    {params.salvo && <p role="status" className={`${styles.notice} ${styles.success}`}>Sua página foi salva. Compartilhe o endereço para mostrar seu trabalho.</p>}
    {!identity.emails.length ? <EmptyState title="Falta confirmar seu e-mail.">Verifique o endereço da sua conta antes de publicar sua página.</EmptyState> : profile && profile.status !== 'active' ? <EmptyState title="Este perfil está indisponível.">A edição fica disponível para perfis ativos.</EmptyState> : <CreatorEditor profile={profile} />}
    <section className={styles.panel}><h2>Também tem espaço no mapa?</h2><p>O cadastro do mapa é separado. Edite o perfil e os links do seu bloco no painel de pixels.</p><div className={styles.inlineLinks}><Link href="/meu-painel">Gerenciar meu bloco<ArrowUpRight size={16} /></Link>{profile && <Link href={`/influencer/${profile.instagramHandle}/midia-kit`}>Abrir meu mídia kit<ArrowUpRight size={16} /></Link>}</div></section>
  </Workspace>
}
