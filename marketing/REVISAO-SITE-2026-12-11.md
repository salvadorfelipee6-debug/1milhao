# Revisão da 1M Influencer — 11/12/2026

## O que foi implementado

Uma entrada única em `/comecar`, com três caminhos opcionais e cinco passos por caminho. A experiência declarada orienta a próxima ação; seguidores não determinam nível. Todos os recursos continuam acessíveis. Cada confirmação descreve uma entrega observável e pode ser desmarcada. Ao terminar um caminho, a pessoa pode avançar; no último, volta a planejar conteúdo.

| Momento | Sequência | Resultado esperado |
| --- | --- | --- |
| Estou começando | Ideia → roteiro → gravação → revisão → página | Um primeiro vídeo e um lugar para apresentar o trabalho |
| Já crio conteúdo | Três exemplos → referência visual → teste de abertura → apresentação → avaliar inscrição | Portfólio organizado e um aprendizado de teste |
| Já trabalho com marcas | Briefing → orçamento e uso → entrega → métricas → próximo ciclo | Projeto com escopo claro e continuidade planejada |

O próximo passo aparece também no perfil, painel da comunidade e índice do curso. Home, navegação, ferramentas, UGC e última aula levam à jornada. A lista vazia de campanhas direciona à preparação em vez de terminar sem uma ação útil. O mapa continua no segundo bloco da home. Não foi criado novo cadastro.

O curso aberto permanece com 24 aulas textuais e práticas em oito módulos; não são videoaulas. O curso original do Manus não foi encontrado. A nova formação é original, sem alegar recuperação daquele arquivo. A comunidade mantém sua preparação privada de seis aulas e a análise real das inscrições.

Os registros da jornada ficam no navegador com backup JSON validado e importação que une confirmações. Formação, ferramentas e comunidade ainda têm progressos separados. Marcar uma missão não valida portfólio, aprovação, certificação ou contratação. A privacidade explica essa separação.

Oito referências internacionais foram salvas com links, créditos e exercícios em `/referencias/stories` e em `marketing/pesquisa-influenciadores/STORIES-INTERNACIONAIS-2026-12-11.md`. O painel visual privado está em `outputs/stories-internacionais-20261211/index.html`. Não há cópia das imagens dos cases nos assets públicos.

Textos do indicador de perfil passaram a descrever preenchimento, sem prometer seguidores. Os termos passaram a reconhecer os recursos gratuitos e retiraram a negativa ampla de reembolso. Fonte legal consultada: [CDC, arts. 49 e 51](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm). O texto ainda precisa dos dados do responsável, canal público e procedimento comercial concretos.

## Impedimentos para lançamento comercial

| Prioridade | Situação comprovada | O que falta |
| --- | --- | --- |
| P0 | Publicação recusada: GitHub 403 para a conexão atual e Vercel “Not authorized” | Conectar conta com escrita no repositório ou acesso ao projeto atual. A publicação já foi autorizada pelo proprietário. Não repetir tentativa sem mudança de acesso. |
| P0 | Auditoria local: Clerk de desenvolvimento | Configurar instância de produção e domínio; validar cadastro, verificação, retorno e encerramento da conta no ambiente publicado. |
| P0 | Auditoria local: Stripe HTTP 401 e Mercado Pago HTTP 403 | Credenciais reais da conta escolhida, secret de webhook e configuração de produção. O código de checkout existe, mas isso não habilita recebimento. |
| P0 | Auditoria local: Resend HTTP 400 | Remetente/domínio verificados e chave válida; provar entrega e reenvio sem duplicidade. |
| P0 antes de tráfego real | Exposição histórica de credenciais registrada em LANCAMENTO.md | Rotacionar Neon, Clerk e Upstash e atualizar Vercel. Não basta removê-las do arquivo atual. Rotação ainda não foi executada. |
| P1 antes de vendas | Falta identificação e contato público completos | Responsável pelo serviço, contatos de atendimento/privacidade e procedimento de cancelamento e reembolso. Validar os termos finais com esses dados. |
| P1 | Compra completa ainda não comprovada | Testar pagamento aprovado, recusado, Pix pendente/expirado, webhook repetido, e-mail, acesso, cancelamento e estorno; conferir no provedor. Nenhuma cobrança foi criada nesta revisão. |
| P1 | Não existe fluxo completo de estorno/chargeback implementado; reservas antigas exigem revisão manual | Definir responsável por conciliação, liberação segura de reservas e retirada/reativação de bloco conforme situação financeira. Não liberar por idade sem consultar o provedor. |
| P1 operacional | Administração da comunidade foi deixada pendente pelo proprietário | Definir a conta autorizada, fila de análise, atendimento, revisão e substituto. Não conceder administração por conta própria. |
| P1 operacional | A plataforma não cria demanda por si só | Marcas reais, briefing completo, preço/licença/remuneração e responsáveis por produtos, frete e pagamento. Não cadastrar campanhas fictícias para preencher o site. |

