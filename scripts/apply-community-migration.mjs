import { readFile } from 'node:fs/promises'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'
config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('Configure DATABASE_URL.')
const sql = neon(process.env.DATABASE_URL)
for (const file of ['0009_community.sql', '0010_community_operations.sql']) {
  const migration = await readFile(new URL(`../migrations/${file}`, import.meta.url), 'utf8')
  await sql.transaction(migration.split(';').map(s => s.trim()).filter(Boolean).map(s => sql(s)))
}
console.log('Migração aditiva da comunidade aplicada.')
