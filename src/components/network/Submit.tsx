'use client'
import { useFormStatus } from 'react-dom'
import { ArrowUpRight } from 'lucide-react'

export function Submit({ children, pending = 'Salvando…', name, value, secondary = false }: { children: React.ReactNode, pending?: string, name?: string, value?: string, secondary?: boolean }) {
  const status = useFormStatus()
  return <button type="submit" name={name} value={value} disabled={status.pending} className={secondary ? 'btn-secondary' : 'btn-primary'}>{status.pending ? pending : children}{!status.pending && <ArrowUpRight size={16} aria-hidden="true" />}</button>
}