Essa auditoria usa `.env.local` e consultas de leitura. Não certifica os valores atuais da Vercel nem saldos, liquidação, e-mails enviados ou compra completa. Banco: restrições de área, limites e controle de e-mail presentes; nenhuma reserva pendente com mais de 24 horas na consulta desta revisão.

## Fricções e próximos incrementos

| Prioridade | Aspecto | Situação e decisão recomendada |
| --- | --- | --- |
| P2 | Perfil grátis e espaço pago | Cadastros e painéis separados. O construtor avisa. Planejar vínculo/upgrade do perfil existente e recuperação de acesso com migração cuidadosa. Não foi alterado o banco para disfarçar essa separação. |
| P2 | Retomada em outro aparelho | Backup local funciona. Sincronizar missões/aulas na conta exigirá persistência no servidor e regras de privacidade/migração. |
| P2 | Conteúdo e didática | Validar as aulas com três iniciantes reais e revisar dúvidas recorrentes. Gravar videoaulas é opcional e requer orçamento separado. |
| P2 | Atendimento e confiança | Criar canal público e responsáveis; estabelecer rotina real antes de publicar prazo de resposta. Mural privado atende membros. |
| P2 | Cadastro da comunidade | Reaproveitar apresentação do perfil mediante revisão do usuário, para reduzir repetição. Preservar autorizações opcionais e análise. |
| P2 | Oportunidades | Preparação termina em inscrição ou consulta a campanhas, com disponibilidade real. Pagamentos dos creators seguem o briefing; a 1M não possui carteira/escrow de remuneração. |
| P2 | Afiliação | Link/cliques/cadastros existem; regra de remuneração segue pendente por decisão do proprietário. Não anunciar comissão automática antes de definir e implementar. |
| P2 | Métricas de produto | Medição opcional atual conta eventos gerais, sem funil completo por jornada. Definir início → primeiro roteiro → primeiro vídeo → perfil → portfólio → inscrição → primeira entrega. Separar contagem de eventos de pessoas únicas. |
| P2 | Sucesso do conteúdo | Números de redes são preenchidos pelo creator; não há conexão automática de métricas ou publicação nas redes. Testes precisam da mesma plataforma e janela. |
| P2 | Operação técnica | Provar restauração de backup do banco, alertas, conciliação e tratamento de incidentes. Git não é backup dos cadastros. |
| P2 | Painel legado pago | Há código que deriva URL de `window` durante render, com risco conhecido de divergência de hidratação. Verificar em uma conta paga autorizada; não foi simulado acesso privado nesta revisão. |
| P3 | Whop | Pacote de configuração e aulas está pronto em marketing/ugc/whop. Loja/conta não foram criadas ou publicadas. Usar depois de validar o primeiro fluxo, para não fragmentar a base. |

## Captação UGC e custo

Usar canais de freelancers pode funcionar se a oferta disser exatamente o que existe. Banco de talentos e formação gratuita devem ser anunciados como inscrição, sem vaga remunerada fictícia. Uma contratação deve informar quantidade de peças, cachê, prazo, revisões, direitos e pagamento. Não condicionar candidatura a compra de curso/pixels, nem solicitar campanha comercial gratuita como teste. Os modelos estão em `marketing/ugc/CAPTACAO.md`; não houve publicação de anúncio.

Estimativas de planejamento, não cotações: piloto de três vídeos custa R$ 1.173 em caixa se a coordenação for do proprietário; R$ 1.633 incluindo seu tempo. Piloto de dez vídeos: R$ 3.622,50 em caixa ou R$ 4.312,50 econômico. Premissas e direitos excluídos em `marketing/ugc/CUSTOS.md`. Jornada, aulas e curadoria não fazem chamadas a APIs de IA pagas. Custos contratados de hospedagem, banco, autenticação, armazenamento, e-mail e taxas devem ser conferidos nas contas antes de tráfego.

## Verificação e limites

O inventário inclui todas as fontes `page.tsx`. Rotas públicas e redirecionamentos de login foram verificados por GET; interfaces principais, em navegador Chromium com viewport de computador e celular. Fluxos privados e detalhes com IDs reais foram revisados por estrutura e controles de acesso, sem inventar registros ou criar contas/contratos/cobranças. Isso não é teste completo de acessibilidade assistiva, toque em aparelho físico ou jornada de um usuário autenticado.

Evidências técnicas finais: `.impeccable/review/journey/report.json`, capturas na mesma pasta, `.impeccable/journey-detection.json`, testes automatizados e build de produção. O detector não encontrou falhas principais nas novas superfícies; os avisos de rampa tipográfica, raios e tons locais foram revisados no contexto da identidade existente, sem tratar preferência visual como falha funcional.

