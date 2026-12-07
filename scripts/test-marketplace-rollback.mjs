import { randomUUID } from 'node:crypto'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'

config({ path: '.env.local', quiet: true })
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada')
const sql = neon(process.env.DATABASE_URL)
const brandId = randomUUID(), creatorId = randomUUID(), campaignId = randomUUID(), applicationId = randomUUID()
const marker = `test_${randomUUID().replaceAll('-', '')}`
const email = `${marker}@invalid.example`
try {
  await sql.transaction([
    sql`INSERT INTO brands (id, clerk_user_id, company_name, contact_name, contact_email) VALUES (${brandId}, ${marker}, 'Empresa de teste', 'Teste', ${email})`,
    sql`INSERT INTO blocks (id, user_id, contact_email, instagram_handle, display_name, primary_platform, pixel_x, pixel_y, pixel_width, pixel_height, pixel_count, status) VALUES (${creatorId}, ${marker}, ${email}, ${marker}, 'Creator de teste', 'other', 0, 0, 0, 0, 0, 'active')`,
    sql`INSERT INTO blocks (user_id, contact_email, instagram_handle, display_name, primary_platform, pixel_x, pixel_y, pixel_width, pixel_height, pixel_count, status) VALUES (${marker}, ${email}, ${`${marker}_2`}, 'Duplicado', 'other', 0, 0, 0, 0, 0, 'active') ON CONFLICT DO NOTHING`,
    sql`SELECT CASE WHEN count(*) = 1 THEN 1 ELSE CAST(('ASSERT_DUPLICATE_CREATOR_' || count(*)::text) AS integer) END FROM blocks WHERE user_id = ${marker}`,
    sql`SELECT CASE WHEN count(*) = 0 THEN 1 ELSE CAST(('ASSERT_FREE_IN_MAP_' || count(*)::text) AS integer) END FROM blocks WHERE user_id = ${marker} AND status = 'active' AND pixel_count >= 1`,
    sql`INSERT INTO campaigns (id, brand_id, title, description, deliverables, usage_rights, compensation_type, compensation, platforms, deadline, status) VALUES (${campaignId}, ${brandId}, 'Campanha de teste', 'Descrição de teste', 'Um vídeo', 'Uso orgânico', 'paid', 'Valor a combinar', 'TikTok', '2099-12-31', 'open')`,
    sql`INSERT INTO campaign_applications (id, campaign_id, block_id, message) SELECT ${applicationId}::uuid, c.id, b.id, 'Apresentação de teste' FROM blocks b JOIN campaigns c ON c.id = ${campaignId}::uuid WHERE b.id = ${creatorId}::uuid AND b.status = 'active' AND lower(b.contact_email) = 'nao-pertence@invalid.example' AND c.status = 'open' AND c.deadline >= '2026-01-01' ON CONFLICT (campaign_id, block_id) DO NOTHING`,
    sql`SELECT CASE WHEN count(*) = 0 THEN 1 ELSE CAST(('ASSERT_WRONG_OWNER_' || count(*)::text) AS integer) END FROM campaign_applications WHERE campaign_id = ${campaignId}`,
    sql`INSERT INTO campaign_applications (id, campaign_id, block_id, message) SELECT ${applicationId}::uuid, c.id, b.id, 'Apresentação de teste' FROM blocks b JOIN campaigns c ON c.id = ${campaignId}::uuid WHERE b.id = ${creatorId}::uuid AND b.status = 'active' AND lower(b.contact_email) = ${email} AND c.status = 'open' AND c.deadline >= '2026-01-01' ON CONFLICT (campaign_id, block_id) DO NOTHING`,
    sql`INSERT INTO campaign_applications (campaign_id, block_id, message) VALUES (${campaignId}, ${creatorId}, 'Duplicada') ON CONFLICT (campaign_id, block_id) DO NOTHING`,
    sql`SELECT CASE WHEN count(*) = 1 THEN 1 ELSE CAST(('ASSERT_DUPLICATE_' || count(*)::text) AS integer) END FROM campaign_applications WHERE campaign_id = ${campaignId}`,
    sql`UPDATE campaign_applications SET status = 'shortlisted' WHERE id = ${applicationId}`,
    sql`INSERT INTO campaign_messages (application_id, sender_id, sender_role, body) VALUES (${applicationId}, ${marker}, 'creator', 'Mensagem de teste')`,
    sql`INSERT INTO campaign_deliverables (application_id, title, url, notes) VALUES (${applicationId}, 'Vídeo de teste', 'https://example.com/video', 'Versão de teste')`,
    sql`SELECT CASE WHEN count(*) = 1 THEN 1 ELSE CAST(('ASSERT_DELIVERY_' || count(*)::text) AS integer) END FROM campaign_deliverables WHERE application_id = ${applicationId} AND status = 'submitted'`,
    sql`INSERT INTO campaign_reports (campaign_id, reporter_id, reason, details) VALUES (${campaignId}, ${marker}, 'other', 'Detalhes de teste')`,
    // Force rollback of all fixtures. A different error means an assertion failed.
    sql`SELECT 1 / 0`,
  ])
  throw new Error('A transação deveria ter sido revertida.')
} catch (error) {
  if (!String(error).includes('division by zero')) throw error
}
const remaining = await sql`SELECT count(*)::int AS total FROM brands WHERE clerk_user_id = ${marker}`
if (remaining[0]?.total !== 0) throw new Error('Os dados de teste não foram revertidos.')
console.log('Fluxo de dados validado; registros de teste revertidos.')
