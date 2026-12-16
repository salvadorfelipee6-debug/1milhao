import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import {
  calculateDimensions,
  createStripeCheckout,
  createMercadoPagoPreference,
} from '@/lib/payments'
import {
  findFreePosition,
  isHandleTaken,
  isAreaOccupied,
  getGridStats,
} from '@/lib/db/blocks'
import { getAffiliateByRefCode, incrementAffiliateSignups } from '@/lib/db/affiliates'
import { rateLimit } from '@/lib/cache'
import { NICHE_COLORS } from '@/types'
import crypto from 'crypto'
import { paymentConfigurationIssues, reservationConflict } from '@/lib/payments/configuration'

const webUrl = z.string().max(500).url().refine(value => { try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false } })
const urlOrEmpty = webUrl.optional().or(z.literal(''))

const bodySchema = z.object({
  instagramHandle:  z.string().min(1).max(100).regex(/^[a-zA-Z0-9._]+$/),
  displayName:      z.string().min(1).max(150),
  niche:            z.enum(['fitness','moda','tecnologia','gastronomia','beleza','viagens','games','financas','familia','humor','educacao','outros']),
  city:             z.string().max(80).optional(),
  followers:        z.string().max(30).optional(),
  bio:              z.string().max(500).optional(),
  videoUrl:         urlOrEmpty,
  websiteUrl:       urlOrEmpty,
  avatarUrl:        urlOrEmpty,
  email:            z.string().email(),
  pixelCount:       z.number().int().min(1).max(1000000),
  paymentProvider:  z.enum(['stripe', 'mercadopago']),
  // Redes sociais
  whatsappUrl:      z.string().max(30).optional(),
  youtubeUrl:       urlOrEmpty,
  tiktokUrl:        urlOrEmpty,
  twitterUrl:       urlOrEmpty,
  facebookUrl:      urlOrEmpty,
  kwaiUrl:          urlOrEmpty,
  onlyfansUrl:      urlOrEmpty,
  spotifyUrl:       urlOrEmpty,
  // Links personalizados (loja, curso, mídia kit...)
  customLinks:      z.array(z.object({
    label: z.string().min(1).max(60),
    url:   webUrl,
    emoji: z.string().max(4).optional(),
  })).max(6).optional(),
  // UGC — criador que faz vídeo pra marca usar, não depende de seguidores
  isUgcCreator:     z.boolean().optional(),
  ugcPortfolio:     z.array(z.object({
    label: z.string().min(1).max(80),
    url:   webUrl,
  })).max(6).optional(),
  ugcRateCard:      z.array(z.object({
    deliverable: z.string().min(1).max(60),
    price:       z.string().min(1).max(40),
  })).max(6).optional(),
  // Coordenadas opcionais (quando vem da seleção do grid)
  pixelX:           z.number().int().min(0).max(999).optional(),
  pixelY:           z.number().int().min(0).max(999).optional(),
  pixelWidth:       z.number().int().min(1).max(1000).optional(),
  pixelHeight:      z.number().int().min(1).max(1000).optional(),
  // Indicação — @ de quem indicou (refCode = instagramHandle do afiliado)
  ref:              z.string().max(100).optional(),
}).refine(data => {
  const hasPosition = data.pixelX !== undefined || data.pixelY !== undefined
  const hasDimensions = data.pixelWidth !== undefined || data.pixelHeight !== undefined
  return (!hasPosition || (data.pixelX !== undefined && data.pixelY !== undefined && data.pixelWidth !== undefined && data.pixelHeight !== undefined)) &&
    (!hasDimensions || (data.pixelWidth !== undefined && data.pixelHeight !== undefined))
}, { message: 'Informe a área completa do mapa ou deixe a seleção automática.' })

