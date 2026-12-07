import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'
config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const [result] = await sql`SELECT COUNT(*) FILTER (WHERE status = 'active' AND pixel_count > 0)::int AS active_paid, COUNT(*) FILTER (WHERE status = 'active' AND pixel_count > 0 AND contact_email IS NULL)::int AS missing_email, COUNT(*) FILTER (WHERE status = 'pending' AND pixel_count > 0)::int AS pending_paid, COUNT(*) FILTER (WHERE status = 'suspended' AND pixel_count > 0)::int AS suspended_paid FROM blocks`
console.log(JSON.stringify(result))
