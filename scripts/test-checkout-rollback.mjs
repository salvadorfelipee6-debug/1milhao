import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('Configure DATABASE_URL.')
const sql = neon(process.env.DATABASE_URL)
const marker = `checkoutqa_${randomUUID().replaceAll('-', '')}`
// No HTTP calls, payment sessions or email. Fixtures never commit.
function block(suffix, x, y, width = 2, height = 2, status = 'pending') {
  return sql`INSERT INTO blocks (user_id, instagram_handle, display_name, pixel_x, pixel_y, pixel_width, pixel_height, pixel_count, status)
    VALUES (${marker}, ${marker + suffix}, 'QA temporário', ${x}, ${y}, ${width}, ${height}, ${width * height}, ${status})`
}
const [position] = await sql`SELECT x, y FROM generate_series(0, 996, 4) x CROSS JOIN generate_series(0, 996, 4) y
  WHERE NOT EXISTS (SELECT 1 FROM blocks b WHERE b.status <> 'suspended' AND b.pixel_count > 0 AND b.pixel_x < x+4 AND b.pixel_x+b.pixel_width > x AND b.pixel_y < y+4 AND b.pixel_y+b.pixel_height > y) LIMIT 1`
if (!position) throw new Error('Nenhuma área livre para a transação de teste.')
const { x, y } = position
async function expectRollback(statements, expectedCode) {
  try { await sql.transaction(statements); throw new Error('Teste deveria reverter.') }
  catch (error) { assert.equal(error.code, expectedCode) }
}
await expectRollback([block('a', x, y), block('b', x+1, y+1)], '23P01')
await expectRollback([block('a', x, y), block('b', x+2, y), block('c', x, y, 0, 0, 'active'), block('d', x, y, 2, 2, 'suspended'), sql`SELECT 1 / 0`], '22012')
await expectRollback([block('invalid', 999, 999)], '23514')
const [remaining] = await sql`SELECT count(*)::int AS total FROM blocks WHERE user_id = ${marker}`
assert.equal(remaining.total, 0)
console.log('Checkout: sobreposição rejeitada, bordas adjacentes e perfil grátis aceitos, limites validados; dados revertidos.')
