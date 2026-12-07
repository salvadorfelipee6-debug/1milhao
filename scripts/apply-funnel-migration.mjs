import { readFile } from 'node:fs/promises'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const migration = await readFile(new URL('../migrations/0008_funnel_events.sql', import.meta.url), 'utf8')
await sql.transaction(migration.split(';').map(statement => statement.trim()).filter(Boolean).map(statement => sql(statement)))
console.log('Migração de eventos de aquisição concluída.')
