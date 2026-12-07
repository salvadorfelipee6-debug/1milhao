import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
await sql.transaction([
  sql`ALTER TABLE blocks ADD COLUMN IF NOT EXISTS primary_platform varchar(20) NOT NULL DEFAULT 'instagram'`,
  sql`CREATE UNIQUE INDEX IF NOT EXISTS blocks_free_creator_user_unique ON blocks(user_id) WHERE pixel_count = 0 AND user_id <> 'anonymous'`,
])
console.log('Migração de perfis concluída.')
