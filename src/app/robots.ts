import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'https://1milhao-sigma.vercel.app'
  return {
    rules: {
      userAgent: '*', allow: '/',
      disallow: ['/api/', '/administracao', '/painel', '/propostas', '/meu-painel', '/meu-perfil', '/minhas-candidaturas', '/conversas/', '/entregas/', '/conteudos', '/marcas/painel', '/comunidade/painel', '/comunidade/aprender', '/comunidade/mural', '/comunidade/oportunidades/', '/comprar/sucesso', '/exemplos/'],
    },
    sitemap: `${base}/sitemap.xml`,
  }
}
