// Temporary test identities use the Clerk development instance, never production authorization.
import { config } from 'dotenv'
import { createClerkClient } from '@clerk/backend'
import { neon } from '@neondatabase/serverless'
import { mkdir, readFile, writeFile, unlink } from 'node:fs/promises'
import { spawn } from 'node:child_process'
config({path:'.env.local',quiet:true})
if (!process.env.CLERK_SECRET_KEY?.startsWith('sk_test_')) throw new Error('QA exige a instância de desenvolvimento do Clerk.')
const clerk = createClerkClient({secretKey:process.env.CLERK_SECRET_KEY})
const file = new URL('../.impeccable/qa/auth.json',import.meta.url)
const command = process.argv[2]
if (command === 'setup') {
  await mkdir(new URL('../.impeccable/qa/',import.meta.url),{recursive:true})
  const users = [], marker = `communityqa${Date.now()}`
  for (const role of ['creator','admin','outsider']) {
    const user = await clerk.users.createUser({emailAddress:[`${marker}.${role}+clerk_test@example.com`],firstName:'Teste',lastName:role,skipPasswordRequirement:true,privateMetadata:{purpose:'community-qa',marker}})
    const record = {role,id:user.id}
    users.push(record)
    await writeFile(file,JSON.stringify({marker,users}))
    const ticket = await clerk.signInTokens.createSignInToken({userId:user.id,expiresInSeconds:3600})
    record.ticket = ticket.token
    await writeFile(file,JSON.stringify({marker,users}))
  }
  console.log('Três identidades temporárias de teste criadas. Credenciais mantidas somente em arquivo ignorado pelo Git.')
} else if (command === 'refresh' || command === 'reset') {
  const data = JSON.parse(await readFile(file,'utf8'))
  if (command === 'reset') {
    const sql = neon(process.env.DATABASE_URL)
    for (const {id} of data.users) await sql.transaction([sql`DELETE FROM community_members WHERE user_id=${id}`,sql`DELETE FROM community_programs WHERE created_by=${id}`,sql`DELETE FROM community_lists WHERE created_by=${id}`,sql`DELETE FROM community_posts WHERE created_by=${id}`,sql`DELETE FROM community_audit WHERE actor_id=${id}`])
  }
  for (const user of data.users) { user.ticket = (await clerk.signInTokens.createSignInToken({userId:user.id,expiresInSeconds:3600})).token }
  await writeFile(file,JSON.stringify(data))
  console.log('Tickets de QA renovados no arquivo local ignorado.')
} else if (command === 'seed-review') {
  const {users} = JSON.parse(await readFile(file,'utf8'))
  const creator = users.find(u=>u.role==='creator'), admin = users.find(u=>u.role==='admin')
  const sql = neon(process.env.DATABASE_URL)
  const [program] = await sql`SELECT id FROM community_programs WHERE created_by=${admin.id} ORDER BY created_at DESC LIMIT 1`
  const [list] = await sql`SELECT id FROM community_lists WHERE created_by=${admin.id} ORDER BY created_at DESC LIMIT 1`
  if (!program || !list) throw new Error('Execute o fluxo funcional antes da preparação de capturas.')
  const [member] = await sql`INSERT INTO community_members (user_id,display_name,email,phone,city,state,bio,tiktok_url,portfolio_url,niches,formats,platforms,experience,weekly_hours,terms_version,status,share_consent) VALUES (${creator.id},'Ana Creator QA','creator-qa@invalid.example','47999999999','Brusque','SC','Produzo vídeos de demonstração de produtos para casa com exemplos e testes reais.','https://www.tiktok.com/@creator_qa','https://example.com/portfolio','["casa"]','["ugc"]','["tiktok"]','beginner',3,'2026-12-07','approved',true) ON CONFLICT (user_id) DO UPDATE SET status='approved',share_consent=true RETURNING id`
  await sql`INSERT INTO community_list_members (list_id,member_id) VALUES (${list.id},${member.id}) ON CONFLICT DO NOTHING`
  const [invite] = await sql`INSERT INTO community_invites (program_id,member_id,status,invited_by,responded_at,affiliate_url,sample_stage,tracking_url,operational_notes) VALUES (${program.id},${member.id},'accepted',${admin.id},now(),'https://example.com/afiliado-qa','shipped','https://example.com/rastreio-qa','Amostra enviada; confira o recebimento antes de gravar.') ON CONFLICT (program_id,member_id) DO UPDATE SET status='accepted' RETURNING id`
  await sql`INSERT INTO community_submissions (invite_id,url,notes,status,feedback) VALUES (${invite.id},'https://example.com/conteudo-qa','Primeira versão para a revisão da equipe.','approved','Conteúdo aprovado. Publique conforme o briefing e identifique a parceria.')`
  await sql`INSERT INTO community_lesson_progress (member_id,lesson_id) VALUES (${member.id},'primeiros-passos') ON CONFLICT DO NOTHING`
  console.log('Fixtures temporárias de revisão visual preparadas; exclusão pelo comando cleanup.')
} else if (command === 'serve') {
  const {users} = JSON.parse(await readFile(file,'utf8'))
  const child = spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--port','3001'],{stdio:'inherit',env:{...process.env,ADMIN_CLERK_USER_IDS:users.find(u=>u.role==='admin').id}})
  child.on('exit',code=>process.exit(code ?? 1))
} else if (command === 'cleanup') {
  const {users} = JSON.parse(await readFile(file,'utf8'))
  const sql = neon(process.env.DATABASE_URL)
  for (const {id} of users) {
    await sql.transaction([
      sql`DELETE FROM community_members WHERE user_id=${id}`,
      sql`DELETE FROM community_programs WHERE created_by=${id}`,
      sql`DELETE FROM community_lists WHERE created_by=${id}`,
      sql`DELETE FROM community_posts WHERE created_by=${id}`,
      sql`DELETE FROM community_audit WHERE actor_id=${id}`,
    ])
    await clerk.users.deleteUser(id)
  }
  await unlink(file)
  console.log('Contas temporárias, registros e credenciais locais de QA excluídos.')
} else throw new Error('Use setup, refresh, reset, serve ou cleanup.')