export async function POST(req: NextRequest) {
  try {
    // Rate limiting — máximo 5 tentativas por IP por minuto
    const ip = req.headers.get('x-forwarded-for') ?? 'anonymous'
    const { success } = await rateLimit(ip)
    if (!success) {
      return NextResponse.json(
        { error: 'Muitas tentativas. Aguarde 1 minuto.' },
        { status: 429 }
      )
    }

    // Valida body
    const body = await req.json()
    const parsed = bodySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data   = parsed.data
    const handle = data.instagramHandle.toLowerCase().replace('@', '')

    // Do not start a charge that cannot be confirmed by an authenticated webhook.
    if (paymentConfigurationIssues(data.paymentProvider).length) {
      return NextResponse.json({ error: 'A compra de pixels está temporariamente indisponível. Seu link na bio gratuito continua disponível em /criar.' }, { status: 503 })
    }

    // Verifica se handle já existe
    if (await isHandleTaken(handle)) {
      return NextResponse.json(
        { error: 'Este @ do Instagram já está cadastrado.' },
        { status: 409 }
      )
    }

    // Verifica pixels disponíveis
    const stats = await getGridStats()
    if (stats.available < data.pixelCount) {
      return NextResponse.json(
        { error: 'Pixels insuficientes disponíveis.' },
        { status: 409 }
      )
    }

    // Calcula dimensões — usa coordenadas do grid se fornecidas
    const dims = (data.pixelWidth && data.pixelHeight)
      ? { width: data.pixelWidth, height: data.pixelHeight, actual: data.pixelWidth * data.pixelHeight }
      : calculateDimensions(data.pixelCount)

    if (stats.available < dims.actual) {
      return NextResponse.json({ error: 'Pixels insuficientes disponíveis.' }, { status: 409 })
    }

    // Posição — usa a selecionada no grid ou encontra uma livre
    let pos: { x: number; y: number }
    if (data.pixelX !== undefined && data.pixelY !== undefined) {
      // Valida a seleção no servidor: dentro do mapa e área ainda livre
      if (
        data.pixelX < 0 || data.pixelY < 0 ||
        data.pixelX + dims.width  > 1000 ||
        data.pixelY + dims.height > 1000
      ) {
        return NextResponse.json(
          { error: 'Área selecionada fora do mapa.' },
          { status: 400 }
        )
      }
      if (await isAreaOccupied(data.pixelX, data.pixelY, dims.width, dims.height)) {
        return NextResponse.json(
          { error: 'Essa área acabou de ser ocupada — volte ao mapa e escolha outro espaço.' },
          { status: 409 }
        )
      }
      pos = { x: data.pixelX, y: data.pixelY }
    } else {
      const found = await findFreePosition(dims.width, dims.height)
      if (!found) {
        return NextResponse.json(
          { error: 'Grade cheia — não foi possível encontrar espaço.' },
          { status: 409 }
        )
      }
      pos = found
    }

    // Cor baseada no nicho
    const colorHex  = NICHE_COLORS[data.niche] ?? '#E1306C'
    const editToken = crypto.randomBytes(32).toString('hex')

    // Insere bloco como pendente
    const [block] = await db
      .insert(schema.blocks)
      .values({
        userId:          'anonymous',
        contactEmail:    data.email.trim().toLowerCase(),
        instagramHandle: handle,
        displayName:     data.displayName,
        niche:           data.niche,
        city:            data.city       ?? null,
        followers:       data.followers  ?? null,
        bio:             data.bio        ?? null,
        videoUrl:        data.videoUrl   || null,
        websiteUrl:      data.websiteUrl || null,
        avatarUrl:       data.avatarUrl  || null,
        colorHex,
        // Redes sociais
        whatsappUrl:     data.whatsappUrl  || null,
        youtubeUrl:      data.youtubeUrl   || null,
        tiktokUrl:       data.tiktokUrl    || null,
        twitterUrl:      data.twitterUrl   || null,
        facebookUrl:     data.facebookUrl  || null,
        kwaiUrl:         data.kwaiUrl      || null,
        onlyfansUrl:     data.onlyfansUrl  || null,
        spotifyUrl:      data.spotifyUrl   || null,
        customLinks:     data.customLinks?.length ? JSON.stringify(data.customLinks) : null,
        // UGC
        isUgcCreator:    data.isUgcCreator ?? false,
        ugcPortfolio:    data.ugcPortfolio?.length ? JSON.stringify(data.ugcPortfolio) : null,
        ugcRateCard:     data.ugcRateCard?.length  ? JSON.stringify(data.ugcRateCard)  : null,
        // Posição
        pixelX:          pos.x,
        pixelY:          pos.y,
        pixelWidth:      dims.width,
        pixelHeight:     dims.height,
        pixelCount:      dims.actual,
        status:          'pending',
        editToken,
      })
      .returning()

    if (!block) throw new Error('Falha ao inserir bloco')

    // Indicação — conta o cadastro pro afiliado, se o ref for válido e não for auto-indicação
    if (data.ref && data.ref !== handle) {
      const affiliate = await getAffiliateByRefCode(data.ref)
      if (affiliate) await incrementAffiliateSignups(data.ref)
    }

    // Cria sessão de pagamento
    if (data.paymentProvider === 'stripe') {
      const checkoutUrl = await createStripeCheckout({
        blockId:         block.id,
        pixelCount:      dims.actual,
        email:           data.email,
        instagramHandle: handle,
      })
      return NextResponse.json({ checkoutUrl, blockId: block.id })
    } else {
      const { preferenceId, initPoint } = await createMercadoPagoPreference({
        blockId:         block.id,
        pixelCount:      dims.actual,
        email:           data.email,
        instagramHandle: handle,
      })
      return NextResponse.json({ preferenceId, initPoint, blockId: block.id })
    }
  } catch (err) {
    const conflict = reservationConflict(err)
    if (conflict) return NextResponse.json({ error: conflict === 'area'
      ? 'Essa área acabou de ser reservada. Escolha outro espaço e tente novamente.'
      : 'Este endereço de perfil já está cadastrado.' }, { status: 409 })
    console.error('POST /api/payment:', err)
    return NextResponse.json({ error: 'Erro interno do servidor.' }, { status: 500 })
  }
}
