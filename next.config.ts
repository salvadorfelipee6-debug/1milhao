import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.r2.cloudflarestorage.com' },
      { protocol: 'https', hostname: '**.cloudflare.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      ...['/painel', '/propostas', '/meu-painel', '/meu-perfil', '/marcas/painel', '/marcas/painel/:path*', '/minhas-candidaturas', '/conversas/:path*', '/entregas/:path*', '/conteudos', '/conteudos/:path*', '/administracao', '/administracao/:path*', '/comunidade/:path*'].map(source => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'private, no-store' }],
      })),
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: process.env.NEXT_PUBLIC_APP_URL ?? '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
        ],
      },
    ]
  },
}

export default nextConfig
