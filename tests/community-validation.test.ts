import { test } from 'node:test'
import assert from 'node:assert/strict'
import { membershipInput, parseMembershipForm, programInput, httpsUrl, validDate, csvCell, isReadyForInvite, submissionInput } from '../src/lib/community/validation'
import { safeReturnPath } from '../src/lib/community/redirect'

const member = { displayName:'Maria Criadora', phone:'(47) 99999-9999', city:'Brusque',state:'SC',bio:'Crio vídeos de demonstração de produtos para casa e decoração.',instagramUrl:'',tiktokUrl:'https://www.tiktok.com/@criadora',youtubeUrl:'',portfolioUrl:'',niches:['casa'],formats:['ugc'],platforms:['tiktok'],followers:0,experience:'beginner',availability:'available',weeklyHours:3,contactConsent:false,shareConsent:false,adult:true,terms:true }
const program = { title:'Conteúdo de produto',brandName:'Marca de teste',description:'Demonstração de produtos para casa com experiência real.',brief:'Um vídeo curto demonstrando o produto, sem afirmações não verificadas.',compensation:'10% sobre vendas válidas conforme o painel da marca.',paymentTerms:'Pagamento pela marca até o dia 20 após a validação das vendas.',samplePolicy:'Amostra sem cobrança, frete pago pela marca após confirmação.',usageRights:'Uso orgânico por 30 dias. Mídia paga não autorizada.',productUrl:'https://example.com/produto',affiliateUrl:'',deadline:'2099-12-31',niches:['casa'],platforms:['tiktok'] }

test('comunidade aceita iniciante sem seguidores e sem autorizações opcionais', () => {
  const parsed = membershipInput.parse(member)
  assert.equal(parsed.phone,'47999999999')
  assert.equal(parsed.followers,0)
  assert.equal(parsed.shareConsent,false)
  assert.equal(membershipInput.safeParse({...member,adult:false}).success,false)
  assert.equal(membershipInput.safeParse({...member,terms:false}).success,false)
  assert.equal(membershipInput.safeParse({...member,tiktokUrl:''}).success,false)
})
test('inscrição rejeita opções herdadas, links falsos e valores fora dos limites sem lançar exceção', () => {
  for (const invalid of [{niches:['constructor']},{formats:['__proto__']},{platforms:[]},{followers:-1},{weeklyHours:0},{tiktokUrl:'não é um link'},{instagramUrl:'https://instagram.com.evil.example/me'}]) assert.equal(membershipInput.safeParse({...member,...invalid}).success,false)
  const form = new FormData()
  for (const [key,value] of Object.entries(member)) { if (Array.isArray(value)) value.forEach(v => form.append(key,v)); else form.set(key,typeof value === 'boolean' ? (value ? 'on' : '') : String(value)) }
  const parsed = parseMembershipForm(form)
  assert.equal(parsed.success,true)
  if (parsed.success) assert.equal(parsed.data.contactConsent,false)
})
test('briefing exige todas as condições e uma data de calendário real', () => {
  assert.equal(programInput.safeParse(program).success,true)
  for (const invalid of [{paymentTerms:''},{usageRights:''},{samplePolicy:''},{compensation:''},{deadline:'2026-02-30'},{deadline:'31/12/2026'}]) assert.equal(programInput.safeParse({...program,...invalid}).success,false)
  assert.equal(validDate('2028-02-29'),true)
  assert.equal(validDate('2027-02-29'),false)
})
test('links não aceitam execução, credenciais ou HTTP', () => {
  for (const invalid of ['javascript:alert(1)','http://example.com','https://user:pass@example.com','https://127.0.0.1','https://localhost','https://192.168.1.1']) assert.equal(httpsUrl.safeParse(invalid).success,false)
  assert.equal(submissionInput.safeParse({inviteId:'7a009783-ef81-4c06-9386-df9e52d75408',url:'',notes:'Primeira versão'}).success,false)
})
test('CSV neutraliza fórmulas, escapa aspas e mantém cada dado em uma célula', () => {
  assert.equal(csvCell('=HYPERLINK("x")'),'"\'=HYPERLINK(""x"")"')
  assert.equal(csvCell('  +123'),'"\'  +123"')
  assert.equal(csvCell('Maria; Silva\nCreator'),'"Maria; Silva Creator"')
  assert.equal(csvCell(null),'""')
})
test('convite exige aprovação e disponibilidade; retorno de login permanece interno', () => {
  assert.equal(isReadyForInvite({status:'approved',availability:'available'}),true)
  for (const status of ['pending','withdrawn','paused','declined']) assert.equal(isReadyForInvite({status,availability:'available'}),false)
  assert.equal(isReadyForInvite({status:'approved',availability:'busy'}),false)
  assert.equal(safeReturnPath('/comunidade/participar'),'/comunidade/participar')
  assert.equal(safeReturnPath('/criar?step=2'),'/criar?step=2')
  for (const path of ['https://evil.example','//evil.example','/\\evil.example','/\nevil',undefined]) assert.equal(safeReturnPath(path),'/comunidade/painel')
})
