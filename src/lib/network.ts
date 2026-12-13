import type { UgcPortfolioItem, UgcRateCardItem, CustomLink } from '@/types'

export function readArray<T>(value: string | null | undefined): T[] {
  try { const data: unknown = JSON.parse(value || '[]'); return Array.isArray(data) ? data : [] } catch { return [] }
}

export function safeHttps(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password } catch { return false }
}

export function portfolioItems(value: string | null | undefined) {
  return readArray<UgcPortfolioItem>(value).filter(item => item && typeof item.label === 'string' && safeHttps(item.url)).slice(0, 6)
}

export function rateItems(value: string | null | undefined) {
  return readArray<UgcRateCardItem>(value).filter(item => item && typeof item.deliverable === 'string' && typeof item.price === 'string').slice(0, 6)
}

export function profileLinks(value: string | null | undefined) {
  return readArray<CustomLink>(value).filter(item => item && typeof item.label === 'string' && safeHttps(item.url)).slice(0, 6)
}

export const applicationStatus: Record<string, string> = { submitted: 'Candidatura recebida', shortlisted: 'Em conversa', declined: 'Não selecionada' }
export const deliveryStatus: Record<string, string> = { submitted: 'Aguardando revisão', changes: 'Ajustes pedidos', approved: 'Aprovada' }

export function brazilDate(value: string | Date) {
  const date = typeof value === 'string' && value.length === 10 ? new Date(`${value}T12:00:00Z`) : new Date(value)
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', timeZone: 'America/Sao_Paulo' }).format(date)
}

export const campaignGoals = [
  { id: 'conteudo', title: 'Quero vídeos para a marca', short: 'Conteúdo', description: 'Creators produzem. Sua marca usa o material nos canais combinados.', titleExample: 'Vídeos de demonstração para nosso produto', descriptionExample: 'Queremos apresentar nosso produto com vídeos claros e naturais. Procuramos creators que mostrem como ele é usado no dia a dia e expliquem sua experiência. Descreva aqui o produto, o público e o resultado que espera comunicar.', deliveryExample: 'Defina quantidade de vídeos, duração, formato vertical ou horizontal e se precisa dos arquivos originais.', rightsExample: 'Defina os canais, o período de uso e se inclui anúncios pagos. Combine separadamente uso da imagem e exclusividade.' },
  { id: 'divulgacao', title: 'Quero divulgação', short: 'Divulgação', description: 'Influenciadores apresentam sua marca para o próprio público.', titleExample: 'Parceria de divulgação nas redes sociais', descriptionExample: 'Queremos apresentar nossa marca ao público do influenciador. Procuramos perfis com conteúdo relacionado ao nosso segmento. Descreva a campanha, o público e o tipo de experiência que será oferecida.', deliveryExample: 'Defina redes, quantidade de publicações, formatos, datas, marcações e como o resultado será apresentado.', rightsExample: 'Defina o tempo de permanência das publicações, autorização para repostagem e se haverá impulsionamento. Combine identificação de publicidade.' },
  { id: 'parceiros', title: 'Quero parceiros de vendas', short: 'Parceiros', description: 'Alinhe a divulgação, a comissão e a forma de acompanhar vendas.', titleExample: 'Programa de parceiros para divulgar nosso produto', descriptionExample: 'Queremos conhecer parceiros para apresentar nosso produto e participar de um programa de vendas. Descreva os critérios de participação, a operação da marca e como cada parceiro acompanhará seus resultados.', deliveryExample: 'Defina as atividades esperadas, o canal de venda, a duração da parceria e se haverá envio de amostras.', rightsExample: 'Defina uso dos conteúdos, regras do programa e responsabilidade pelo rastreio. Registre comissão, base de cálculo, devoluções, prazo e forma de pagamento no acordo.' },
] as const
