# 1 Milhão de Influencer

**Rede e painéis:** [REDE-1M-OPERACAO.md](REDE-1M-OPERACAO.md) descreve as entradas para creators/marcas, seleção de creators salva, portfólio ampliado, mídia kit, propostas diretas e o fluxo de campanha até aprovação. A área geral do creator é `/painel`; o editor de blocos pagos continua em `/meu-painel`.

Formação aberta de TikTok e UGC: `/aprender/tiktok-ugc`, 24 aulas originais com exercícios e progresso local; entrada em `/ugc`; kit gratuito em `/ugc/materiais`. Operação, custos e pacote de configuração Whop: `marketing/ugc/`. Para regenerar textos, aulas e ZIP público: `node scripts/build-creator-kit.mjs` (Node 24 e Python). O ZIP contém somente os oito arquivos públicos do kit. Não há criação automática de conta Whop, publicação de vagas ou contratação de creators.

Página gratuita, ferramentas de criação, comunidade de creators e mapa com espaços opcionais em pagamento único. Um bloco pode reunir vários pixels; um pixel não significa um usuário cadastrado.

**Lançamento:** veja [LANCAMENTO.md](LANCAMENTO.md) para entregas, impedimentos reais e verificação. O produto está publicado; pagamento, e-mail de produção, identidade de atendimento e credenciais ainda exigem as etapas registradas ali.

**Comunicação:** [posicionamento e voz](marketing/COMUNICACAO-E-POSICIONAMENTO.md), [pesquisa Fernando Miranda/Staage](marketing/pesquisa-influenciadores/COMUNICACAO-FERNANDO-STAAGE-2026-12-09.md), [conteúdos prontos](marketing/lancamento/CONTEUDOS.md) e [artes](marketing/lancamento/artes.html).

**Distribuição e vendas:** [plano central](marketing/PLANO-DE-MIDIA.md), [manual comercial e parcerias](marketing/VENDAS-E-PARCERIAS.md), [campanhas](marketing/operacao/CAMPANHAS.md), [calendário de 30 dias](marketing/operacao/CALENDARIO-30-DIAS.csv), [contas e publicação](marketing/operacao/CONTAS-E-PUBLICACAO.md) e [planilha de operação](marketing/operacao/LEIA-ME.md). Materiais preparados; contas, mensagens e campanhas não foram ativadas. O calendário anterior de 14 dias permanece como referência histórica.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16 (App Router + Turbopack) |
| Linguagem | TypeScript 5 |
| Estilo | Tailwind CSS |
| Banco | PostgreSQL via Neon (serverless) |
| ORM | Drizzle |
| Cache | Redis via Upstash |
| Auth | Clerk |
| Pagamento BR | Mercado Pago (Pix + cartão) |
| Pagamento Global | Stripe |
| Tempo real | Ably (WebSocket) |
| E-mail | Resend + React Email |
| Storage | Vercel Blob |
| Deploy | Vercel |

## Configuração local

### 1. Clone e instale

```bash
git clone https://github.com/salvadorfelipee6-debug/1milhao.git
cd 1milhao
npm install
```

### 2. Configure as variáveis de ambiente

```bash
cp .env.example .env.local
# Edite .env.local com suas chaves
```

Serviços utilizados (planos, limites e custos devem ser conferidos nas respectivas contas):

