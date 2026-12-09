// Read-only audit. Never creates a checkout, sends an email or prints secrets.
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'
import { mkdir, writeFile } from 'node:fs/promises'
import { paymentConfigurationIssues } from '../src/lib/payments/configuration.ts'

config({ path: '.env.local', quiet: true })
const checks = []
function check(name, status, detail) { checks.push({ name, status, detail }); console.log(`[${status}] ${name}: ${detail}`) }
const productionAuth = process.env.CLERK_SECRET_KEY?.startsWith('sk_live_') && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith('pk_live_')
check('Login público', productionAuth ? 'OK' : 'BLOQUEIO', productionAuth ? 'Chaves de produção presentes; testar cadastro no domínio final.' : 'Clerk de desenvolvimento ou sem chaves de produção.')
check('Administrador da comunidade', process.env.ADMIN_CLERK_USER_IDS?.trim() ? 'OK' : 'PENDENTE', process.env.ADMIN_CLERK_USER_IDS?.trim() ? 'Lista configurada; verificar acesso de uma conta autorizada.' : 'Mantido pendente por decisão do responsável.')
for (const provider of ['stripe', 'mercadopago']) {
  const missing = paymentConfigurationIssues(provider)
  check(`Configuração ${provider}`, missing.length ? 'BLOQUEIO' : 'OK', missing.length ? `Revisar: ${missing.join(', ')}.` : 'Formato das variáveis válido; não comprova conta habilitada.')
}
await Promise.all([
  ['stripe', 'https://api.stripe.com/v1/balance', process.env.STRIPE_SECRET_KEY],
  ['mercadopago', 'https://api.mercadopago.com/users/me', process.env.MERCADOPAGO_ACCESS_TOKEN],
  ['resend', 'https://api.resend.com/domains', process.env.RESEND_API_KEY],
].map(async ([name, url, key]) => {
  if (!key) { check(`Autenticação ${name}`, 'BLOQUEIO', 'Credencial ausente.'); return }
  try {
    const response = await fetch(url, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(15000) })
    // Do not print account information, balances, email addresses or response bodies.
    if (!response.ok) { check(`Autenticação ${name}`, 'BLOQUEIO', `Consulta sem alteração recusada: HTTP ${response.status}.`); return }
    const data = await response.json()
    if (name === 'stripe') check('Autenticação stripe', data.livemode ? 'OK' : 'BLOQUEIO', data.livemode ? 'Credencial aceita em produção.' : 'Credencial aceita apenas em teste.')
    else if (name === 'resend') {
      const sender = (process.env.RESEND_FROM_EMAIL ?? '').match(/<([^>]+)>/)?.[1] ?? process.env.RESEND_FROM_EMAIL ?? ''
      const domain = sender.split('@')[1]?.toLowerCase()
      const verified = data.data?.some(item => item.name?.toLowerCase() === domain && item.status === 'verified')
      check('Remetente de e-mail', verified ? 'OK' : 'BLOQUEIO', verified ? 'Domínio do remetente verificado; entrega ainda precisa ser testada.' : 'O domínio do remetente não consta como verificado.')
    } else check('Autenticação mercadopago', 'OK', 'Credencial aceita; webhook e compra ainda precisam ser testados.')
  } catch { check(`Autenticação ${name}`, 'BLOQUEIO', 'Não foi possível concluir a consulta. Repetir após verificar rede e serviço.') }
}))
if (process.env.DATABASE_URL) {
  try {
    const sql = neon(process.env.DATABASE_URL)
    const constraints = await sql`SELECT conname FROM pg_constraint WHERE conrelid='blocks'::regclass AND conname IN ('blocks_map_area_exclusion', 'blocks_map_geometry_check')`
    const columns = await sql`SELECT column_name FROM information_schema.columns WHERE table_name='payments' AND column_name='welcome_email_sent_at'`
    check('Integridade do checkout no banco', constraints.length === 2 && columns.length === 1 ? 'OK' : 'BLOQUEIO', constraints.length === 2 && columns.length === 1 ? 'Área exclusiva, limites e controle de e-mail presentes.' : 'Aplicar a migração 0011.')
    const [pending] = await sql`SELECT count(*)::int AS total FROM blocks WHERE status='pending' AND created_at < now()-interval '24 hours'`
    check('Reservas pendentes antigas', pending.total ? 'PENDENTE' : 'OK', pending.total ? `${pending.total} reserva(s) exige(m) conciliação com o provedor antes de liberar a área.` : 'Nenhuma reserva pendente com mais de 24 horas.')
  } catch { check('Banco', 'BLOQUEIO', 'Consulta não concluída. Não foram alterados dados.') }
} else check('Banco', 'BLOQUEIO', 'DATABASE_URL ausente.')
check('Etapas externas', 'PENDENTE', 'Confirmar rotação das credenciais expostas, identidade/canal de suporte, políticas comerciais e teste completo de pagamento. Este script não comprova essas etapas.')
const report = { checkedAt: new Date().toISOString(), environment: 'local-configured-services', readOnly: true, checks }
await mkdir(new URL('../.impeccable/qa/', import.meta.url), { recursive: true })
await writeFile(new URL('../.impeccable/qa/launch-readiness.json', import.meta.url), JSON.stringify(report, null, 2))
console.log('Relatório local sem segredos: .impeccable/qa/launch-readiness.json. Não certifica as variáveis da Vercel.')
if (checks.some(item => item.status === 'BLOQUEIO')) process.exitCode = 1
