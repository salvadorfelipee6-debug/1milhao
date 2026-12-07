import { NextRequest, NextResponse } from 'next/server'
import { db, schema } from '@/lib/db'
import { rateLimit } from '@/lib/cache'
import { funnelEventInput } from '@/lib/analytics/funnel'

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get('origin')
    if (!origin || new URL(origin).origin !== request.nextUrl.origin) return NextResponse.json({ ok: false }, { status: 403 })
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous'
    if (!(await rateLimit(`funnel:${ip}`)).success) return NextResponse.json({ ok: false }, { status: 429 })
    const raw = await request.text()
    if (raw.length > 300) return NextResponse.json({ ok: false }, { status: 400 })
    const parsed = funnelEventInput.safeParse(JSON.parse(raw))
    if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 })
    await db.insert(schema.funnelEvents).values({ eventType: parsed.data.event, source: parsed.data.source })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ ok: false }, { status: 503 }) }
}
