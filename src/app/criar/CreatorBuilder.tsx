'use client'

import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Music2, UserRound } from 'lucide-react'
import { NICHE_LABELS } from '@/types'
import { saveCreator } from '@/app/meu-perfil/actions'
import { ImageUpload } from '@/components/forms/ImageUpload'
import { measurementAllowed, trackFunnel } from '@/lib/analytics/client'
import { Brand } from '@/components/ui/Brand'
import './creator-builder.css'

const DRAFT = '1m-creator-draft-v1'
const initial = { handle: '', displayName: '', niche: 'outros', primaryPlatform: 'other', isUgcCreator: 'yes', bio: '', city: '', followers: '', avatarUrl: '', tiktokUrl: '', instagramUrl: '', youtubeUrl: '', websiteUrl: '', portfolioUrl: '', linkLabel0: '', linkUrl0: '', linkLabel1: '', linkUrl1: '' }
type Draft = typeof initial

export function CreatorBuilder() {
  const [draft, setDraft] = useState<Draft>(initial)
  const [ready, setReady] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const started = useRef(false)
  const router = useRouter()
  const { isSignedIn, isLoaded } = useUser()

  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get('erro')
    if (error) setMessage(error === 'nome' ? 'Esse endereço já está em uso. Escolha outro para publicar.' : error === 'email' ? 'Verifique o e-mail da sua conta antes de publicar.' : error === 'limite' ? 'Muitas tentativas. Aguarde um pouco e tente novamente.' : 'Confira os dados e os links HTTPS antes de publicar.')
    try {
      const stored = localStorage.getItem(DRAFT)
      if (stored) {
        const value = JSON.parse(stored) as Record<string, unknown>
        const clean = { ...initial }
        for (const key of Object.keys(clean) as (keyof Draft)[]) if (typeof value[key] === 'string') clean[key] = value[key] as string
        setDraft(clean)
      }
    } catch { /* Um rascunho inválido não impede a criação. */ }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(DRAFT, JSON.stringify(draft)) } catch { setMessage('Não foi possível salvar o rascunho neste navegador. Continue sem fechar a página.') }
  }, [draft, ready])

  function set(key: keyof Draft, value: string) { setDraft(current => ({ ...current, [key]: value })) }
  function continueToAccount() {
    if (!form.current?.reportValidity()) return
    try { localStorage.setItem(DRAFT, JSON.stringify(draft)) } catch { setMessage('Não foi possível guardar o rascunho. Libere o armazenamento do navegador antes de entrar.'); return }
    trackFunnel('account_start')
    router.push('/entrar?redirect_url=%2Fcriar')
  }
  const input = (key: keyof Draft) => ({ name: key, value: draft[key], onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(key, event.target.value) })

  return <main className="builder">
    <div className="builder-shell">
      <div className="builder-heading" id="editar-perfil"><h1>Seu conteúdo merece<br /><em>um lugar só seu.</em></h1><p>Monte seu link na bio, veja como ele fica e publique grátis. Conta só na hora de publicar; espaço no mapa é opcional.</p><a className="builder-preview-jump" href="#previa">Ver prévia do meu link na bio <ArrowRight size={16} /></a></div>
      <div className="builder-layout">
        <form ref={form} action={saveCreator} className="builder-form" onChangeCapture={() => { if (!started.current && measurementAllowed()) { started.current = true; trackFunnel('builder_start') } }} onSubmit={event => { if (uploading) { event.preventDefault(); setMessage('Aguarde o envio da foto.') } }}>
          <input type="hidden" name="source" value="builder" />
          <section className="builder-card"><div className="builder-card-title"><span>01</span><div><h2>Apresente você</h2><p>Comece pelo que as pessoas vão ver primeiro.</p></div></div>
            <label>Seu nome <input {...input('displayName')} required minLength={2} maxLength={150} placeholder="Como você quer ser chamado" /></label>
            <label>Endereço do seu link na bio <div className="builder-url"><span>1M /</span><input {...input('handle')} required minLength={2} maxLength={30} pattern="[a-zA-Z0-9._]+" placeholder="seunome" /></div><small>Letras, números, ponto e sublinhado. A disponibilidade é confirmada na publicação.</small></label>
            <label>Seu nicho <select {...input('niche')}>{Object.entries(NICHE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            <label>Conte sua história <textarea {...input('bio')} maxLength={500} rows={3} placeholder="O que você cria e o que faz seu trabalho ser único?" /></label>
            <div className="builder-upload"><ImageUpload value={draft.avatarUrl} onChange={value => set('avatarUrl', value)} onUploadingChange={setUploading} /></div><input type="hidden" name="avatarUrl" value={draft.avatarUrl} />
          </section>
          <section className="builder-card"><div className="builder-card-title"><span>02</span><div><h2>Reúna suas redes</h2><p>Seu público e as marcas encontram tudo em um lugar.</p></div></div>
            <div className="builder-tiktok"><Music2 size={20} /><div><strong>Seu TikTok em destaque</strong><p>Adicione o endereço público do perfil. Isso cria um link; não conecta ou verifica sua conta.</p></div></div>
            <label>Link do TikTok <input {...input('tiktokUrl')} type="url" pattern="https://.*" maxLength={500} placeholder="https://www.tiktok.com/@seuperfil" /></label>
            <label>Seu endereço acima também é seu @ do Instagram?<select {...input('primaryPlatform')}><option value="other">Não, ou prefiro não adicionar agora</option><option value="instagram">Sim, é meu @ do Instagram</option></select></label>
            {draft.primaryPlatform === 'other' && <label>Link do Instagram <input {...input('instagramUrl')} type="url" pattern="https://.*" maxLength={500} placeholder="https://instagram.com/seuperfil" /><small>Opcional; aparecerá entre os links da sua página.</small></label>}
            <input type="hidden" name="linkLabel2" value={draft.primaryPlatform === 'other' && draft.instagramUrl ? 'Instagram' : ''} /><input type="hidden" name="linkUrl2" value={draft.primaryPlatform === 'other' ? draft.instagramUrl : ''} />
            <label>Link do YouTube <input {...input('youtubeUrl')} type="url" pattern="https://.*" maxLength={500} placeholder="https://youtube.com/@seucanal" /></label>
            <label>Site ou outro link <input {...input('websiteUrl')} type="url" pattern="https://.*" maxLength={500} placeholder="https://" /></label>
          </section>
          <section className="builder-card"><div className="builder-card-title"><span>03</span><div><h2>Mostre seu potencial</h2><p>Quem está começando também tem uma história para contar.</p></div></div>
            <label>Você cria conteúdo UGC para marcas?<select {...input('isUgcCreator')}><option value="yes">Sim, ou quero começar</option><option value="no">Não por enquanto</option></select></label>
            <label>Link do portfólio <input {...input('portfolioUrl')} type="url" pattern="https://.*" maxLength={500} placeholder="https://" /><small>Pode ser um vídeo, uma pasta ou uma página com seus trabalhos.</small></label>
            <div className="builder-two"><label>Cidade <input {...input('city')} maxLength={80} placeholder="Sua cidade" /></label><label>Seguidores <input {...input('followers')} maxLength={30} placeholder="Opcional" /></label></div>
            <details><summary>Adicionar links personalizados</summary>{[0, 1].map(index => <div className="builder-two" key={index}><label>Nome do link <input {...input(`linkLabel${index}` as keyof Draft)} required={!!draft[`linkUrl${index}` as keyof Draft]} maxLength={60} placeholder="Ex.: Meu trabalho" /></label><label>Endereço <input {...input(`linkUrl${index}` as keyof Draft)} required={!!draft[`linkLabel${index}` as keyof Draft]} type="url" pattern="https://.*" maxLength={500} placeholder="https://" /></label></div>)}<small>Você pode adicionar mais links depois de publicar.</small></details>
          </section>
          <section className="builder-finish"><h2>Seu link na bio está tomando forma.</h2><p>Publicar é grátis. Crie ou acesse sua conta para salvar e compartilhar. Seu rascunho fica neste navegador até você limpar os dados.</p>{message && <p role="alert">{message}</p>}{isLoaded && (isSignedIn ? <button className="builder-submit" disabled={uploading || !ready}>Publicar meu link na bio grátis <ArrowRight size={18} /></button> : <button type="button" className="builder-submit" disabled={uploading || !ready} onClick={continueToAccount}>Continuar para publicar grátis <ArrowRight size={18} /></button>)}<Link href="/comprar?origem=criador" className="builder-pixel-link">Quero escolher um espaço pago no mapa <ArrowRight size={15} /></Link><small>O mapa pede um @ do Instagram e usa um cadastro separado; ainda não é possível adicionar pixels ao perfil gratuito já publicado.</small></section>
        </form>
        <aside className="builder-preview" id="previa"><div className="builder-preview-head"><span>Prévia do seu link na bio</span><span><i /> Atualiza ao preencher</span></div><div className="builder-phone"><div className="builder-phone-top"><Brand compact /></div><div className="builder-avatar">{draft.avatarUrl ? <img src={draft.avatarUrl} alt="Sua foto de perfil" /> : (draft.displayName.trim()[0]?.toUpperCase() || <UserRound size={34} aria-hidden="true" />)}</div><h2>{draft.displayName || 'Seu nome aqui'}</h2><span className="builder-handle">/{draft.handle || 'seunome'}</span><p>{draft.bio || 'Seu conteúdo, sua história e todos os seus links em um só lugar.'}</p><div className="builder-preview-links">{draft.tiktokUrl && <div><Music2 size={16} /> TikTok <ArrowRight size={15} /></div>}{(draft.primaryPlatform === 'instagram' || draft.instagramUrl) && <div>Instagram <ArrowRight size={15} /></div>}{draft.youtubeUrl && <div>YouTube <ArrowRight size={15} /></div>}{draft.portfolioUrl && <div>Meu portfólio <ArrowRight size={15} /></div>}{draft.websiteUrl && <div>Meu site <ArrowRight size={15} /></div>}{[0, 1].map(index => draft[`linkLabel${index}` as keyof Draft] && draft[`linkUrl${index}` as keyof Draft] ? <div key={index}>{draft[`linkLabel${index}` as keyof Draft]} <ArrowRight size={15} /></div> : null)}{!draft.tiktokUrl && !draft.instagramUrl && !draft.youtubeUrl && !draft.portfolioUrl && !draft.websiteUrl && draft.primaryPlatform !== 'instagram' && <div>Seus links aparecem aqui <ArrowRight size={15} /></div>}</div><div className="builder-preview-bottom">Feito para criar conexões</div></div><p><Check size={15} /> Prévia ilustrativa; seu endereço será confirmado na publicação.</p><a className="builder-preview-jump" href="#editar-perfil">Voltar aos meus dados <ArrowRight size={16} /></a></aside>
      </div>
    </div>
  </main>
}