## Inventário completo de rotas por fonte

Rotas com parâmetros são modelos; não houve criação de registros para preenchê-las.

| Rota | Fonte |
| --- | --- |
| `/administracao/aquisicao` | `src/app/administracao/aquisicao/page.tsx` |
| `/administracao/comunidade/mural` | `src/app/administracao/comunidade/mural/page.tsx` |
| `/administracao/comunidade/oportunidades/[id]` | `src/app/administracao/comunidade/oportunidades/[id]/page.tsx` |
| `/administracao/comunidade/oportunidades/nova` | `src/app/administracao/comunidade/oportunidades/nova/page.tsx` |
| `/administracao/comunidade/oportunidades` | `src/app/administracao/comunidade/oportunidades/page.tsx` |
| `/administracao/comunidade` | `src/app/administracao/comunidade/page.tsx` |
| `/administracao/comunidade/pessoas/[id]` | `src/app/administracao/comunidade/pessoas/[id]/page.tsx` |
| `/administracao` | `src/app/administracao/page.tsx` |
| `/aprender` | `src/app/aprender/page.tsx` |
| `/aprender/tiktok-ugc/[slug]` | `src/app/aprender/tiktok-ugc/[slug]/page.tsx` |
| `/aprender/tiktok-ugc` | `src/app/aprender/tiktok-ugc/page.tsx` |
| `/cadastro` | `src/app/cadastro/page.tsx` |
| `/campanhas/[id]` | `src/app/campanhas/[id]/page.tsx` |
| `/campanhas` | `src/app/campanhas/page.tsx` |
| `/comecar` | `src/app/comecar/page.tsx` |
| `/comprar` | `src/app/comprar/page.tsx` |
| `/comprar/sucesso` | `src/app/comprar/sucesso/page.tsx` |
| `/comunidade/aprender/[id]` | `src/app/comunidade/aprender/[id]/page.tsx` |
| `/comunidade/aprender` | `src/app/comunidade/aprender/page.tsx` |
| `/comunidade/mural` | `src/app/comunidade/mural/page.tsx` |
| `/comunidade/oportunidades/[id]` | `src/app/comunidade/oportunidades/[id]/page.tsx` |
| `/comunidade` | `src/app/comunidade/page.tsx` |
| `/comunidade/painel` | `src/app/comunidade/painel/page.tsx` |
| `/comunidade/participar` | `src/app/comunidade/participar/page.tsx` |
| `/comunidade/regras` | `src/app/comunidade/regras/page.tsx` |
| `/conteudos/[id]` | `src/app/conteudos/[id]/page.tsx` |
| `/conteudos` | `src/app/conteudos/page.tsx` |
| `/conversas/[id]` | `src/app/conversas/[id]/page.tsx` |
| `/criar` | `src/app/criar/page.tsx` |
| `/descobrir` | `src/app/descobrir/page.tsx` |
| `/dicas/[slug]` | `src/app/dicas/[slug]/page.tsx` |
| `/dicas` | `src/app/dicas/page.tsx` |
| `/empresa/[id]` | `src/app/empresa/[id]/page.tsx` |
| `/entrar` | `src/app/entrar/page.tsx` |
| `/entregas/[id]` | `src/app/entregas/[id]/page.tsx` |
| `/exemplos/inicio` | `src/app/exemplos/inicio/page.tsx` |
| `/ferramentas` | `src/app/ferramentas/page.tsx` |
| `/influencer/[handle]/midia-kit` | `src/app/influencer/[handle]/midia-kit/page.tsx` |
| `/influencer/[handle]` | `src/app/influencer/[handle]/page.tsx` |
| `/login` | `src/app/login/page.tsx` |
| `/marcas` | `src/app/marcas/page.tsx` |
| `/marcas/painel/campanha/[id]` | `src/app/marcas/painel/campanha/[id]/page.tsx` |
| `/marcas/painel` | `src/app/marcas/painel/page.tsx` |
| `/meu-painel` | `src/app/meu-painel/page.tsx` |
| `/meu-perfil` | `src/app/meu-perfil/page.tsx` |
| `/minhas-candidaturas` | `src/app/minhas-candidaturas/page.tsx` |
| `/` | `src/app/page.tsx` |
| `/privacidade` | `src/app/privacidade/page.tsx` |
| `/ranking` | `src/app/ranking/page.tsx` |
| `/referencias/stories` | `src/app/referencias/stories/page.tsx` |
| `/termos` | `src/app/termos/page.tsx` |
| `/tiktok` | `src/app/tiktok/page.tsx` |
| `/ugc/materiais` | `src/app/ugc/materiais/page.tsx` |
| `/ugc` | `src/app/ugc/page.tsx` |
| `/vitrine` | `src/app/vitrine/page.tsx` |
