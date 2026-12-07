import { readFile } from 'node:fs/promises'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'
config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const migration = await readFile(new URL('../migrations/0006_campaign_deliverables.sql', import.meta.url), 'utf8')
await sql.transaction(migration.split(';').map(x => x.trim()).filter(Boolean).map(x => sql(x)))
console.log('Migração de entregas concluída.')
