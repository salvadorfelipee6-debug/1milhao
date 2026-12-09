import { readFile } from 'node:fs/promises'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('Configure DATABASE_URL.')
const sql = neon(process.env.DATABASE_URL)
const migration = await readFile(new URL('../migrations/0011_checkout_integrity.sql', import.meta.url), 'utf8')
// Do not split the DO block at semicolons. The statement is atomic.
await sql(migration)
console.log('Integridade do checkout aplicada: geometria, exclusão de sobreposição e controle de e-mail.')
