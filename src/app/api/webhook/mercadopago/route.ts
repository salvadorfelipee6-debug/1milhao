import { NextRequest, NextResponse } from 'next/server'
import { handleMercadoPagoWebhook } from '@/lib/payments'
import { WebhookSignatureValidator } from 'mercadopago'

export async function POST(req: NextRequest) {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET
  if (!secret) return NextResponse.json({ error: 'Webhook não configurado.' }, { status: 503 })
  const dataId = req.nextUrl.searchParams.get('data.id')
  try {
    WebhookSignatureValidator.validate({ xSignature: req.headers.get('x-signature'), xRequestId: req.headers.get('x-request-id'), dataId, secret })
  } catch {
    return NextResponse.json({ error: 'Assinatura inválida.' }, { status: 401 })
  }
  try {
    const body = await req.json()
    if (body.type === 'payment' && (!dataId || String(body.data?.id) !== dataId || !/^\d+$/.test(dataId))) return NextResponse.json({ error: 'Notificação inválida.' }, { status: 400 })
    await handleMercadoPagoWebhook(body)
    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('MP webhook error:', err)
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 })
  }
}
