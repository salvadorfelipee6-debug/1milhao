export const JOURNEY_KEY = '1m-journey-v1'
export const JOURNEY_LEVELS = [
  { id: 'iniciante', label: 'Estou começando', goal: 'Termine com seu primeiro vídeo.', description: 'Você ainda procura uma ideia, um roteiro e segurança para gravar.', steps: [
    { id: 'ideia', title: 'Escolha uma ideia que você consegue mostrar', detail: 'Defina para quem você cria e uma dúvida que sabe responder. Use algo que já tem.', href: '/ferramentas?etapa=ideias', action: 'Escolher minha ideia', evidence: 'Tenho uma ideia e sei para quem ela serve.' },
    { id: 'roteiro', title: 'Escreva o que falar e o que mostrar', detail: 'Monte uma abertura, uma demonstração e um convite para uma ação. Leia em voz alta.', href: '/ferramentas?etapa=roteiro', action: 'Montar meu roteiro', evidence: 'Meu roteiro tem fala e cenas que consigo gravar.' },
    { id: 'gravacao', title: 'Grave uma primeira versão', detail: 'Teste luz e áudio. Grave uma fala e duas imagens de apoio. Você pode começar sem aparecer.', href: '/ferramentas?etapa=gravar', action: 'Ensaiar e gravar', evidence: 'Gravei uma versão que consigo assistir do começo ao fim.' },
    { id: 'revisao', title: 'Revise antes de mostrar', detail: 'Confira legenda, som e enquadramento. Se for um exemplo sem parceria, deixe isso claro.', href: '/ferramentas?etapa=revisar', action: 'Revisar meu vídeo', evidence: 'Revisei o arquivo final, inclusive sem som.' },
    { id: 'pagina', title: 'Crie um lugar para apresentar seu trabalho', detail: 'Monte sua página gratuita com apresentação e links. Publique quando estiver pronto; não há mínimo de seguidores.', href: '/criar', action: 'Montar minha página', evidence: 'Minha página está publicada e meus links abrem.' },
  ] },
  { id: 'intermediario', label: 'Já crio conteúdo', goal: 'Monte um portfólio e faça um teste.', description: 'Você já grava e quer melhorar a consistência e apresentar seu trabalho.', steps: [
    { id: 'portfolio', title: 'Escolha três exemplos com habilidades diferentes', detail: 'Reúna uma demonstração, uma rotina e uma resposta a dúvida. Identifique trabalhos autorais e sua participação.', href: '/aprender/tiktok-ugc/portfolio', action: 'Organizar meu portfólio', evidence: 'Tenho três exemplos com contexto e links acessíveis.' },
    { id: 'referencias', title: 'Estude a construção de uma boa sequência', detail: 'Observe abertura, hierarquia, demonstração e ação final. Anote uma decisão para testar no seu próximo conteúdo.', href: '/referencias/stories', action: 'Explorar referências de Stories', evidence: 'Escolhi uma técnica e escrevi como vou adaptá-la.' },
    { id: 'teste', title: 'Teste duas aberturas para a mesma ideia', detail: 'Mude uma variável. Compare na mesma rede e após o mesmo intervalo. Registre os números disponíveis na sua conta.', href: '/ferramentas?etapa=testes', action: 'Registrar meu teste', evidence: 'Registrei duas versões comparáveis e um aprendizado.' },
    { id: 'apresentacao', title: 'Prepare uma apresentação para uma marca', detail: 'Escreva uma proposta específica com seu portfólio e uma ideia. As ferramentas ajudam a redigir; o envio fica com você.', href: '/ferramentas?etapa=marca', action: 'Preparar minha apresentação', evidence: 'Minha mensagem tem uma ideia concreta e um link de portfólio.' },
    { id: 'comunidade', title: 'Apresente seu perfil à comunidade', detail: 'A inscrição é gratuita, a partir de 18 anos, e passa por análise. Convites dependem de projetos compatíveis.', href: '/comunidade/participar', action: 'Conhecer a inscrição', evidence: 'Revisei os critérios e decidi se quero me inscrever agora.' },
  ] },
  { id: 'profissional', label: 'Já trabalho com marcas', goal: 'Organize uma entrega com escopo claro.', description: 'Você quer cuidar de proposta, direitos, revisão e continuidade dos projetos.', steps: [
    { id: 'briefing', title: 'Transforme o briefing em uma lista de entregas', detail: 'Confirme objetivo, formatos, prazo, revisões, envio de produto e responsáveis. Tire dúvidas antes de aceitar.', href: '/aprender/tiktok-ugc/briefing', action: 'Conferir o briefing', evidence: 'Tenho escopo, prazo e responsáveis definidos.' },
    { id: 'orcamento', title: 'Orce o trabalho e combine o uso', detail: 'Separe produção, anúncios, exclusividade, prazo de uso e arquivos brutos. Combine valor e pagamento por escrito.', href: '/aprender/tiktok-ugc/preco-e-direitos', action: 'Preparar meu orçamento', evidence: 'Minha proposta descreve preço, pagamento, revisões e direitos.' },
    { id: 'entrega', title: 'Revise e envie a versão combinada', detail: 'Use nomes de versão, confira o link sem sua conta e registre o aceite. O kit tem briefing, proposta e checklist.', href: '/ugc/materiais', action: 'Abrir modelos de entrega', evidence: 'Revisei o arquivo e registrei envio ou aprovação, quando houver projeto.' },
    { id: 'resultados', title: 'Registre o que o projeto ensinou', detail: 'Peça somente dados que a marca possa compartilhar. Diferencie visualizações, cliques e vendas; não atribua um resultado sem evidência.', href: '/aprender/tiktok-ugc/metricas', action: 'Revisar minhas métricas', evidence: 'Registrei o aprendizado e identifiquei quais dados estão disponíveis.' },
    { id: 'continuidade', title: 'Prepare o próximo ciclo', detail: 'Atualize seus exemplos autorizados, planeje o próximo conteúdo e veja os briefings publicados. A disponibilidade de campanhas varia.', href: '/campanhas', action: 'Ver campanhas publicadas', evidence: 'Tenho uma melhoria e uma próxima ação no meu calendário.' },
  ] },
] as const
export type JourneyLevel = typeof JOURNEY_LEVELS[number]['id']
export type JourneyProgress = { version: 1; level: JourneyLevel | null; completed: string[] }
export const journeyIds: string[] = JOURNEY_LEVELS.flatMap(level => level.steps.map(step => `${level.id}:${step.id}`))
export function emptyJourney(): JourneyProgress { return { version: 1, level: null, completed: [] } }
export function parseJourney(raw: string): JourneyProgress {
  if (raw.length > 32768) throw new Error('Use um backup de até 32 KB.')
  const data: unknown = JSON.parse(raw)
  if (!data || typeof data !== 'object') throw new Error('Backup de jornada inválido.')
  const value = data as Record<string, unknown>
  if (value.version !== 1 || !(value.level === null || JOURNEY_LEVELS.some(level => level.id === value.level)) || !Array.isArray(value.completed) || value.completed.length > journeyIds.length || value.completed.some(id => typeof id !== 'string' || !journeyIds.includes(id))) throw new Error('Este arquivo não é um backup compatível da jornada 1M.')
  return { version: 1, level: value.level as JourneyLevel | null, completed: [...new Set(value.completed as string[])] }
}
export function getJourneyNext(progress: JourneyProgress) {
  const level = JOURNEY_LEVELS.find(item => item.id === progress.level)
  if (!level) return null
  return level.steps.find(step => !progress.completed.includes(`${level.id}:${step.id}`)) ?? null
}
