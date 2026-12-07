import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getOrCreateAffiliate, setAffiliatePixKey } from '@/lib/db/affiliates'
import { authorizedPaidBlock } from '@/lib/db/paid-access'

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')
  if (!token) return NextResponse.json({ error: 'Token obrigatório.' }, { status: 401 })

  const block = await authorizedPaidBlock(token)
  if (!block) return NextResponse.json({ error: 'Token inválido.' }, { status: 401 })

  const affiliate = await getOrCreateAffiliate(block.id, block.instagramHandle)
  return NextResponse.json({ affiliate })
}

const bodySchema = z.object({ token: z.string().min(1), pixKey: z.string().max(200) })

export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 })

  const block = await authorizedPaidBlock(parsed.data.token)
  if (!block) return NextResponse.json({ error: 'Token inválido.' }, { status: 401 })

  await setAffiliatePixKey(block.id, parsed.data.pixKey)
  return NextResponse.json({ ok: true })
}
