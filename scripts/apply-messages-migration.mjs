import { readFile } from 'node:fs/promises'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const migration = await readFile(new URL('../migrations/0003_campaign_messages.sql', import.meta.url), 'utf8')
const statements = migration.split(';').map(statement => statement.trim()).filter(Boolean)
await sql.transaction(statements.map(statement => sql(statement)))
console.log('Migração de mensagens concluída.')
