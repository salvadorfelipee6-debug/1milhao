# Operação de distribuição e vendas

O plano central está em [PLANO-DE-MIDIA.md](../PLANO-DE-MIDIA.md). O [manual comercial](../VENDAS-E-PARCERIAS.md), os [textos de campanhas](CAMPANHAS.md) e o [guia de contas](CONTAS-E-PUBLICACAO.md) formam o pacote de execução. O calendário de 30 dias substitui a antiga sequência de 14 dias para operação; a versão anterior continua arquivada em `marketing/lancamento` como referência de produção.

## Planilha

Arquivo gerado localmente em `outputs/1m-distribuicao-20261209/Operacao-1M.xlsx`. O diretório `outputs` fica fora do Git para não publicar dados de contatos e resultados que forem preenchidos depois. Guardar cópia de trabalho em local controlado. O modelo entregue não contém contatos nem resultados inventados.

Abas:

- **Inicio:** resumos, D1 editável e condições de operação. D1 fica vazio até a equipe definir quando pode começar. A data de início preenche as datas do calendário e das semanas. Estados operacionais são preenchidos por responsável; não são testes automáticos do site.
- **Custos:** preço de referência e contribuição de um piloto. Três criadores × um vídeo são uma hipótese editável, não uma reserva. Entradas financeiras ficam vazias até cotação. Zero é válido se conferido. Tributos, taxa e margem precisam somar menos de 100%; margem é contribuição, não lucro líquido. “Gestão” não deve duplicar uma despesa já em outra linha.
- **Canais:** prioridades, destinos e links com UTMs. O site agrega apenas origem; campanha e peça são organização operacional, sem atribuição individual implementada. Fontes oficiais estão junto dos canais pertinentes.
- **Calendario:** 30 dias relativos, incluindo oito flexíveis; escolher e atribuir responsável antes de publicar. Conferir as condições da oferta. Status de produção é manual.
- **Vendas:** até 50 oportunidades por cópia do modelo. Registrar próxima ação e data, proposta separada de recebido e data da conferência do recebido. O total recebido é acumulado por oportunidade; conferir com comprovantes sem somar novamente parcelas já incluídas. Linhas com empresa e etapa válidas formam o resumo; empresa pesquisada não é lead interessado.
- **Resultados:** quatro semanas completas mais D29–30, por origem. Preencher manualmente números da fonte para o mesmo período. Custos por eventos só calculam quando gasto e contagem foram registrados e o denominador é positivo. Não são CAC nem ROAS. Eventos do site não são usuários únicos; consentimento e repetições limitam a leitura. Cliques das plataformas não representam as mesmas pessoas dos eventos do site.

Células amarelas são entradas; células de cálculo têm fundo claro. Não sobrescrever fórmulas. Vazio significa desconhecido; zero significa conferido. Nenhuma planilha cria contas, publica posts, envia mensagens, reserva creators, cobra ou paga automaticamente.

## Atualização do modelo

Fonte estruturada: `dados-operacao.json`. O builder `build-workbook.mjs` usa `@oai/artifact-tool` do runtime disponibilizado pelo Codex, sem depender dos pacotes da aplicação. Ele gera a planilha, CSV de calendário, verificações e prévias locais. Saídas de revisão ficam em `.impeccable/qa/marketing-runtime` e não são material de publicação.

O site não foi alterado por este pacote. Manter os impedimentos em [LANCAMENTO.md](../../LANCAMENTO.md): autenticação e segurança de produção, identificação e atendimento, administrador da comunidade e liberação de pagamentos. Produzir material e revisar processos pode continuar enquanto essas definições ficam pendentes.

## Conferência da entrega — 9/12/2026

Planilha com seis abas e 319 fórmulas: cálculo de cotação e contribuição, percentuais inválidos, custos negativos, entradas ausentes, zero confirmado, datas relativas, retornos vencidos e resumos comerciais verificados. Valores temporários de teste foram removidos; arquivo exportado sem células de erro. As seis abas foram conferidas em nove prévias. O calendário contém 30 dias, oito flexíveis e 16 roteiros de vídeos de rotina, além de ações comerciais e apoio. Os IDs apontam para textos existentes. Oito destinos públicos responderam HTTP 200; isso confirma acesso às páginas, não valida pagamento, autenticação ou atendimento. As condições de produção continuam em aberto.
