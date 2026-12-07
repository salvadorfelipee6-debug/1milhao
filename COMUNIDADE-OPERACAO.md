# Comunidade de creators — operação e lançamento

## Áreas entregues

- `/comunidade`: apresentação pública, participação gratuita e perguntas frequentes.
- `/comunidade/participar`: inscrição e atualização, disponibilidade, autorizações opcionais, saída e exclusão.
- `/comunidade/painel`: análise da inscrição, preparação e convites pessoais.
- `/comunidade/aprender`: seis etapas de preparação com exercícios e progresso salvo.
- `/comunidade/mural`: avisos da equipe e dúvidas privadas.
- `/comunidade/oportunidades/[id]`: condições, aceite, link individual, amostras, versões e revisão.
- `/administracao/comunidade`: análise, etiquetas privadas, filtros, listas por marca e exportação.
- `/administracao/comunidade/oportunidades`: briefing, abertura, convites por lista, acompanhamento e revisão.
- `/administracao/comunidade/mural`: publicar avisos e responder dúvidas.

## Primeiro uso da administração

O responsável pelo acesso fica **pendente por decisão do proprietário**. Nenhuma conta recebeu acesso permanente. A área e a exportação retornam 404 sem autorização.

Quando o proprietário definir a conta, confirme o e-mail no Clerk e cadastre seu identificador de usuário em `ADMIN_CLERK_USER_IDS` no ambiente do projeto. Nunca use e-mail informado no formulário, número de seguidores, link secreto ou parâmetro da URL para conceder administração. Uma configuração vazia mantém o acesso bloqueado. Faça novo deploy após alterar variáveis de ambiente.

## Quando uma marca fechar

1. Revise o cadastro: portfólio acessível, temas, formatos, disponibilidade e experiência declarada. Aprove ou envie um retorno com ajustes.
2. Filtre a base e crie uma lista com o nome da marca/projeto. Adicione apenas os perfis selecionados. Cada creator pode estar em várias listas.
3. Crie um rascunho de oportunidade. Preencha entregas, comissão/cachê, atribuição, cancelamentos, responsável e prazo de pagamento, amostras/frete, direitos, prazo final e canais.
4. Revise e abra a oportunidade. Depois de aberta, as condições não são editáveis. Para mudar o combinado, crie outra oportunidade e obtenha outro aceite.
5. Convide a lista ou selecione pessoas na base. Somente aprovados e disponíveis recebem o convite. A mesma pessoa não recebe duas vezes a mesma oportunidade.
6. O convite aparece dentro da comunidade. O creator precisa confirmar que leu as condições para aceitar e pode recusar. Não há disparo automático de e-mail ou WhatsApp.
7. Depois do aceite, registre o link individual de afiliação, estágio da amostra, rastreamento e orientações. Cada creator vê somente seus próprios registros.
8. Revise os links de conteúdo. Aprove ou peça ajustes com um retorno escrito. Novas versões ficam no histórico.
9. Confira vendas e repasses no sistema da marca e siga as regras acordadas. O painel não calcula vendas, GMV, comissões de terceiros nem executa repasses automaticamente.
10. Encerre a oportunidade ao concluir. O prazo também bloqueia novos aceites e envios. Históricos continuam consultáveis.

## Privacidade e dados

Contato externo e apresentação a marcas são opções separadas e facultativas. A lista para marcas só inclui aprovados disponíveis com autorização de compartilhamento. Nunca inclui e-mail, telefone, dúvidas ou notas internas. A exportação interna inclui o e-mail da conta para administração; o WhatsApp só é incluído quando o contato externo foi autorizado. Exporte apenas o necessário e não mantenha cópias desatualizadas após revogação.

As métricas são autodeclaradas. Aprovação e conclusão da trilha não verificam seguidores nem certificam o participante. O produto não promete campanhas, contratação ou renda. Inscrição gratuita e perfil público são independentes do espaço pago no mapa.

## Roteiro de cinco dias

| Dia | Trabalho operacional | Saída esperada |
| --- | --- | --- |
| 1 | Definir conta administradora e revisar ambiente publicado | Acesso do responsável, apresentação e cadastro conferidos |
| 2 | Convidar manualmente a primeira turma e analisar inscrições | Base inicial organizada por nicho, formato e disponibilidade |
| 3 | Orientar portfólio e trilha; organizar listas de marcas | Creators preparados e listas revisadas |
| 4 | Preparar uma parceria piloto com condições completas | Briefing revisado e convites disponíveis no painel |
| 5 | Acompanhar aceite, afiliação e primeira entrega; abrir divulgação | Operação real validada e responsáveis pelo atendimento definidos |

## Ambiente e verificações

- Migrações aditivas: `migrations/0009_community.sql` e `0010_community_operations.sql`. Aplicar com `node scripts/apply-community-migration.mjs` antes do deploy em outro banco.
- O `drizzle.config.ts` registra os dois arquivos de schema, incluindo as tabelas da comunidade para operações futuras de banco.
- Variáveis necessárias: banco Neon, autenticação Clerk e Redis Upstash já usados pelo projeto. Não há nova dependência de mensagens ou pagamentos.
- Autenticação local está na instância de desenvolvimento do Clerk. Para divulgação pública ampla, configure a instância de produção e seu domínio. Testes usam autorização administrativa somente no processo local e removem todas as contas ao final.
- Há um registro anterior em `CLAUDE.md` sobre credenciais expostas no histórico público, cuja rotação foi adiada pelo proprietário. Essa pendência deve ser resolvida nos serviços e no ambiente antes da divulgação pública ampla. Nenhuma credencial é documentada aqui.
- Testes: `npm run typecheck`, `npm run build`, `node --import tsx --test tests/*.test.ts` e `node scripts/test-community-rollback.mjs`.
- QA de navegador: `node scripts/community-qa-session.mjs setup`, `node scripts/community-qa-session.mjs serve`, `python scripts/test-community-browser.py`, depois `node scripts/community-qa-session.mjs cleanup`. Exige Python Playwright e Chromium. Tickets e capturas ficam em pastas locais ignoradas pelo Git. Nunca publique essas sessões.

## Limites de leitura

Verificação realizada: build de produção, TypeScript, 15 testes automatizados e testes transacionais de banco aprovados. O fluxo no navegador foi conferido até saída e exclusão, com retomadas do roteiro de QA; as oito capturas finais passaram sem overflow horizontal. O revisor retornou `ship` para os dois ajustes solicitados na revisão final. Contas, registros e credenciais temporárias de QA foram removidos.

Base paginada em 30 creators; exportação limitada a 5.000 linhas por filtro. Listas e oportunidades mostram até 200 registros recentes; a oportunidade mostra até 1.000 participantes e 500 envios recentes. Cada convite aceita até 30 versões de conteúdo. Esses limites são informados na interface onde afetam a operação.
