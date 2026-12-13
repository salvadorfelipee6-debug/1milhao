import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { db, schema } from '@/lib/db'
import { createProposal } from '@/lib/db/proposals'
import { getBlockById } from '@/lib/db/blocks'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { rateLimit } from '@/lib/cache'

const bodySchema = z.object({ blockId: z.string().uuid(), message: z.string().trim().min(10).max(1000), budget: z.string().trim().max(50).optional(), campaignType: z.string().trim().max(80).optional(), deadline: z.string().trim().max(50).optional() }).strict()

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (!origin || origin !== new URL(req.url).origin) return NextResponse.json({ error: 'Origem inválida.' }, { status: 403 })
  try {
    const identity = await verifiedIdentity()
    if (!identity) return NextResponse.json({ error: 'Entre com sua conta de marca para enviar a proposta.' }, { status: 401 })
    if (!identity.emails.length) return NextResponse.json({ error: 'Verifique o e-mail da sua conta.' }, { status: 403 })
    if (!(await rateLimit(`proposal:${identity.userId}`)).success) return NextResponse.json({ error: 'Aguarde um minuto antes de enviar outra proposta.' }, { status: 429 })
    const parsed = bodySchema.safeParse(await req.json().catch(() => null))
    if (!parsed.success) return NextResponse.json({ error: 'Confira os campos e escreva pelo menos 10 caracteres na proposta.' }, { status: 400 })
    const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
    if (!brand) return NextResponse.json({ error: 'Cadastre sua empresa no espaço da marca para enviar propostas.' }, { status: 409 })
    const block = await getBlockById(parsed.data.blockId)
    if (!block || block.status !== 'active') return NextResponse.json({ error: 'Este perfil está indisponível.' }, { status: 404 })
    if (block.userId === identity.userId || (block.contactEmail && identity.emails.includes(block.contactEmail.toLowerCase()))) return NextResponse.json({ error: 'Escolha outro creator para enviar uma proposta.' }, { status: 400 })
    const proposal = await createProposal({ brandId: brand.id, ...parsed.data })
    if (!proposal) throw new Error('Proposta não persistida.')
    return NextResponse.json({ ok: true, id: proposal.id }, { status: 201 })
  } catch { return NextResponse.json({ error: 'Não foi possível enviar. Tente novamente em instantes.' }, { status: 503 }) }
}
