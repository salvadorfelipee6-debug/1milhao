import { randomUUID } from 'node:crypto'
import { config } from 'dotenv'
import { neon } from '@neondatabase/serverless'
config({path:'.env.local',quiet:true})
const sql = neon(process.env.DATABASE_URL)
const marker = `community_test_${randomUUID()}`, memberId = randomUUID(), pendingId = randomUUID(), busyId = randomUUID(), programId = randomUUID(), listId = randomUUID()
const assertQuery = (query,expected,label) => sql(`SELECT CASE WHEN n = ${expected} THEN 1 ELSE CAST(('ASSERT_${label}_' || n::text) AS int) END FROM (SELECT (${query}) AS n) AS assertion`)
try {
  await sql.transaction([
    ...[[memberId,'approved','available'],[pendingId,'pending','available'],[busyId,'approved','busy']].map(([id,status,availability],index) => sql`INSERT INTO community_members (id,user_id,display_name,email,phone,city,state,bio,experience,weekly_hours,terms_version,status,availability,share_consent) VALUES (${id},${marker+index},'Creator de teste','teste@invalid.example','47999999999','Brusque','SC','Descrição profissional de teste','beginner',3,'test',${status},${availability},true)`),
    sql`INSERT INTO community_lists (id,name,brand_name,description,created_by) VALUES (${listId},'Lista teste','Marca teste','Teste transacional',${marker})`,
    sql`INSERT INTO community_list_members (list_id,member_id) VALUES (${listId},${memberId}),(${listId},${pendingId}),(${listId},${busyId})`,
    sql`INSERT INTO community_programs (id,title,brand_name,description,brief,compensation,payment_terms,usage_rights,sample_policy,deadline,status,created_by) VALUES (${programId},'Programa teste','Marca teste','Descrição de teste','Briefing de teste','Comissão teste','Prazo pagamento teste','Direitos teste','Sem amostras','2099-12-31','open',${marker})`,
    ...[1,2].map(() => sql`INSERT INTO community_invites (program_id,member_id,invited_by) SELECT p.id,m.id,${marker} FROM community_programs p CROSS JOIN community_members m WHERE p.id=${programId} AND p.status='open' AND p.deadline >= '2026-12-07' AND m.id IN (${memberId},${pendingId},${busyId}) AND m.status='approved' AND m.availability='available' ON CONFLICT (program_id,member_id) DO NOTHING`),
    assertQuery(`SELECT count(*) FROM community_invites WHERE program_id='${programId}'`,1,'INVITE_ELIGIBILITY_DUPLICATES'),
    sql`UPDATE community_invites i SET status='accepted' FROM community_members m,community_programs p WHERE i.member_id=m.id AND p.id=i.program_id AND i.program_id=${programId} AND m.user_id='wrong-owner' AND m.status='approved' AND i.status='invited' AND p.status='open' AND p.deadline>='2026-12-07'`,
    assertQuery(`SELECT count(*) FROM community_invites WHERE program_id='${programId}' AND status='accepted'`,0,'WRONG_OWNER_ACCEPT'),
    sql`UPDATE community_invites i SET status='accepted',responded_at=now() FROM community_members m,community_programs p WHERE i.member_id=m.id AND p.id=i.program_id AND i.program_id=${programId} AND m.user_id=${marker+'0'} AND m.status='approved' AND i.status='invited' AND p.status='open' AND p.deadline>='2026-12-07'`,
    assertQuery(`SELECT count(*) FROM community_invites WHERE program_id='${programId}' AND status='accepted'`,1,'ACCEPT'),
    sql`INSERT INTO community_submissions (invite_id,url,notes) SELECT i.id,'https://example.com/video','Teste versão' FROM community_invites i JOIN community_members m ON m.id=i.member_id JOIN community_programs p ON p.id=i.program_id WHERE i.program_id=${programId} AND m.user_id='wrong-owner' AND m.status='approved' AND i.status='accepted' AND p.status='open'`,
    assertQuery(`SELECT count(*) FROM community_submissions s JOIN community_invites i ON i.id=s.invite_id WHERE i.program_id='${programId}'`,0,'WRONG_OWNER_DELIVERY'),
    sql`INSERT INTO community_submissions (invite_id,url,notes) SELECT i.id,'https://example.com/video','Teste versão' FROM community_invites i JOIN community_members m ON m.id=i.member_id JOIN community_programs p ON p.id=i.program_id WHERE i.program_id=${programId} AND m.user_id=${marker+'0'} AND m.status='approved' AND i.status='accepted' AND p.status='open' AND p.deadline>='2026-12-07'`,
    assertQuery(`SELECT count(*) FROM community_submissions s JOIN community_invites i ON i.id=s.invite_id WHERE i.program_id='${programId}'`,1,'DELIVERY'),
    sql`UPDATE community_programs SET brief='Alteração proibida' WHERE id=${programId} AND status='draft'`,
    assertQuery(`SELECT count(*) FROM community_programs WHERE id='${programId}' AND brief='Briefing de teste'`,1,'PRESERVED_TERMS'),
    sql`UPDATE community_members SET share_consent=false WHERE id=${memberId}`,
    assertQuery(`SELECT count(*) FROM community_members WHERE id IN ('${memberId}','${pendingId}','${busyId}') AND status='approved' AND availability='available' AND share_consent=true`,0,'SHARING_CONSENT'),
    sql`UPDATE community_programs SET status='closed' WHERE id=${programId}`,
    sql`INSERT INTO community_submissions (invite_id,url,notes) SELECT i.id,'https://example.com/late','Envio após encerramento' FROM community_invites i JOIN community_programs p ON p.id=i.program_id WHERE i.program_id=${programId} AND p.status='open'`,
    assertQuery(`SELECT count(*) FROM community_submissions s JOIN community_invites i ON i.id=s.invite_id WHERE i.program_id='${programId}'`,1,'CLOSED_DELIVERY'),
    sql`INSERT INTO community_questions (member_id,body) VALUES (${memberId},'Dúvida de teste para excluir')`,
    sql`INSERT INTO community_lesson_progress (member_id,lesson_id) VALUES (${memberId},'primeiros-passos')`,
    sql`DELETE FROM community_members WHERE id=${memberId}`,
    assertQuery(`SELECT count(*) FROM community_invites WHERE member_id='${memberId}'`,0,'CASCADE_INVITES'),
    assertQuery(`SELECT count(*) FROM community_list_members WHERE member_id='${memberId}'`,0,'CASCADE_LISTS'),
    assertQuery(`SELECT count(*) FROM community_questions WHERE member_id='${memberId}'`,0,'CASCADE_QUESTIONS'),
    assertQuery(`SELECT count(*) FROM community_lesson_progress WHERE member_id='${memberId}'`,0,'CASCADE_PROGRESS'),
    sql`SELECT 1/0`,
  ])
  throw new Error('A transação deveria ter sido revertida.')
} catch(error) { if (!String(error).includes('division by zero')) throw error }
const [remaining] = await sql`SELECT count(*)::int AS total FROM community_lists WHERE id=${listId}`
if (remaining.total) throw new Error('Fixtures não foram revertidas.')
console.log('Comunidade: elegibilidade, duplicação, propriedade, entrega, condições, consentimento e exclusão validados; fixtures revertidas.')
