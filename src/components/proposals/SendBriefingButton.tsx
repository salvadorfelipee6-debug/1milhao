'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { BriefingModal } from './BriefingModal'

interface Props {
  blockId:         string
  instagramHandle: string
  className?:      string
}

export function SendBriefingButton({ blockId, instagramHandle, className }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? 'flex w-full items-center justify-center gap-2 rounded-2xl border border-cobalt/25 bg-cobalt/8 py-3.5 text-sm font-bold text-cobalt transition-all hover:bg-cobalt/12 active:scale-[0.98]'}
      >
        Enviar proposta <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && (
        <BriefingModal
          blockId={blockId}
          instagramHandle={instagramHandle}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}
