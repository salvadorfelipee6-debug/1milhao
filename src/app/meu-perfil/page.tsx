import Link from 'next/link'
import { and, eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { NICHE_LABELS } from '@/types'
import { saveCreator } from './actions'
import { JourneyNext } from '@/components/journey/Journey'
import { TrackOnce } from '@/components/analytics/Measurement'

export const dynamic = 'force-dynamic'
export default async function CreatorDashboard({ searchParams }: { searchParams: Promise<{ erro?: string, salvo?: string, publicado?: string }> }) {
  const identity = await verifiedIdentity()
  if (!identity) redirect('/entrar?redirect_url=%2Fmeu-perfil')
  const params = await searchParams
  const [profile] = await db.select().from(schema.blocks).where(and(eq(schema.blocks.userId, identity.userId), eq(schema.blocks.pixelCount, 0))).limit(1)
  let portfolioUrl = ''
  try { portfolioUrl = profile?.ugcPortfolio ? JSON.parse(profile.ugcPortfolio)?.[0]?.url ?? '' : '' } catch { /* legado inválido */ }
  let customLinks: { label: string, url: string }[] = []
  try { const links = profile?.customLinks ? JSON.parse(profile.customLinks) : []; if (Array.isArray(links)) customLinks = links.slice(0, 6) } catch { /* legado inválido */ }
  return <main className="market-page">{params.publicado === '1' && <TrackOnce event="profile_published" />}<div className="market-wrap"><nav className="market-nav"><Link href="/">Voltar ao início</Link><div><Link href="/campanhas">Campanhas</Link><Link href="/conteudos">Planejar conteúdo</Link><Link href="/minhas-candidaturas">Minhas candidaturas</Link></div></nav>
    <div className="market-heading"><h1>Seu trabalho, do seu jeito.</h1><p>Crie sua página gratuita para reunir suas redes, mostrar seu portfólio e se candidatar a campanhas. O espaço no mapa é opcional.</p>{profile && <Link className="market-button secondary" href={`/influencer/${profile.instagramHandle}`}>Ver meu perfil público</Link>}</div>
    <JourneyNext />
    {params.erro && <p className="market-alert" role="alert">{params.erro === 'nome' ? 'Esse endereço de perfil já está em uso. Escolha outro.' : params.erro === 'email' ? 'Verifique seu e-mail na conta antes de criar um perfil.' : params.erro === 'jaexiste' ? 'Você já tem um perfil gratuito. Edite-o abaixo para preservar seus dados e links.' : params.erro === 'indisponivel' ? 'Este perfil está indisponível para edição.' : 'Confira os dados e os links HTTPS informados e tente novamente.'}</p>}{params.salvo && <p className="market-success" role="status">Seu perfil foi salvo.</p>}
    {!identity.emails.length ? <div className="market-empty">Verifique o e-mail da sua conta para continuar.</div> : profile && profile.status !== 'active' ? <div className="market-empty">Este perfil está indisponível. Entre em contato com o suporte.</div> : <section className="market-panel">
      <h2>{profile ? 'Editar meu perfil' : 'Criar perfil gratuito'}</h2>
      <p>O endereço escolhido identifica sua página. Se ele for seu @ do Instagram, marque a opção correspondente.</p>
      <form action={saveCreator} className="market-form market-form-grid">
        <label>Endereço da sua página<input name="handle" required minLength={2} maxLength={30} pattern="[a-zA-Z0-9._]+" defaultValue={profile?.instagramHandle} readOnly={!!profile} /><span className="market-muted">Use letras, números, ponto ou sublinhado. O endereço não pode ser alterado aqui.</span></label>
        <label>Seu nome<input name="displayName" minLength={2} maxLength={150} required defaultValue={profile?.displayName} /></label>
        <label>Nicho<select name="niche" defaultValue={profile?.niche ?? 'outros'}>{Object.entries(NICHE_LABELS).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
        <label>Instagram<select name="primaryPlatform" defaultValue={profile?.primaryPlatform ?? 'other'}><option value="other">Meu endereço não é meu @ do Instagram</option><option value="instagram">Meu endereço é meu @ do Instagram</option></select></label>
        <label>Cria conteúdo UGC?<select name="isUgcCreator" defaultValue={profile?.isUgcCreator ? 'yes' : 'no'}><option value="yes">Sim</option><option value="no">Não</option></select></label>
        <label>Cidade<input name="city" maxLength={80} defaultValue={profile?.city ?? ''} /></label>
        <label>Seguidores informados por você<input name="followers" maxLength={30} defaultValue={profile?.followers ?? ''} placeholder="Opcional" /></label>
        <label>Foto de perfil (URL)<input type="url" name="avatarUrl" maxLength={500} placeholder="https://" defaultValue={profile?.avatarUrl ?? ''} /></label>
        <label>TikTok (URL)<input type="url" name="tiktokUrl" maxLength={500} placeholder="https://www.tiktok.com/@seuperfil" defaultValue={profile?.tiktokUrl ?? ''} /></label>
        <label>YouTube (URL)<input type="url" name="youtubeUrl" maxLength={500} placeholder="https://youtube.com/@seucanal" defaultValue={profile?.youtubeUrl ?? ''} /></label>
        <label>Site ou outro link<input type="url" name="websiteUrl" maxLength={500} placeholder="https://" defaultValue={profile?.websiteUrl ?? ''} /></label>
        <label className="market-full">Portfólio UGC (URL)<input type="url" name="portfolioUrl" maxLength={500} placeholder="https://" defaultValue={portfolioUrl} /><span className="market-muted">Seu portfólio pode ser uma página com exemplos de vídeos, fotos ou projetos.</span></label>
        <div className="market-full"><h3 className="font-bold">Links da sua vitrine</h3><p className="market-muted">Adicione até seis links com nome e endereço HTTPS.</p></div>
        {Array.from({ length: 6 }, (_, index) => <div className="market-full market-link-row" key={index}><label>Nome do link {index + 1}<input name={`linkLabel${index}`} maxLength={60} defaultValue={customLinks[index]?.label ?? ''} /></label><label>Endereço HTTPS<input type="url" name={`linkUrl${index}`} maxLength={500} placeholder="https://" defaultValue={customLinks[index]?.url ?? ''} /></label></div>)}
        <label className="market-full">Sobre você<textarea name="bio" maxLength={500} rows={4} defaultValue={profile?.bio ?? ''} /></label>
        <button type="submit" className="market-button">Salvar perfil</button>
      </form>
    </section>}
    <p className="mt-6 text-sm"><Link href="/login">Já tem um espaço pago? Acesse o painel existente.</Link></p>
  </div></main>
}
