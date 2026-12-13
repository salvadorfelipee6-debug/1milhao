# Situação de lançamento — 13 de dezembro de 2026

O produto está publicado em https://1milhao-sigma.vercel.app. A interface pronta não significa que a operação comercial esteja liberada. Esta é a referência atual; pendências antigas de julho em outros documentos são histórico.

**Publicação conferida em 13/12/2026:** a integração da rede está em produção, deploy `dpl_4Vi5pMgTCGtA2yJ56cTP2j55bP6e`, código `0ced5e5`. Home, creators, marcas, editor, campanhas e ferramentas responderam HTTP 200; os quatro novos acessos privados levaram ao login; a conferência pública não encontrou erros JavaScript. O Clerk publicado ainda está na instância de desenvolvimento. Pagamentos e e-mails de produção continuam sem certificação; o download opcional de suas credenciais foi bloqueado pela revisão automática por risco de exposição local. A publicação não criou contas reais, cobranças ou mensagens. O GitHub permanece com permissão de leitura; a versão está salva no Git local e em patch de entrega.

**Atualização do responsável:** nome comercial informado: **1M Influencer**. Ainda não possui domínio próprio nem dados oficiais de contato; a configuração de pagamento também permanece pendente. Manter esses itens em aberto, sem criar canais fictícios. A identificação do responsável legal é distinta do nome da marca.

**Atualização de produto em 13/12/2026:** mapa continua como segundo bloco em largura total e primeira ação da home. Novas entradas `/creators` e `/marcas`, espaço do creator em `/painel`, gestão de marca reorganizada, seleção de creators salva no banco, portfólio e formatos ampliados, mídia kit imprimível e propostas diretas para os dois lados. A operação está documentada em `REDE-1M-OPERACAO.md`. As propostas exigem conta da empresa; não são mais formulários anônimos com nome/e-mail livre. A nova integração não habilita pagamentos nem altera os requisitos de abertura abaixo. A auditoria local sem alterações de 13/12/2026 encontrou os mesmos bloqueios de serviços e confirmou a integridade do checkout no banco, sem reservas antigas para conciliar.

## O que já existe

| Frente | Entrega disponível |
| --- | --- |
| Apresentação | Página inicial, mapa no segundo bloco em largura total, identidade consistente nas áreas públicas e privadas; exemplo anterior preservado |
| Creator | Editor com prévia, publicação gratuita com conta, perfil público, redes, portfólio, links, QR code e mídia kit |
| Preparação | Ferramentas gratuitas para ideia, abertura, roteiro, leitura, gravação local, checklist, comparação de resultados e apresentação para marcas |
| Comunidade | Inscrição, autorizações separadas, análise administrativa, listas, oportunidades, convites, trilha, entregas, versões, amostras e links individuais |
| Marcas | Diretório, filtros, perfil, briefing, campanhas, candidaturas e acompanhamento das entregas |
| Pixels | Seleção de área e tamanho, cálculo a R$ 0,99/pixel e integração de checkout/webhooks; depende da configuração e validação descritas abaixo |
| Aquisição | Eventos opcionais com consentimento, painel administrativo, robots e sitemap com páginas e perfis públicos ativos |
| Comunicação | [Pacote editorial](marketing/lancamento/CONTEUDOS.md), [novas campanhas](marketing/operacao/CAMPANHAS.md), [calendário de 30 dias](marketing/operacao/CALENDARIO-30-DIAS.csv) e artes exportadas em `marketing/lancamento/artes/` |
| Distribuição e vendas | [Plano vigente](marketing/PLANO-DE-MIDIA.md), [manual comercial/parcerias](marketing/VENDAS-E-PARCERIAS.md), [contas e publicação](marketing/operacao/CONTAS-E-PUBLICACAO.md) e [planilha de custos, vendas e resultados](marketing/operacao/LEIA-ME.md); nenhum envio ou gasto ativado |

## Impedimentos reais

