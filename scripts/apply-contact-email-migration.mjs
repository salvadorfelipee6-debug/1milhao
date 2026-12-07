import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
await sql`ALTER TABLE blocks ADD COLUMN IF NOT EXISTS contact_email varchar(254)`
console.log('Migração concluída: blocks.contact_email disponível.')
