import { NextRequest, NextResponse } from 'next/server'
import { handleStripeWebhook, InvalidPaymentWebhookError } from '@/lib/payments'

// Necessário para receber o body raw do Stripe


export async function POST(req: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: 'Webhook não configurado.' }, { status: 503 })
  const payload   = await req.text()
  const signature = req.headers.get('stripe-signature') ?? ''

  try {
    await handleStripeWebhook(payload, signature)
    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Stripe webhook error:', err)
    return NextResponse.json(
      { error: err instanceof InvalidPaymentWebhookError ? err.message : 'Não foi possível processar o pagamento. Tente novamente.' },
      { status: err instanceof InvalidPaymentWebhookError ? 400 : 500 }
    )
  }
}