1. **Credenciais antes de tráfego:** há registro de exposição antiga de Neon, Clerk e Upstash no histórico público. A rotação foi adiada pelo responsável. Precisa ser feita nas contas dos serviços e atualizada localmente e na Vercel, sem publicar valores no Git. Não foi feita nesta execução.
2. **Acesso de produção:** o Clerk local ainda usa a instância de desenvolvimento. Configurar produção no domínio escolhido e verificar criação de conta, confirmação de e-mail, saída e recuperação de acesso.
3. **Vendas e e-mails:** nas consultas sem alterações, as credenciais locais foram recusadas por Stripe (HTTP 401), Mercado Pago (HTTP 403) e Resend (HTTP 400). Falta também o segredo do webhook do Mercado Pago. Configurar conta, remetente verificado e segredos; realizar compra de teste, notificação repetida, falha, cancelamento e conciliação. Essas consultas locais não auditam os segredos configurados na Vercel. Não houve cobrança nem envio de e-mail.
4. **Responsável e atendimento:** definir nome empresarial/responsável, canal real de suporte e privacidade e condições comerciais aplicáveis. Os termos atuais ainda precisam dessa identificação e revisão antes das vendas. Não anunciar um canal ou prazo de atendimento que ninguém vai operar.
5. **Administrador:** continua **pendente por decisão do responsável**. A comunidade pode receber inscrições, mas análise, listas e convites precisam de uma conta autorizada. Configurar `ADMIN_CLERK_USER_IDS` com o ID da conta verificada, nunca com e-mail digitado em formulário.

Um domínio próprio é recomendado para marca e e-mail, mas a escolha e eventual compra dependem do responsável. Não é uma funcionalidade ausente do site. Nenhuma assinatura de IA é necessária para as ferramentas atuais; elas funcionam localmente, sem cobrança de API.

## Correções feitas nesta revisão

- Configuração de pagamento conferida antes de inserir a reserva. Ausência ou formato de exemplo de credenciais, webhook, remetente ou URL bloqueia o início da compra com HTTP 503. Isso não substitui a autenticação real nos provedores.
- Banco rejeita áreas sobrepostas mesmo em requisições simultâneas, inclusive seleção manual; aceita bordas adjacentes e perfis gratuitos fora do mapa. Conflitos retornam HTTP 409.
- Retorno pendente do Mercado Pago leva à página existente de acompanhamento, com o ID correto. A volta do checkout não ativa o bloco; a confirmação autenticada do provedor é obrigatória.
- Stripe usa chave de idempotência na criação da sessão. Falha de processamento do webhook responde 500 para permitir nova tentativa; assinatura inválida responde 400.
- Boas-vindas de pagamento têm marcador persistente e chave de idempotência. O Resend mantém a chave por 24 horas; não se promete entrega exatamente uma vez em todas as falhas possíveis. Falhas são visíveis para nova tentativa.
- Falha da atualização em tempo real não impede o processamento de um pagamento confirmado. Falha de envio da proposta não é silenciosamente considerada sucesso.
- Sitemap não inclui contatos, tokens, áreas administrativas ou registros pendentes. Robots orienta rastreadores; a proteção de acesso continua sendo responsabilidade do servidor.

Migração aditiva aplicada ao banco configurado neste workspace: `0011_checkout_integrity.sql`. Não apagou registros nem atribuiu permissões. Aplicar também em qualquer outro banco usado pelo deploy. Não usar `db:push` para remover a restrição de exclusão criada por SQL.

## Cinco dias de preparação

O prazo começa na execução conjunta das tarefas de contas e operação. Não é uma promessa de aprovação dos provedores em cinco dias.

