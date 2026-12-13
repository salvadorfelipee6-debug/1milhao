import { NextResponse } from 'next/server'
import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { db, schema } from '@/lib/db'
import { verifiedIdentity } from '@/lib/campaigns/identity'
import { rateLimit } from '@/lib/cache'

const input = z.object({ blockId: z.string().uuid(), saved: z.boolean() }).strict()

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== new URL(request.url).origin) return NextResponse.json({ error: 'Origem inválida.' }, { status: 403 })
  const identity = await verifiedIdentity()
  if (!identity) return NextResponse.json({ error: 'Entre na sua conta.' }, { status: 401 })
  if (!identity.emails.length) return NextResponse.json({ error: 'Verifique seu e-mail.' }, { status: 403 })
  if (!(await rateLimit(`favorite:${identity.userId}`)).success) return NextResponse.json({ error: 'Aguarde e tente novamente.' }, { status: 429 })
  const data = input.safeParse(await request.json().catch(() => null))
  if (!data.success) return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 })
  const [brand] = await db.select({ id: schema.brands.id }).from(schema.brands).where(eq(schema.brands.clerkUserId, identity.userId)).limit(1)
  if (!brand) return NextResponse.json({ error: 'Cadastre sua empresa.' }, { status: 409 })
  if (data.data.saved) {
    const [block] = await db.select({ id: schema.blocks.id }).from(schema.blocks).where(and(eq(schema.blocks.id, data.data.blockId), eq(schema.blocks.status, 'active'))).limit(1)
    if (!block) return NextResponse.json({ error: 'Perfil indisponível.' }, { status: 404 })
    await db.insert(schema.favorites).values({ brandId: brand.id, blockId: block.id }).onConflictDoNothing()
  } else {
    await db.delete(schema.favorites).where(and(eq(schema.favorites.brandId, brand.id), eq(schema.favorites.blockId, data.data.blockId)))
  }
  return NextResponse.json({ saved: data.data.saved })
}
