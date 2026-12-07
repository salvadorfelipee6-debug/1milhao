'use client'
import { useFormStatus } from 'react-dom'
export function SubmitButton({ children, className = 'network-button', name, value }: { children: React.ReactNode, className?: string, name?: string, value?: string }) {
  const { pending } = useFormStatus()
  return <button type="submit" name={name} value={value} disabled={pending} className={className}>{pending ? 'Salvando…' : children}</button>
}
