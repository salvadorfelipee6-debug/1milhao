export type Audience = 'creator' | 'brand'
export type NavigationLink = { href: string, label: string, description?: string }

export const audienceNavigation = {
  creator: {
    label: 'Creator', landing: '/creators', panel: '/painel', start: '/criar', action: 'Garantir meu link na bio', mobileAction: 'Link na bio',
    links: [
      { href: '/creators#sua-pagina', label: 'Página, portfólio e mídia kit', description: 'Seu trabalho reunido em um endereço gratuito.' },
      { href: '/comecar', label: 'Por onde começar', description: 'Um próximo passo para o momento em que você está.' },
      { href: '/campanhas', label: 'Encontrar parcerias', description: 'Conheça as condições e envie sua candidatura.' },
      { href: '/comunidade', label: 'Comunidade', description: 'Prepare seu trabalho e acompanhe os convites.' },
      { href: '/painel', label: 'Meu painel', description: 'Página, propostas, projetos e entregas.' },
    ],
  },
  brand: {
    label: 'Empresa', landing: '/marcas', panel: '/marcas/painel', start: '/marcas/painel?aba=nova', action: 'Começar meu projeto', mobileAction: 'Criar campanha',
    links: [
      { href: '/marcas#encontrar', label: 'Encontrar creators', description: 'Explore perfis, trabalhos e mídia kits.' },
      { href: '/marcas/painel?aba=nova', label: 'Criar uma campanha', description: 'Defina objetivo, entregas, prazo e condições.' },
      { href: '/marcas/painel?aba=parceiros', label: 'Creators salvos', description: 'Reúna quem combina com a sua empresa.' },
      { href: '/propostas?visao=marca', label: 'Propostas diretas', description: 'Acompanhe seus convites e as respostas.' },
      { href: '/marcas/painel', label: 'Painel da empresa', description: 'Candidaturas, conversas, entregas e aprovação.' },
    ],
  },
} satisfies Record<Audience, { label: string, landing: string, panel: string, start: string, action: string, mobileAction: string, links: NavigationLink[] }>

export function routeAudience(pathname: string): Audience | null {
  if (pathname === '/marcas' || pathname.startsWith('/marcas/')) return 'brand'
  const creatorRoutes = ['/creators', '/criar', '/painel', '/meu-perfil', '/meu-painel', '/minhas-candidaturas', '/comunidade', '/comecar', '/aprender', '/ugc']
  return creatorRoutes.some(path => pathname === path || pathname.startsWith(`${path}/`)) ? 'creator' : null
}
