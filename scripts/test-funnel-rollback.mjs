import { randomUUID } from 'node:crypto'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const marker = randomUUID()
try {
  await sql.transaction([
    sql`INSERT INTO funnel_events (id, event_type, source) VALUES (${marker}::uuid, 'builder_view', 'other')`,
    sql`SELECT 1 / 0`,
  ])
  throw new Error('A transação de teste deveria ter sido revertida')
} catch (error) {
  if (!String(error).includes('division by zero')) throw error
}
const result = await sql`SELECT count(*)::int AS total FROM funnel_events WHERE id = ${marker}::uuid`
if (result[0]?.total !== 0) throw new Error('O evento de teste não foi revertido')
console.log('Tabela de aquisição validada; registro de teste revertido.')
