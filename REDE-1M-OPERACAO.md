# Rede 1M — operação e abertura

Atualização de 13/12/2026. O produto segue esta ordem: mapa de pixels, página gratuita do creator, descoberta e contratação, gestão de cada lado. As alterações desta entrega ampliam os fluxos existentes, sem copiar o visual ou o conteúdo da Creator Academy.

## Caminhos disponíveis

| Pessoa | Entrada | Trabalho no painel |
| --- | --- | --- |
| Visitante | `/`, mapa no segundo bloco em largura total | Explorar perfis; escolher pixels; conhecer a página gratuita e a área das marcas |
| Creator | `/creators` e `/criar` | `/painel`: próximos passos, projetos e ajustes; `/meu-perfil`: redes, seis links, seis trabalhos e seis formatos/condições; `/propostas`: convites diretos; `/minhas-candidaturas`: campanhas e entregas |
| Empresa | `/marcas` | `/marcas/painel`: visão geral, empresa, campanha guiada e seleção de creators; `/propostas?visao=marca`: propostas enviadas e respostas |
| Equipe 1M | `/administracao/rede` | Visão de empresas/campanhas, acesso à moderação e à gestão existente da comunidade |

O perfil público reúne links, exemplos externos, formatos e chamada de proposta. O mídia kit tem versão para impressão/PDF com todos esses dados e um resumo em PNG. Dados de audiência continuam autodeclarados. Projetos enviados por link não são hospedados ou automaticamente publicados nas redes.

## Fluxo da empresa

1. Criar conta com e-mail verificado e cadastrar a empresa.
2. Escolher o objetivo: conteúdo para a marca usar, divulgação no perfil ou parceiros de vendas.
3. Explorar perfis por nome, nicho, cidade e produção UGC. Salvar creators na seleção da empresa; os registros ficam no banco e são privados da conta.
4. Para um convite individual, abrir o perfil e enviar proposta. Ela aparece no painel gratuito ou no painel de pixels do creator e na lista de propostas enviadas da empresa. O creator confirma interesse ou recusa.
5. Para gerenciar a produção pela 1M, publicar uma campanha com entregas, direitos de uso, prazo e contrapartida. Os modelos são guias editáveis, não uma API de IA.
6. Receber candidaturas, conferir portfólio/mídia kit, selecionar, conversar e acompanhar as entregas.
7. Pedir ajustes com comentário explicativo ou aprovar. A nova versão é enviada como outra entrega; os registros anteriores são mantidos.

Proposta direta confirma interesse e abre o contato; não é contrato ou contratação. O alinhamento segue pelos contatos da marca. A campanha é o fluxo com mensagens e revisão de entregas dentro da plataforma. Não anunciar chat nativo na proposta direta ou transformar automaticamente o convite em campanha.

## Fluxo do creator

1. Montar a página em `/criar`; conta exigida na publicação.
2. Usar `/meu-perfil` para editar links, portfólio e formatos. Nome e endereço já publicados são preservados.
3. Compartilhar o perfil e o mídia kit; explicar testes autorais como testes.
4. Conferir propostas e campanhas, ler as condições e responder/candidatar-se quando houver encaixe.
5. Usar a conversa para registrar o combinado; depois de selecionado, enviar o link do trabalho para revisão.
6. Consultar ajustes e andamento em `/painel` e `/minhas-candidaturas`.

Perfis gratuitos não entram na geometria do mapa. A compra opcional mantém cadastro separado, sem upgrade automático do perfil gratuito. Quem tem pixels conserva o editor existente em `/meu-painel`; o novo espaço geral oferece acesso a ele.

## O que precisa de acordo e operação