- **Neon** — banco Postgres: [neon.tech](https://neon.tech)
- **Clerk** — autenticação: [clerk.com](https://clerk.com)
- **Upstash** — Redis: [upstash.com](https://upstash.com)
- **Stripe** — pagamentos: [stripe.com](https://stripe.com)
- **Mercado Pago** — Pix: [mercadopago.com.br/developers](https://mercadopago.com.br/developers)
- **Ably** — WebSocket: [ably.com](https://ably.com)
- **Resend** — e-mail: [resend.com](https://resend.com)
- **Vercel Blob** — storage: conecte em Vercel dashboard → projeto → Storage

### 3. Crie as tabelas no banco

Em banco novo de desenvolvimento, crie o schema e aplique também as migrações SQL em `migrations/`, conforme os scripts `apply-*-migration.mjs`. Para o checkout, rode `node scripts/apply-checkout-migration.mjs`. Em banco existente/produção, use migrações revisadas; não execute `db:push` para aceitar remoção de constraints ou dados. A exclusão de áreas sobrepostas é SQL nativo e precisa ser preservada.

```bash
npm run db:push
```

### 4. Rode localmente

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### 5. Teste os webhooks localmente

Instale o Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhook/stripe
```

Para Mercado Pago, use [ngrok](https://ngrok.com):

```bash
ngrok http 3000
# Cole a URL pública no painel do MP como webhook
```

## Deploy na Vercel

```bash
npm install -g vercel
vercel
```

Configure todas as variáveis de ambiente no dashboard da Vercel
em Settings → Environment Variables.

## Estrutura de pastas

```
src/
├── app/
│   ├── page.tsx                  # Homepage (SSR + ISR)
│   ├── comprar/page.tsx          # Página de compra
│   ├── influencer/[handle]/page.tsx  # Perfil SSG
│   ├── meu-painel/page.tsx       # Dashboard do influencer
│   ├── marcas/page.tsx           # Portal de marcas
│   └── api/
│       ├── blocks/route.ts       # Lista de blocos
│       ├── payment/route.ts      # Criar pagamento
│       ├── webhook/stripe/       # Webhook Stripe
│       ├── webhook/mercadopago/  # Webhook MP
│       ├── track/route.ts        # Analytics
│       └── ably-token/route.ts   # Token WebSocket
├── components/
│   ├── grid/
│   │   ├── PixelGrid.tsx         # Canvas com WebSocket
│   │   ├── HeroSection.tsx       # Hero da homepage
│   │   └── sections.tsx          # Como funciona, preços, ranking
│   ├── popup/
│   │   └── BlockPopup.tsx        # Popup do influencer
│   └── forms/
│       └── RegisterForm.tsx      # Formulário de cadastro
├── lib/
│   ├── db/
│   │   ├── schema.ts             # Tabelas Drizzle
│   │   ├── index.ts              # Conexão com Neon
│   │   └── blocks.ts             # Queries de blocos
│   ├── payments/index.ts         # Stripe + Mercado Pago
│   ├── realtime/index.ts         # Ably WebSocket
│   ├── email/index.tsx           # Resend + React Email
│   └── cache.ts                  # Redis + rate limiting
└── types/index.ts                # Tipos globais
```

## Comandos úteis

```bash
npm run dev          # Servidor de desenvolvimento (Turbopack)
npm run build        # Build de produção
npm run typecheck    # Verificação de tipos TypeScript
npm test             # Testes de validação e regras do produto
npm run check:launch # Auditoria sem alterações; código 1 se há bloqueios
npm run test:checkout # Integridade do checkout em transações revertidas
npm run db:push      # Envia schema para o banco (sem migrations)
npm run db:studio    # Interface visual do banco (Drizzle Studio)
npm run db:migrate   # Aplica migrations geradas pelo Drizzle; veja também migrations/ e scripts/
```

## Variáveis de ambiente obrigatórias

Veja `.env.example` para a lista completa com instruções de onde obter cada uma.

## Licença

MIT

## Jornada e referências visuais

- `/comecar`: caminhos por momento, próximo passo, confirmações locais e backup validado.
- `/referencias/stories`: curadoria de oito projetos estrangeiros, fontes e exercícios originais.
- `marketing/REVISAO-SITE-2026-12-11.md`: auditoria do fluxo, impedimentos comerciais e plano de continuidade.
- `marketing/pesquisa-influenciadores/STORIES-INTERNACIONAIS-2026-12-11.md`: links e análise visual.

As capturas dos cases estão em outputs para pesquisa privada, sem imagens de terceiros nos assets públicos. A jornada não exige conta e não sincroniza confirmações com a comunidade.
