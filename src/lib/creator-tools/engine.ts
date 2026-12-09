import { z } from 'zod'

export const STEPS = [
  { id: 'plano', label: 'Por onde começar', description: 'Um passo possível de cada vez.' },
  { id: 'ideias', label: 'O que postar', description: 'Transforme seu assunto em ideias.' },
  { id: 'roteiro', label: 'Montar meu roteiro', description: 'Saiba o que falar e o que mostrar.' },
  { id: 'gravar', label: 'Ensaiar e gravar', description: 'Leia seu texto e grave com a câmera.' },
  { id: 'revisar', label: 'Antes de publicar', description: 'Confira o vídeo e prepare a legenda.' },
  { id: 'testes', label: 'Melhorar meu vídeo', description: 'Mude o começo e compare seus números.' },
  { id: 'marca', label: 'Falar com uma marca', description: 'Apresente uma ideia, mesmo começando.' },
] as const
export type ToolStep = typeof STEPS[number]['id']
export function validStep(value?: string): ToolStep { return STEPS.find(s => s.id === value)?.id ?? 'plano' }

export const draftSchema = z.object({
  name: z.string().max(60), topic: z.string().max(120), audience: z.string().max(160),
  level: z.enum(['comecando', 'melhorando']), subject: z.string().max(180),
  product: z.string().max(120), problem: z.string().max(300), demonstration: z.string().max(600),
  observation: z.string().max(400), action: z.enum(['salvar', 'comentar', 'perfil', 'produto']),
  seconds: z.union([z.literal(30), z.literal(45), z.literal(60)]),
  selectedHook: z.number().int().min(0).max(11), script: z.string().max(10000),
  brand: z.string().max(80), portfolio: z.string().max(500),
})
export type CreatorDraft = z.infer<typeof draftSchema>
const optionalCount = z.preprocess(v => v === '' || v == null ? undefined : v, z.coerce.number().int().min(0).max(1_000_000_000).optional())
export const resultInputSchema = z.object({
  title: z.string().trim().min(2).max(120), opening: z.string().trim().min(2).max(400),
  platform: z.enum(['Instagram', 'TikTok', 'YouTube']),
  hours: z.coerce.number().int().min(1).max(720),
  views: z.coerce.number().int().min(0).max(1_000_000_000), continued: optionalCount,
}).superRefine((v, ctx) => {
  if (v.continued != null && v.continued > v.views) ctx.addIssue({ code: 'custom', path: ['continued'], message: 'Quem continuou assistindo não pode superar as visualizações informadas.' })
})
const resultSchema = z.object({
  id: z.string().min(1).max(80), title: z.string().min(2).max(120), opening: z.string().min(2).max(400),
  platform: z.enum(['Instagram', 'TikTok', 'YouTube']), hours: z.number().int().min(1).max(720),
  views: z.number().int().min(0).max(1_000_000_000), continued: z.number().int().min(0).max(1_000_000_000).optional(),
  createdAt: z.string().datetime(),
}).refine(v => v.continued == null || v.continued <= v.views)
export type VideoResult = z.infer<typeof resultSchema>
export const workspaceSchema = z.object({
  version: z.literal(1), draft: draftSchema,
  completed: z.array(z.number().int().min(0).max(6)).max(7),
  checks: z.array(z.number().int().min(0).max(7)).max(8),
  ideas: z.array(z.string().min(1).max(800)).max(30),
  scripts: z.array(z.object({ id: z.string().min(1).max(80), title: z.string().min(1).max(180), text: z.string().min(1).max(10000), createdAt: z.string().datetime() })).max(30),
  results: z.array(resultSchema).max(50),
})
export type CreatorWorkspace = z.infer<typeof workspaceSchema>
export const STORAGE_KEY = '1m-creator-studio-v1'
export function emptyWorkspace(): CreatorWorkspace {
  return { version: 1, draft: { name: '', topic: '', audience: '', level: 'comecando', subject: '', product: '', problem: '', demonstration: '', observation: '', action: 'salvar', seconds: 30, selectedHook: 0, script: '', brand: '', portfolio: '' }, completed: [], checks: [], ideas: [], scripts: [], results: [] }
}
export function parseBackup(raw: string): CreatorWorkspace {
  if (raw.length > 1_000_000) throw new Error('O arquivo deve ter até 1 MB.')
  const parsed = workspaceSchema.parse(JSON.parse(raw))
  return { ...parsed, completed: [...new Set(parsed.completed)], checks: [...new Set(parsed.checks)], ideas: [...new Set(parsed.ideas)] }
}
export function makeId() { return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}` }
export const EXAMPLE_DRAFT: CreatorDraft = { ...emptyWorkspace().draft, name: 'Ana', topic: 'receitas fáceis', audience: 'quem mora sozinho', subject: 'macarrão em uma panela', problem: 'cozinhar sem sujar um monte de louça', demonstration: 'coloco os ingredientes na mesma panela e mostro o ponto do macarrão', observation: 'no fim, tenho só uma panela para lavar', product: '', action: 'salvar' }

export function contentIdeas(d: CreatorDraft) {
  const topic = d.topic.trim() || 'seu assunto'
  const audience = d.audience.trim() || 'quem está começando'
  return [
    { title: `Uma dica de ${topic} que dá para testar hoje`, format: 'Demonstração', shot: `Mostre uma ação do começo ao fim. Explique por que ela ajuda ${audience}.` },
    { title: `Uma dúvida de ${audience} sobre ${topic}`, format: 'Pergunta e resposta', shot: 'Diga a pergunta na primeira frase. Responda com um exemplo que você conhece.' },
    { title: `O que eu gostaria de saber quando comecei em ${topic}`, format: 'Experiência pessoal', shot: 'Escolha um aprendizado verdadeiro. Mostre como você faz hoje.' },
    { title: `Como é meu processo com ${topic}`, format: 'Bastidor', shot: 'Grave preparação, execução e resultado. Pode começar mostrando só suas mãos.' },
    { title: `Dois jeitos de fazer a mesma coisa em ${topic}`, format: 'Comparação', shot: 'Use a mesma situação para comparar. Explique quando cada jeito faz sentido.' },
    { title: `Meu checklist de ${topic}`, format: 'Lista curta', shot: 'Escolha três cuidados que você realmente segue. Mostre um exemplo de cada.' },
    { title: `Um teste de ${topic}, sem esconder o que deu errado`, format: 'Teste real', shot: 'Diga o que vai testar. Grave o processo e conte o que observou, mesmo sem um final perfeito.' },
    { title: `${topic}: o que mudou depois que pratiquei`, format: 'Aprendizado', shot: 'Compare duas tentativas suas. Fale do que melhorou e do que ainda quer ajustar.' },
    { title: `Um exemplo de ${topic} feito para ${audience}`, format: 'Passo a passo', shot: 'Escolha uma tarefa pequena. Grave em três partes: preparar, fazer e conferir.' },
  ]
}
export function openings(d: CreatorDraft) {
  const subject = d.subject.trim() || d.topic.trim() || 'essa ideia'
  const problem = d.problem.trim() || 'resolver essa dificuldade'
  const audience = d.audience.trim() || 'quem está começando'
  return [
    { angle: 'Mostrar primeiro', text: `Olha como eu faço ${subject}.` },
    { angle: 'Uma dúvida', text: `Você também quer ${problem}?` },
    { angle: 'Para quem é', text: `Esse exemplo é para ${audience}.` },
    { angle: 'Direto ao ponto', text: `Vou mostrar ${subject}, do começo ao fim.` },
    { angle: 'Teste de verdade', text: `Hoje eu vou testar ${subject}. Vamos ver como fica?` },
    { angle: 'Bastidor', text: `É assim que eu preparo ${subject}.` },
    { angle: 'Convite', text: `Vem fazer ${subject} comigo.` },
    { angle: 'Foco na dificuldade', text: `Uma ideia para quem quer ${problem}.` },
    { angle: 'Explicar com exemplo', text: `Em vez de só explicar, vou te mostrar ${subject}.` },
    { angle: 'Detalhe', text: `Repara nesse detalhe enquanto eu mostro ${subject}.` },
    { angle: 'Primeira tentativa', text: `Quer começar com ${subject}? Vamos por partes.` },
    { angle: 'Guardar para depois', text: `Salva esse passo a passo de ${subject} para testar depois.` },
  ]
}
export const ENDINGS = { salvar: 'Salva para testar depois.', comentar: 'Me conta nos comentários o que você quer ver no próximo vídeo.', perfil: 'No meu perfil tem mais exemplos como esse.', produto: 'Confira as informações do produto no link que acompanha o vídeo.' }
export function buildScript(d: CreatorDraft) {
  return [openings(d)[d.selectedHook]?.text ?? openings(d)[0]!.text, `A ideia é ${d.problem.trim().replace(/[.!?]+$/, '')}.`, d.product.trim() ? `Neste exemplo, uso ${d.product.trim().replace(/[.!?]+$/, '')}.` : '', d.demonstration.trim().replace(/^\p{Ll}/u, letter => letter.toUpperCase()), d.observation.trim() ? `O que eu observei: ${d.observation.trim().replace(/[.!?]+$/, '')}.` : '', ENDINGS[d.action]].filter(Boolean).join('\n\n')
}
export function shotList(d: CreatorDraft) {
  const middle = d.seconds - 6
  return [
    { time: '0–3s', title: 'Começo', instruction: 'Mostre o assunto ou fale a abertura escolhida. Vá direto ao que a pessoa vai ver.' },
    { time: `3–${Math.round(middle*.35)}s`, title: 'Situação', instruction: `Explique a dificuldade: ${d.problem.trim() || 'o que você vai resolver ou mostrar'}.` },
    { time: `${Math.round(middle*.35)}–${middle}s`, title: 'Demonstração', instruction: d.demonstration.trim() || 'Mostre suas mãos, a tela ou você fazendo a tarefa. Grave um detalhe de perto.' },
    { time: `${middle}–${d.seconds}s`, title: 'Fechamento', instruction: ENDINGS[d.action] },
  ]
}
export function readingSeconds(text: string) { return Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 2.3) }
export function buildCaption(d: CreatorDraft) { return [d.subject.trim() || d.topic.trim(), d.observation.trim(), ENDINGS[d.action]].filter(Boolean).join('\n\n') }
export function brandMessage(d: CreatorDraft) {
  return `Olá, equipe ${d.brand.trim() || 'da marca'}!\n\nSou ${d.name.trim() || '[seu nome]'} e crio conteúdo sobre ${d.topic.trim() || '[seu assunto]'} para ${d.audience.trim() || '[seu público]'}.\n\nPensei em um vídeo sobre ${d.subject.trim() || '[sua ideia para a marca]'}. A proposta é mostrar ${d.demonstration.trim() || '[o que você vai demonstrar]'}.\n\n${d.portfolio.trim() ? `Você pode ver exemplos do meu trabalho aqui: ${d.portfolio.trim()}` : 'Posso enviar um exemplo do meu trabalho para vocês conhecerem meu estilo.'}\n\nVocês estão abertos a conversar sobre essa ideia? Podemos combinar entregas, prazo e valor antes de começar.`
}
export function aiBrief(d: CreatorDraft) {
  return `Me ajude a melhorar um roteiro de vídeo curto em português brasileiro. Fale de um jeito simples e natural.\n\nAssunto: ${d.subject || d.topic}\nPara quem: ${d.audience}\nProduto: ${d.product || 'Não informado'}\nO que quero mostrar: ${d.demonstration}\nMinha experiência real: ${d.observation || 'Ainda não informada; não invente resultados.'}\nDuração desejada: ${d.seconds} segundos\n\nCrie 3 aberturas diferentes e uma lista do que filmar. Use só os fatos acima. Não invente depoimentos, vendas, resultados ou características de produto. Se faltar informação, faça uma pergunta. Quero um texto que eu consiga falar com minhas próprias palavras.`
}
export const PRE_PUBLISH = [
  'Dá para entender o assunto logo no começo.', 'O áudio está claro e a imagem tem luz suficiente.',
  'Mostrei o que expliquei, sem prometer algo que não testei.', 'Conferi a legenda e os nomes que aparecem na tela.',
  'Usei imagens e sons que posso publicar.', 'Se é publicidade ou parceria, deixei isso identificado.',
  'A chamada final combina com o que mostrei.', 'Assisti ao vídeo inteiro antes de publicar.',
]
export function firstSteps(d: CreatorDraft) {
  return [
    { title: 'Escolha um assunto e uma pessoa para ajudar', text: d.topic ? `Seu ponto de partida é ${d.topic}. Pense em uma dúvida de ${d.audience || 'quem você quer alcançar'}.` : 'Pode ser algo que você já faz, estuda ou está aprendendo. Não precisa se apresentar como especialista.', tool: 'plano' as ToolStep },
    { title: 'Escolha uma ideia pequena', text: 'Uma resposta, uma dica ou uma demonstração. Seu primeiro vídeo não precisa contar tudo o que você sabe.', tool: 'ideias' as ToolStep },
    { title: 'Escreva o que vai falar e mostrar', text: 'Monte uma abertura, uma demonstração e um fechamento. Use palavras que você falaria numa conversa.', tool: 'roteiro' as ToolStep },
    { title: 'Grave uma primeira versão', text: 'Limpe a lente, apoie o celular e procure um lugar com luz e pouco barulho. Pode mostrar só suas mãos.', tool: 'gravar' as ToolStep },
    { title: 'Assista e confira o combinado', text: 'Veja se dá para entender sem você explicar por fora. Corrija uma coisa por vez.', tool: 'revisar' as ToolStep },
    { title: 'Publique no seu ritmo', text: 'Use o aplicativo da rede. Se preferir ensaiar o processo, o YouTube permite um teste privado ou não listado.', tool: 'revisar' as ToolStep },
    { title: 'Anote e escolha uma melhoria', text: 'Compare tentativas suas depois do mesmo tempo. No próximo vídeo, teste outra abertura ou mostre o exemplo mais cedo.', tool: 'testes' as ToolStep },
  ]
}
export function continuationRate(r: Pick<VideoResult, 'views' | 'continued'>) { return r.views > 0 && r.continued != null ? r.continued / r.views * 100 : null }
export function compareResults(a: VideoResult, b: VideoResult) {
  if (a.platform !== b.platform || a.hours !== b.hours) return 'Para uma comparação útil, escolha a mesma rede e o mesmo tempo depois da publicação.'
  const ar = continuationRate(a), br = continuationRate(b)
  if (ar != null && br != null) {
    if (Math.abs(ar-br) < 0.05) return 'As duas versões tiveram a mesma proporção de pessoas continuando. Teste uma nova abertura e observe outra rodada.'
    const best = ar > br ? a : b
    return `Em “${best.title}”, ${Math.max(ar,br).toLocaleString('pt-BR',{maximumFractionDigits:1})}% das visualizações passaram dos primeiros 3 segundos. É a maior porcentagem das duas tentativas. Outras coisas também podem ter influenciado o resultado; repita o teste antes de tirar uma conclusão.`
  }
  if (a.views === b.views) return 'As duas versões tiveram o mesmo número de visualizações no período informado.'
  return `“${a.views > b.views ? a.title : b.title}” teve mais visualizações nesse período. Se a rede mostrar quem continuou assistindo, registre esse dado para entender melhor a abertura.`
}