- A contratação e o pagamento de campanhas são combinados entre empresa e creator. Não há carteira, saldo, proteção de pagamento ou repasse automático.
- Parceiros de vendas: informar comissão, base de cálculo, devoluções, identificação de links, atribuição e prazo de repasse no acordo. A 1M não calcula automaticamente vendas de terceiros ou comissões. A gestão existente da comunidade permite registrar links individuais e operação de amostras.
- A lista de creators salvos da empresa é diferente das listas da comunidade usadas pela equipe 1M. Campanhas de marcas e programas administrados pela 1M continuam fluxos separados, com destinos claros.
- As propostas diretas agora exigem conta verificada e cadastro da empresa. O servidor obtém a identidade da marca pela sessão; não confia em nome/e-mail digitados para se passar por outra empresa.
- As páginas de gestão exigem sessão, e-mail/identidade proprietária e, na administração, autorização por ID Clerk. A conta administrativa real continua pendente; os testes não concedem privilégios de produção.

## Antes de divulgar amanhã

O código e o layout não substituem a configuração das contas. A auditoria sem alterações de 13/12/2026 confirmou os bloqueios locais já registrados em `LANCAMENTO.md`: Clerk de desenvolvimento; credenciais de Stripe, Mercado Pago e Resend recusadas; segredo do webhook Mercado Pago ausente/inválido; administrador, suporte, identificação do responsável e rotação das credenciais pendentes. Não houve cobrança nem envio de mensagens. Essa auditoria não certifica as variáveis configuradas na Vercel.

Abertura comercial de pixels depende de configuração e teste real do checkout. A operação gratuita também exige autenticação de produção, segurança e quem acompanhe inscrições/atendimento. A promessa permanente do pixel permanece R$ 0,99 por pixel, pagamento único, sem mensalidade ou renovação, conforme termos.

## Referências e verificação

Referências públicas: [Academy marcas](https://thecreatoracademy.com.br/), [Academy creators](https://thecreatoracademy.com.br/creators), [21st Container Scroll](https://21st.dev/@manuarora700/components/container-scroll-animation), [coleção de scroll](https://21st.dev/community/components/explore/scroll-animation-component). Não houve acesso ao painel privado da concorrência. O efeito de contact sheet é uma adaptação original em GSAP; nenhuma mídia da concorrência foi reutilizada.

Os relatórios locais de QA ficam em `.impeccable/qa/network-*-report.json` e as capturas em `.impeccable/review/network-launch/`. As contas e empresas de teste são explicitamente temporárias e removidas após a revisão. Sem migração nova: os recursos usam as tabelas existentes, incluindo `favorites` e `proposals`.

Verificação desta entrega: 26 testes automatizados e build de produção com TypeScript passaram. A jornada autenticada foi executada com contas temporárias de desenvolvimento, incluindo publicação gratuita, dois trabalhos, formato/preço, mídia kit PNG/PDF, seleção persistente, proposta/resposta, campanha, candidatura, seleção, conversa, entrega, ajuste comentado, nova versão e aprovação. Uma terceira conta foi impedida de ler conversas, entregas e administração alheias. As três contas e os registros vinculados foram removidos após validar seus marcadores exclusivos de QA.

As entradas públicas foram conferidas em 1440, 390 e 320 pixels; o efeito de rolagem também foi verificado em 1880 pixels e com movimento reduzido. A revisão independente registrou `ship` para os dois ajustes finais: contato longo permanece dentro da proposta e a conversa mantém o contexto de privacidade abaixo do título. As capturas finais desses ajustes têm largura do documento igual à tela, sem erros JavaScript. A documentação da identidade existente foi preservada.

Publicação concluída em 13/12/2026 em [1milhao-sigma.vercel.app](https://1milhao-sigma.vercel.app), deploy `dpl_4Vi5pMgTCGtA2yJ56cTP2j55bP6e`, código `0ced5e5`. A conferência pública após o deploy validou seis páginas, login e redirecionamentos, mapa e imagens, sem erros JavaScript e sem registros temporários no diretório/campanhas. O login publicado ainda usa Clerk de desenvolvimento. Não houve cadastro real, cobrança ou envio na conferência de produção.

O acesso à Vercel foi autorizado na conta do projeto. O GitHub ainda permite apenas leitura: o código desta entrega está no commit local e no patch em `outputs/1m-rede-20261213/`. Sincronizar esses commits com o repositório antes de uma futura publicação pelo GitHub para manter a mesma versão. Configurações de pagamento, suporte e administração continuam com as pendências descritas acima.
