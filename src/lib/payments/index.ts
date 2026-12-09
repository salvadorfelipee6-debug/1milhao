import 'server-only'
import Stripe from 'stripe'
import { MercadoPagoConfig, Preference } from 'mercadopago'
import { db, schema } from '../db'
import { and, eq } from 'drizzle-orm'
import { activateBlock } from '../db/blocks'
import { publishBlockActivated } from '../realtime'
import { sendWelcomeEmail } from '../email'
import { PIXEL_PRICE } from '@/types'
import { paymentMatches } from './verification'

// ─── Clientes ─────────────────────────────────────────────
let stripeClient: Stripe | undefined
function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error('Stripe não configurado.')
  return stripeClient ??= new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-02-24.acacia', typescript: true,
  })
}

export class InvalidPaymentWebhookError extends Error {}

// ─── Preço por pixel ──────────────────────────────────────
export const PIXEL_PRICE_BRL = PIXEL_PRICE

export function calculatePrice(pixelCount: number) {
  return Math.round(pixelCount * PIXEL_PRICE_BRL * 100) / 100
}

export function calculateDimensions(pixelCount: number) {
  const side = Math.max(1, Math.round(Math.sqrt(pixelCount)))
  return {
    width:  side,
    height: side,
    actual: side * side,
  }
}

// ─── Stripe ───────────────────────────────────────────────
export async function createStripeCheckout({
  blockId, pixelCount, email, instagramHandle,
}: {
  blockId: string; pixelCount: number; email: string; instagramHandle: string
}) {
  const price = calculatePrice(pixelCount)

  const session = await getStripe().checkout.sessions.create({
    mode:                 'payment',
    payment_method_types: ['card'],
    customer_email:       email,
    line_items: [{
      quantity:   1,
      price_data: {
        currency:     'brl',
        unit_amount:  Math.round(price * 100),
        product_data: {
          name:        `${pixelCount.toLocaleString('pt-BR')} pixels — 1 Milhão de Influencer`,
          description: `Espaço permanente de @${instagramHandle} na grade`,
        },
      },
    }],
    metadata:    { blockId, pixelCount: pixelCount.toString(), instagramHandle },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/comprar/sucesso?block_id=${blockId}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url:  `${process.env.NEXT_PUBLIC_APP_URL}/comprar?cancelado=1`,
    expires_at:  Math.floor(Date.now() / 1000) + 30 * 60,
  }, { idempotencyKey: `pixel-checkout/${blockId}` })

  await db.insert(schema.payments).values({
    blockId,
    provider:   'stripe',
    externalId: session.id,
    pixelCount,
    amountBrl:  price.toString(),
    status:     'pending',
  })

  return session.url!
}

export async function handleStripeWebhook(payload: string, signature: string) {
  let event: Stripe.Event
  try {
    event = getStripe().webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    throw new InvalidPaymentWebhookError('Webhook Stripe inválido')
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    if (session.payment_status !== 'paid') return
    const blockId = session.metadata?.blockId
    if (!blockId) throw new Error('Pagamento Stripe sem referência do perfil.')
    const [record] = await db.select().from(schema.payments).where(and(eq(schema.payments.blockId, blockId), eq(schema.payments.provider, 'stripe'), eq(schema.payments.externalId, session.id))).limit(1)
    if (!record || !paymentMatches(record.amountBrl, session.amount_total == null ? null : session.amount_total / 100, session.currency)) throw new Error('Pagamento Stripe não corresponde ao pedido.')
    await confirmPayment(record.id, blockId)
  }
}

