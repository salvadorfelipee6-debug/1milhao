import type { Metadata, Viewport } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { ptBR } from '@clerk/localizations'
import { Inter, Bebas_Neue, Archivo } from 'next/font/google'
import './globals.css'
import './brand.css'
import { SiteHeader } from '@/components/ui/SiteHeader'
import { Measurement } from '@/components/analytics/Measurement'

const bebasNeue = Bebas_Neue({
  weight:   '400',
  subsets:  ['latin'],
  variable: '--font-bebas',
  display:  'swap',
})

const inter = Inter({
  subsets:  ['latin'],
  variable: '--font-inter',
  display:  'swap',
})

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    template: '%s | 1 Milhão de Influencer',
    default:  '1 Milhão de Influencer — O mapa permanente dos influencers do Brasil',
  },
  description: 'Garanta seu link na bio grátis, prepare seus conteúdos e participe da comunidade de creators. No mapa 1M, o espaço é opcional: pagamento único, sem mensalidade.',
  openGraph: {
    type: 'website', locale: 'pt_BR', siteName: '1 Milhão de Influencer',
    title: '1 Milhão de Influencer — você cria, a gente conecta',
    description: 'Página gratuita, ferramentas para criar conteúdo e uma comunidade para aproximar creators e marcas.',
  },
  twitter: { card: 'summary', title: '1 Milhão de Influencer — você cria, a gente conecta', description: 'Garanta seu link na bio grátis e participe da comunidade de creators.' },
}

export const viewport: Viewport = {
  themeColor:   '#f6f7fb',
  colorScheme:  'light',
  width:        'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider localization={ptBR} appearance={{
      variables: { colorPrimary: '#2544d8', colorText: '#161b26', colorTextSecondary: '#586071', colorBackground: '#ffffff', colorInputBackground: '#ffffff', colorInputText: '#161b26', borderRadius: '0.5rem', fontFamily: 'var(--font-inter), sans-serif' },
      elements: {
        cardBox: { boxShadow: 'none' },
        card: { boxShadow: 'none', border: '1px solid #d5dbea', borderRadius: '12px' },
        headerTitle: { fontFamily: 'var(--font-archivo), sans-serif', fontSize: '22px', lineHeight: '1.25', letterSpacing: '-.025em', fontWeight: 650, textTransform: 'none' },
        formButtonPrimary: { backgroundImage: 'none', boxShadow: 'none', minHeight: '44px', fontSize: '14px' },
        socialButtonsBlockButton: { minHeight: '44px', borderRadius: '8px' },
        formFieldInput: { minHeight: '44px', borderRadius: '8px', borderColor: '#bdc7dd' },
      },
    }}>
      <html lang="pt-BR" className={`${bebasNeue.variable} ${inter.variable} ${archivo.variable}`}>
        <body className="antialiased">
          <SiteHeader />
          {children}
          <Measurement />
        </body>
      </html>
    </ClerkProvider>
  )
}
