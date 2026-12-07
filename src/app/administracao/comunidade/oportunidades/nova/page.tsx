import Link from 'next/link'
import { CommunityShell } from '@/components/community/CommunityUI'
import { ProgramForm } from '@/components/community/ProgramForm'

export default function NewCommunityProgram() {
  return <CommunityShell admin active="/administracao/comunidade/oportunidades" title="Uma parceria começa pelo combinado." description="Preencha as condições que cada creator precisa conhecer antes de decidir."><Link className="network-back" href="/administracao/comunidade/oportunidades">Voltar às oportunidades</Link><ProgramForm /></CommunityShell>
}