// ─── Mercado Pago ─────────────────────────────────────────
export async function createMercadoPagoPreference({
  blockId, pixelCount, email, instagramHandle,
}: {
  blockId: string; pixelCount: number; email: string; instagramHandle: string
}) {
  const price  = calculatePrice(pixelCount)
  if (!process.env.MERCADOPAGO_ACCESS_TOKEN) throw new Error('Mercado Pago não configurado.')
  const client = new Preference(new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN }))

  const preference = await client.create({
    body: {
      items: [{
        id:          blockId,
        title:       `${pixelCount.toLocaleString('pt-BR')} pixels — 1 Milhão de Influencer`,
        description: `Espaço permanente de @${instagramHandle}`,
        quantity:    1,
        unit_price:  price,
        currency_id: 'BRL',
      }],
      payer:        { email },
      back_urls: {
        success: `${process.env.NEXT_PUBLIC_APP_URL}/comprar/sucesso?block_id=${blockId}`,
        failure: `${process.env.NEXT_PUBLIC_APP_URL}/comprar?cancelado=1`,
        pending: `${process.env.NEXT_PUBLIC_APP_URL}/comprar/sucesso?block_id=${blockId}`,
      },
      auto_return:          'approved',
      external_reference:   blockId,
      notification_url:     `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/mercadopago`,
      statement_descriptor: '1MILHAOINFLUENCER',
    },
  })

  await db.insert(schema.payments).values({
    blockId,
    provider:   'mercadopago',
    externalId: preference.id ?? '',
    pixelCount,
    amountBrl:  price.toString(),
    status:     'pending',
  })

  return { preferenceId: preference.id, initPoint: preference.init_point, pixUrl: null }
}

export async function handleMercadoPagoWebhook(body: { type: string; data: { id: string } }) {
  if (body.type !== 'payment') return

  const res     = await fetch(`https://api.mercadopago.com/v1/payments/${body.data.id}`, {
    headers: { Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}` },
  })
  if (!res.ok) throw new Error('Não foi possível consultar o pagamento no Mercado Pago.')
  const payment = await res.json()
  if (payment.status !== 'approved') return

  const blockId = payment.external_reference as string
  if (typeof blockId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(blockId)) throw new Error('Pagamento sem referência válida.')
  // externalId on our record is the preference ID, not the payment ID.
  const [record] = await db.select().from(schema.payments).where(and(eq(schema.payments.blockId, blockId), eq(schema.payments.provider, 'mercadopago'))).limit(1)
  if (!record || !paymentMatches(record.amountBrl, payment.transaction_amount, payment.currency_id)) throw new Error('Pagamento Mercado Pago não corresponde ao pedido.')
  await confirmPayment(record.id, blockId)
}

async function confirmPayment(paymentId: string, blockId: string) {
  const [payment] = await db.select({ status: schema.payments.status, welcomeEmailSentAt: schema.payments.welcomeEmailSentAt }).from(schema.payments).where(eq(schema.payments.id, paymentId)).limit(1)
  if (!payment || (payment.status !== 'pending' && payment.status !== 'paid')) throw new Error('Pagamento não está disponível para ativação.')
  await db.update(schema.payments)
    .set({ status: 'paid', paidAt: new Date() })
    .where(and(eq(schema.payments.id, paymentId), eq(schema.payments.status, 'pending')))

  const activated = await activateBlock(blockId)

  const block = await db.query.blocks.findFirst({ where: (b, { eq }) => eq(b.id, blockId) })
  if (!block || block.status !== 'active') return

  // Realtime is supplemental; a provider webhook must not fail after payment
  // activation merely because the map notification service is unavailable.
  if (activated) await publishBlockActivated(block).catch(() => console.error('Falha ao publicar atualização do mapa.'))

  if (!payment.welcomeEmailSentAt && block.contactEmail && block.editToken) {
    await sendWelcomeEmail({
      to:              block.contactEmail,
      displayName:     block.displayName,
      instagramHandle: block.instagramHandle,
      pixelCount:      block.pixelCount,
      niche:           block.niche,
      editToken:       block.editToken,
      blockId:         block.id,
      idempotencyKey:  `payment-welcome/${paymentId}`,
    })
    await db.update(schema.payments).set({ welcomeEmailSentAt: new Date() }).where(eq(schema.payments.id, paymentId))
  }
}