| Dia | Produto e operação | Conteúdo e aquisição | Condição de avanço |
| --- | --- | --- | --- |
| 1 | Rotacionar credenciais, confirmar ambiente da Vercel e conta de produção; definir responsável e suporte | Criar/ajustar perfis sociais e bio; revisar as artes e roteiros prontos | Acessos e responsável confirmados |
| 2 | Testar creator real voluntário: conta, e-mail, publicação, upload, edição e exclusão; conferir autorizações | Gravar R01–R03, capturar telas sem dados privados, exportar legendas | Jornada gratuita aprovada no celular |
| 3 | Autorizar administrador; analisar inscrição voluntária e simular lista/convite/entrega em ambiente de teste | Gravar R04–R06; preparar demonstração e proposta piloto para marcas | Equipe consegue atender inscrição e explicar critérios |
| 4 | Configurar provedores e remetente; testar compra sem dinheiro real no ambiente do provedor, repetição do webhook e reconciliação | Revisar R08 de pixels, termos e suporte; manter a campanha paga em espera | Prova da confirmação e acesso do comprador |
| 5 | Se os critérios passaram, abrir a frente correspondente; monitorar erros, suporte e conversões | Publicar manualmente o pacote inicial; convidar participantes que aceitaram contato; usar o calendário | Só divulgar vendas quando o checkout estiver validado |

É possível abrir primeiro a página e as ferramentas gratuitas depois dos critérios de segurança e acesso, enquanto as vendas aguardam configuração. O lançamento operacional da comunidade também exige quem analise e responda.

## Verificação reproduzível

```powershell
npm test
npm run typecheck
npm run build
npm run check:launch
npm run test:checkout
```

`check:launch` faz consultas sem alterações, não imprime segredos e retorna código 1 se há bloqueios. O relatório fica em `.impeccable/qa/launch-readiness.json`, ignorado pelo Git. `test:checkout` usa o banco configurado e reverte todas as transações; não cria cobrança nem envia mensagens.

O teste de integridade já comprovou rejeição de sobreposição, aceitação de áreas adjacentes/perfil gratuito e rejeição de geometria fora do mapa, sem deixar dados de teste. Não substitui a compra completa no provedor.

Nesta revisão passaram os 21 testes automatizados, o build de produção e os testes transacionais de checkout, marketplace e comunidade. A verificação HTTP local confirmou as rotas públicas e SEO, rejeitou os dois checkouts sem configuração válida e os webhooks sem autenticação; contagens de reservas e pagamentos permaneceram iguais. O diagnóstico de lançamento continua apontando os bloqueios externos descritos acima.

## Rotina mínima depois da abertura

- Verificar erros e filas de pagamento todos os dias. Reserva pendente antiga exige consulta ao provedor antes de ser liberada. Não liberar só pela idade: um Pix pendente ainda pode ser confirmado. A liberação automática e a conciliação de abandono não estão implementadas; manter revisão manual enquanto houver vendas.
- Conferir pagamentos recebidos, estornos e taxas no provedor; o painel não é sistema contábil. Uma compra mínima pode não pagar seu próprio custo de aquisição.
- Conferir filas da comunidade, dúvidas e entregas; não deixar “em análise” sem equipe e processo. Prazos internos sugeridos estão no plano operacional, não são garantias já publicadas.
- Validar uma restauração de backup do banco em ambiente separado e manter acessos do responsável. Arquivo Git não é backup de cadastro.
- Só aumentar tráfego após observar jornadas reais e atendimento. Não usar perfis, contratos, seguidores ou depoimentos de exemplo como prova social.

## Referências técnicas utilizadas

- [PostgreSQL — restrições de exclusão com intervalos](https://www.postgresql.org/docs/current/rangetypes.html#RANGETYPES-CONSTRAINT).
- [Resend — idempotência por 24 horas](https://resend.com/docs/dashboard/emails/idempotency-keys).
- [Stripe — consulta autenticada de saldo](https://docs.stripe.com/api/balance/balance_retrieve) usada apenas para validar autenticação, sem expor saldos.
- [Resend — listagem dos domínios](https://resend.com/docs/api-reference/domains/list-domains) usada sem enviar e-mails.
