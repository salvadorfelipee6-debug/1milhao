import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { respondToProposal } from '@/lib/db/proposals'
import { authorizedPaidBlock } from '@/lib/db/paid-access'

const bodySchema = z.object({
  token:  z.string().min(1),
  status: z.enum(['accepted', 'declined']),
})

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const parsed = bodySchema.safeParse(await req.json())
    if (!parsed.success) return NextResponse.json({ error: 'Dados inválidos.' }, { status: 400 })

    const block = await authorizedPaidBlock(parsed.data.token)
    if (!block) return NextResponse.json({ error: 'Entre com o e-mail verificado do perfil.' }, { status: 401 })

    const ok = await respondToProposal(id, block.id, parsed.data.status)
    if (!ok) return NextResponse.json({ error: 'Proposta não encontrada.' }, { status: 404 })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('POST /api/proposals/[id]/respond:', err)
    return NextResponse.json({ error: 'Erro interno.' }, { status: 500 })
  }
}
