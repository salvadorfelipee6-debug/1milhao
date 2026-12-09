import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { Workbook, SpreadsheetFile } from '@oai/artifact-tool';

// Run a copy from the task runtime junction, with the repository as cwd.
const root = process.cwd();
const dataDir = path.join(root, 'marketing', 'operacao');
const qaDir = path.join(root, '.impeccable', 'qa', 'marketing-runtime');
const outDir = path.join(root, 'outputs', '1m-distribuicao-20261209');
await Promise.all([fs.mkdir(qaDir, { recursive: true }), fs.mkdir(outDir, { recursive: true })]);
const data = JSON.parse(await fs.readFile(path.join(dataDir, 'dados-operacao.json'), 'utf8'));
assert.equal(data.calendar.length, 30);
assert.equal(data.calendar.filter(x => x.flex).length, 8);
assert.deepEqual(data.calendar.map(x => x.day), Array.from({ length: 30 }, (_, i) => i + 1));
assert.ok(data.channels.every(x => data.sources.includes(x.source)));

const wb = Workbook.create();
const sheets = Object.fromEntries(['Inicio', 'Custos', 'Canais', 'Calendario', 'Vendas', 'Resultados'].map(n => [n, wb.worksheets.add(n)]));
const palette = { ink: '#172033', blue: '#2544D8', paper: '#F5F7FB', line: '#DDE3EF', input: '#FFF2C6', white: '#FFFFFF', muted: '#53627A', red: '#A32036' };
const money = '"R$" #,##0.00';
const dateFormat = 'dd/mm/yyyy';
const col = n => { let s = ''; for (let v = n; v; v = Math.floor((v - 1) / 26)) s = String.fromCharCode(65 + (v - 1) % 26) + s; return s; };
const val = (s, a, v) => s.getRange(a).values = [[v]];
const formula = (s, a, f) => s.getRange(a).formulas = [[f]];
function merge(s, a, text) { s.mergeCells(a); val(s, a.split(':')[0], text); }
function base(s, widths, rows, title, note) {
  const last = col(widths.length);
  s.showGridLines = false; s.tabColor = palette.blue;
  const area = s.getRange(`A1:${last}${rows}`);
  area.format.font = { name: 'Arial', size: 10, color: palette.ink };
  area.format.fill = palette.white; area.format.rowHeight = 26;
  area.format.verticalAlignment = 'center'; area.format.wrapText = true;
  widths.forEach((w, i) => s.getRange(`${col(i + 1)}1:${col(i + 1)}${rows}`).format.columnWidthPx = w);
  merge(s, `A1:${last}2`, title);
  s.getRange(`A1:${last}2`).format.fill = palette.blue;
  s.getRange(`A1:${last}2`).format.font = { name: 'Arial', size: 18, bold: true, color: palette.white };
  merge(s, `A3:${last}4`, note);
  s.getRange(`A3:${last}4`).format.font = { name: 'Arial', size: 10, color: palette.muted };
  s.getRange(`A3:${last}4`).format.fill = palette.paper;
}
function header(s, r, labels) {
  const a = `A${r}:${col(labels.length)}${r}`;
  s.getRange(a).values = [labels];
  s.getRange(a).format.fill = palette.ink;
  s.getRange(a).format.font = { name: 'Arial', size: 10, bold: true, color: palette.white };
  s.getRange(a).format.horizontalAlignment = 'center';
  s.getRange(a).format.rowHeight = 36;
}
function input(s, a) { s.getRange(a).format.fill = palette.input; }
function calc(s, a) { s.getRange(a).format.fill = palette.paper; s.getRange(a).format.font = { name: 'Arial', size: 10, color: palette.blue }; }
function table(s, a, name) { const t = s.tables.add(a, true, name); t.showFilterButton = true; return t; }
function list(s, a, values) { s.getRange(a).dataValidation = { rule: { type: 'list', values } }; }
function number(s, a, format = '#,##0') { s.getRange(a).setNumberFormat(format); s.getRange(a).format.horizontalAlignment = 'right'; }

// Main view: summaries and one authoritative start date and site address.
const start = sheets.Inicio;
base(start, [210, 150, 40, 175, 160, 150, 145, 150], 33, '1M Influencer | Operação de distribuição e vendas', 'Modelo de 09/12/2026. Amarelo: preencher. Claro: cálculo. Sem resultados ou contatos fictícios. D1 só começa com operação apta.');
val(start, 'A5', 'D1 da operação'); input(start, 'B5'); number(start, 'B5', dateFormat);
merge(start, 'D5:H5', 'Defina a data quando puder iniciar. Datas do calendário serão calculadas.');
val(start, 'A6', 'Site (sem barra final)'); merge(start, 'B6:H6', data.baseUrl); input(start, 'B6:H6');
header(start, 9, ['Resumo', '', '', 'Valor', '', 'Como interpretar', '', '']);
const summary = [
  ['Oportunidades registradas', '=IF(COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"<>")=0,"Sem registros",COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"<>"))', 'Inclui pesquisa; não equivale a leads interessados.'],
  ['Propostas em discussão', '=IF(COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"<>")=0,"Sem registros",COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"Proposta")+COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"Negociação"))', 'Somente etapas Proposta e Negociação.'],
  ['Oportunidades fechadas', '=IF(COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"<>")=0,"Sem registros",COUNTIFS(Vendas!B8:B57,"<>",Vendas!D8:D57,"Fechado"))', 'Aceite formal; não comprova recebimento.'],
  ['Recebido conferido', '=IF(COUNT(Vendas!M8:M57)=0,"Sem conferência",SUM(Vendas!M8:M57))', 'Acumulado por oportunidade; conferir com comprovantes.'],
  ['Publicações registradas', '=IF(COUNT(Resultados!H8:H47)=0,"Sem dados",SUM(Resultados!H8:H47))', 'Eventos com consentimento; não são pessoas únicas.'],
  ['Briefings enviados', '=IF(COUNT(Resultados!I8:I47)=0,"Sem dados",SUM(Resultados!I8:I47))', 'Eventos registrados; não são contratos.']
];
summary.forEach(([label, f, note], i) => {
  const r = 10 + i; merge(start, `A${r}:C${r}`, label); start.mergeCells(`D${r}:E${r}`); formula(start, `D${r}`, f); calc(start, `D${r}:E${r}`); merge(start, `F${r}:H${r}`, note); start.getRange(`A${r}:H${r}`).format.rowHeight = 35;
});
number(start, 'D13', money);
header(start, 18, ['Condição da operação', '', '', 'Estado manual', '', 'Responsável / próxima ação', '', '']);
['Segurança e login de produção', 'Identificação e atendimento', 'Administração da comunidade', 'Pagamento e retorno de compra', 'Contas sociais e links'].forEach((label, i) => {
  const r = 19 + i; merge(start, `A${r}:C${r}`, label); merge(start, `D${r}:E${r}`, 'Pendente'); input(start, `D${r}:E${r}`); list(start, `D${r}`, ['Pendente', 'Em validação', 'Apto']); merge(start, `F${r}:H${r}`, ''); input(start, `F${r}:H${r}`); start.getRange(`A${r}:H${r}`).format.rowHeight = 35;
});
merge(start, 'A26:H27', 'Prioridade: Instagram e TikTok com demonstrações; parcerias e conversas com marcas. Até quatro vídeos originais/semana, adaptados. Com baixa capacidade, reduzir para dois. Mídia paga sem orçamento aprovado.');
merge(start, 'A29:H30', 'Use Custos para cotar; Canais para conferir links; Calendario para produzir; Vendas para registrar próximas ações; Resultados para conferência semanal. Os estados acima não são testes automáticos e não liberam vendas sozinhos.');
merge(start, 'A32:H33', 'Fontes do produto e impedimentos: PRODUCT.md e LANCAMENTO.md. Plano e mensagens: marketing/PLANO-DE-MIDIA.md e marketing/VENDAS-E-PARCERIAS.md. Não publicar dados pessoais desta cópia.');
start.freezePanes.freezeRows(6);

// Pilot quotation: inputs and financial logic in the same sheet.
const costs = sheets.Custos;
base(costs, [350, 155, 22, 260, 150, 190], 34, 'Cotação de piloto | Custos e contribuição', '3 criadores × 1 vídeo é hipótese editável, sem reserva ou preço aprovado. Custos desconhecidos ficam vazios; use zero somente quando conferido. Margem não é lucro líquido.');
val(costs, 'A6', 'Preço de referência'); formula(costs, 'B6', '=IF(ISNUMBER(B26),B26,"A cotar")'); calc(costs, 'B6'); number(costs, 'B6', money);
merge(costs, 'D6:E6', 'Contribuição da oferta'); formula(costs, 'F6', '=IF(ISNUMBER(B28),B28,"A cotar")'); calc(costs, 'F6'); number(costs, 'F6', money);
header(costs, 9, ['Entradas de cotação', 'Valor', '', 'O que conferir', '', '']);
const costInputs = [
  ['Criadores', 3, 'Hipótese de quantidade; confirmar perfis e disponibilidade.'],
  ['Vídeos por criador', 1, 'Hipótese. Distinguir produção de publicação no perfil.'],
  ['Cachê por vídeo', null, 'Cotação real; não inclui direitos extras se separados abaixo.'],
  ['Edição por vídeo', null, 'Preencher zero se já incluída no cachê, sem duplicar.'],
  ['Direitos adicionais — total', null, 'Período, canais, território, anúncios e exclusividade.'],
  ['Horas de gestão', null, 'Briefing, seleção, coordenação e revisão.'],
  ['Custo por hora de gestão', null, 'Custo interno ou contratado; conferir sem duplicação.'],
  ['Logística — total', null, 'Amostras, frete e devoluções assumidos pela 1M.'],
  ['Outros custos diretos', null, 'Discriminar; preencher zero se não houver.'],
  ['Tributos sobre preço', null, 'Percentual a confirmar com responsável; não inventar regime.'],
  ['Taxa de recebimento', null, 'Percentual efetivo sobre o preço, se aplicável.'],
  ['Contribuição desejada', null, 'Após os custos listados, antes de despesas gerais omitidas.'],
  ['Preço que será proposto', null, 'Opcional: preço escolhido para avaliar contribuição.']
];
costInputs.forEach(([label, v, note], i) => { const r = i + 10; val(costs, `A${r}`, label); val(costs, `B${r}`, v); input(costs, `B${r}`); merge(costs, `D${r}:F${r}`, note); costs.getRange(`A${r}:F${r}`).format.rowHeight = 34; });
costs.dataValidations.add({ range: 'B10:B11', rule: { type: 'whole', operator: 'between', formula1: 1, formula2: 1000 } });
number(costs, 'B12:B14', money); number(costs, 'B15', '0.0'); number(costs, 'B16:B18', money); number(costs, 'B19:B21', '0.0%'); number(costs, 'B22', money);
const builds = [
  ['Vídeos no escopo', '=IF(AND(COUNT(B10:B11)=2,MIN(B10:B11)>=1,INT(B10)=B10,INT(B11)=B11),B10*B11,"")'],
  ['Custo direto total', '=IF(AND(ISNUMBER(B24),COUNT(B12:B18)=7,MIN(B12:B18)>=0),B24*(B12+B13)+B14+B15*B16+B17+B18,"")'],
  ['Preço de referência', '=IF(AND(ISNUMBER(B25),COUNT(B19:B21)=3,MIN(B19:B21)>=0,SUM(B19:B21)<1),ROUNDUP(B25/(1-SUM(B19:B21)),2),"")'],
  ['Tributos + taxas da oferta', '=IF(AND(ISNUMBER(B22),B22>0,COUNT(B19:B20)=2,MIN(B19:B20)>=0,SUM(B19:B20)<1),B22*SUM(B19:B20),"")'],
  ['Contribuição da oferta', '=IF(AND(ISNUMBER(B25),ISNUMBER(B27)),B22-B25-B27,"")'],
  ['Contribuição / preço', '=IF(AND(ISNUMBER(B28),B22>0),B28/B22,"")'],
  ['Situação da cotação', '=IF(AND(COUNT(B19:B21)=3,OR(MIN(B19:B21)<0,SUM(B19:B21)>=1)),"Rever percentuais",IF(NOT(ISNUMBER(B26)),"Preencher cotações",IF(NOT(ISNUMBER(B29)),"Referência calculada",IF(B29<B21,"Oferta abaixo da contribuição desejada","Oferta atende à contribuição desejada"))))']
];
builds.forEach(([label, f], i) => { const r = 24 + i; val(costs, `A${r}`, label); formula(costs, `B${r}`, f); calc(costs, `B${r}`); costs.getRange(`A${r}:B${r}`).format.rowHeight = r === 30 ? 62 : 29; });
number(costs, 'B25:B28', money); number(costs, 'B29', '0.0%');
merge(costs, 'D24:F27', 'Preço de referência = custo direto ÷ (1 − tributos − taxa − contribuição desejada). A soma dos três percentuais precisa ser menor que 100%. Custos fixos por recebimento, se existirem, entram como custo direto.');
merge(costs, 'D29:F32', 'Conferir com cotações e documentos reais antes de enviar. Este cálculo não estima vendas, alcance ou retorno. Direitos e pagamentos dependem de acordo. Identificação do operador e contato oficial continuam pendentes.');
costs.getRange('B30').conditionalFormats.addCustom('B30="Rever percentuais"', { fill: '#FCE0E5', font: { color: palette.red } });
costs.freezePanes.freezeRows(9);

// Channel register; complete UTMs are operational labels, not implemented attribution.
const channels = sheets.Canais;
base(channels, [85, 170, 220, 230, 105, 170, 440, 310, 440], 20, 'Canais | Prioridades e destinos', 'O site guarda origem ampla; não guarda campanha, mídia, peça ou parceiro. Links completos organizam o trabalho. Não contêm dados pessoais. org01 é código-modelo; substituir quando houver parceiro que aceitou.');
header(channels, 6, ['Prioridade', 'Canal', 'Papel', 'Cadência proposta', 'Origem', 'Destino', 'Link de operação', 'Condição para usar', 'Fonte oficial / regra do canal']);
data.channels.forEach((c, i) => {
  const r = i + 7;
  const medium = c.name.startsWith('Parcerias') ? 'partner' : c.name.startsWith('Mídia') ? 'cpc' : c.source === 'other' ? 'referral' : 'organic_social';
  const suffix = `${c.path}?${new URLSearchParams({ utm_source: c.source, utm_medium: medium, utm_campaign: c.campaign, utm_content: c.content })}`;
  const sample = new URL(data.baseUrl + suffix); assert.equal(sample.searchParams.get('utm_source'), c.source);
  channels.getRange(`A${r}:I${r}`).values = [[c.priority, c.name, c.role, c.cadence, c.source, c.path, null, c.gate, c.reference]];
  formula(channels, `G${r}`, `=IF(Inicio!$B$6="","",Inicio!$B$6&"${suffix}")`);
  channels.getRange(`A${r}:I${r}`).format.rowHeight = 90;
});
table(channels, `A6:I${6 + data.channels.length}`, 'Canais1M'); channels.getRange(`A7:I${6 + data.channels.length}`).format.horizontalAlignment = 'left'; calc(channels, `G7:G${6 + data.channels.length}`);
channels.freezePanes.freezeRows(6); channels.freezePanes.freezeColumns(2);

// Production calendar. Flexible days are a quarter of the month, not invented demand.
const calendar = sheets.Calendario;
base(calendar, [55, 105, 180, 130, 120, 310, 190, 290, 350, 125, 140, 280], 38, 'Calendário | 30 dias de execução', 'D1 vem da aba Inicio; sem data definida, as datas ficam vazias. Oito dias flexíveis. Até quatro vídeos originais/semana, com adaptações; não são quatro vídeos novos por rede. R08 e anúncios de pixels ficam em espera.');
header(calendar, 7, ['Dia', 'Data', 'Canais / frente', 'Pilar', 'Peça', 'Abertura / pauta', 'Destino', 'Condição', 'Tarefa', 'Estado', 'Responsável', 'URL publicada / registro']);
data.calendar.forEach((c, i) => {
  const r = i + 8;
  calendar.getRange(`A${r}:L${r}`).values = [[c.day, null, c.channels, c.pillar, c.id, c.hook, c.path, c.gate, c.task, 'A preparar', null, null]];
  formula(calendar, `B${r}`, `=IF(ISNUMBER(Inicio!$B$5),Inicio!$B$5+A${r}-1,"")`);
  calendar.getRange(`A${r}:L${r}`).format.rowHeight = 76;
  if (c.flex) calendar.getRange(`C${r}:I${r}`).format.fill = palette.paper;
});
table(calendar, 'A7:L37', 'Calendario1M'); calendar.getRange('A8:L37').format.horizontalAlignment = 'left'; number(calendar, 'A8:A37'); calc(calendar, 'B8:B37'); number(calendar, 'B8:B37', dateFormat); input(calendar, 'J8:L37');
list(calendar, 'J8:J37', ['A preparar', 'Em produção', 'Em revisão', 'Apto para publicar', 'Publicado', 'Pausado']);
calendar.freezePanes.freezeRows(7); calendar.freezePanes.freezeColumns(2);

// Commercial pipeline: no prospects fabricated, no personal data populated.
const sales = sheets.Vendas;
base(sales, [90, 190, 320, 140, 290, 110, 140, 130, 140, 120, 350, 190, 150], 59, 'Vendas | Oportunidades e próximas ações', 'Uma linha por oportunidade. Pesquisa não é lead interessado. Preencha empresa e etapa. Recebido é total acumulado, conferido com comprovantes; não some novamente parcelas já incluídas. Linhas vazias não geram alertas.');
header(sales, 7, ['ID interno', 'Empresa', 'Demanda / origem / canal', 'Etapa', 'Próxima ação', 'Data retorno', 'Responsável', 'Valor proposto', 'Recebido acumulado', 'Conferido em', 'Observação / fonte pública', 'Próxima ação / atenção', 'Recebido válido']);
const stages = ['Pesquisa', 'Contato', 'Diagnóstico', 'Briefing', 'Proposta', 'Negociação', 'Fechado', 'Pausado', 'Perdido'];
for (let r = 8; r <= 57; r++) {
  formula(sales, `L${r}`, `=IF(B${r}="","",IF(D${r}="","Defina etapa",IF(OR(D${r}="Fechado",D${r}="Pausado",D${r}="Perdido"),"",IF(E${r}="","Defina próxima ação",IF(NOT(ISNUMBER(F${r})),"Defina data",IF(F${r}<TODAY(),"Retorno vencido","Em dia"))))))`);
  formula(sales, `M${r}`, `=IF(AND(B${r}<>"",D${r}<>"",ISNUMBER(I${r}),I${r}>=0,ISNUMBER(J${r})),I${r},"")`);
}
table(sales, 'A7:M57', 'Vendas1M'); sales.getRange('A8:M57').format.horizontalAlignment = 'left'; input(sales, 'A8:K57'); calc(sales, 'L8:M57'); list(sales, 'D8:D57', stages);
number(sales, 'F8:F57', dateFormat); number(sales, 'J8:J57', dateFormat); number(sales, 'H8:I57', money); number(sales, 'M8:M57', money); sales.getRange('A8:M57').format.rowHeight = 62;
sales.getRange('L8:L57').conditionalFormats.addCustom('L8="Retorno vencido"', { fill: '#FCE0E5', font: { color: palette.red, bold: true } });
sales.freezePanes.freezeRows(7); sales.freezePanes.freezeColumns(2);

// Results are input actuals, by equal period and broad source only.
const results = sheets.Resultados;
base(results, [95, 105, 105, 115, 135, 135, 145, 150, 150, 150, 165, 165], 49, 'Resultados | Conferência de 30 dias', 'Preenchimento manual por origem e período. Vazio = desconhecido; zero = conferido. Eventos não são pessoas únicas. Cliques das redes e eventos do site têm populações diferentes. Inscrições válidas vêm do registro administrativo.');
val(results, 'A5', 'Gasto total'); formula(results, 'B5', '=IF(COUNT(E8:E47)=0,"Sem dados",SUM(E8:E47))'); number(results, 'B5', money);
val(results, 'E5', 'Publicações'); formula(results, 'F5', '=IF(COUNT(H8:H47)=0,"Sem dados",SUM(H8:H47))');
val(results, 'I5', 'Briefings'); formula(results, 'J5', '=IF(COUNT(I8:I47)=0,"Sem dados",SUM(I8:I47))');
header(results, 7, ['Período', 'Início', 'Fim', 'Origem', 'Gasto real', 'Cliques na rede', 'Inícios do editor', 'Publicações registradas', 'Briefings enviados', 'Inscrições válidas', 'Custo / publicação', 'Custo / briefing']);
let resultRow = 8;
for (let week = 1; week <= 5; week++) {
  const first = (week - 1) * 7; const last = Math.min(week * 7 - 1, 29);
  for (const source of data.sources) {
    const r = resultRow++;
    results.getRange(`A${r}:J${r}`).values = [[week === 5 ? 'D29–30' : `Semana ${week}`, null, null, source, null, null, null, null, null, null]];
    formula(results, `B${r}`, `=IF(ISNUMBER(Inicio!$B$5),Inicio!$B$5+${first},"")`);
    formula(results, `C${r}`, `=IF(ISNUMBER(Inicio!$B$5),Inicio!$B$5+${last},"")`);
    formula(results, `K${r}`, `=IF(AND(ISNUMBER(E${r}),ISNUMBER(H${r}),E${r}>=0,H${r}>0),E${r}/H${r},"n.a.")`);
    formula(results, `L${r}`, `=IF(AND(ISNUMBER(E${r}),ISNUMBER(I${r}),E${r}>=0,I${r}>0),E${r}/I${r},"n.a.")`);
  }
}
table(results, 'A7:L47', 'Resultados1M'); results.getRange('A8:L47').format.horizontalAlignment = 'left'; calc(results, 'B8:C47'); input(results, 'E8:J47'); calc(results, 'K8:L47');
number(results, 'B8:C47', dateFormat); number(results, 'E8:E47', money); number(results, 'F8:J47'); number(results, 'K8:L47', money); results.getRange('A8:L47').format.rowHeight = 31;
results.freezePanes.freezeRows(7); results.freezePanes.freezeColumns(4);

// Behavioral checks: financial bounds, missing-vs-zero, dated returns, summaries and dates.
const value = (s, a) => s.getRange(a).values[0][0];
assert.equal(value(costs, 'B26'), '');
assert.equal(value(calendar, 'B8'), '');
assert.equal(value(results, 'K8'), 'n.a.');
assert.equal(value(sales, 'L8'), '');
assert.equal(value(start, 'D10'), 'Sem registros');
costs.getRange('B12:B22').values = [[200], [50], [100], [2], [50], [30], [20], [0.06], [0.04], [0.20], [1500]];
assert.equal(value(costs, 'B25'), 1000);
assert.equal(value(costs, 'B26'), 1428.58);
assert.equal(value(costs, 'B28'), 350);
assert.ok(Math.abs(value(costs, 'B29') - 350 / 1500) < 1e-10);
val(costs, 'B21', 0.9); assert.equal(value(costs, 'B26'), ''); assert.equal(value(costs, 'B30'), 'Rever percentuais');
val(costs, 'B21', 0.2); val(costs, 'B12', 0); assert.equal(value(costs, 'B25'), 400);
val(costs, 'B12', -1); assert.equal(value(costs, 'B25'), '');
costs.getRange('B12:B22').clear({ applyTo: 'contents' });
val(start, 'B5', new Date('2026-12-10T00:00:00Z'));
const firstDate = value(calendar, 'B8'); const finalDate = value(calendar, 'B37');
const dateNumber = x => x instanceof Date ? x.getTime() / 86400000 : Number(x);
assert.equal(dateNumber(finalDate) - dateNumber(firstDate), 29);
assert.equal(dateNumber(value(results, 'C47')) - dateNumber(value(results, 'B47')), 1);
start.getRange('B5').clear({ applyTo: 'contents' });
val(results, 'E8', 0); val(results, 'H8', 2); val(results, 'I8', 1);
assert.equal(value(results, 'K8'), 0); assert.equal(value(results, 'L8'), 0);
val(results, 'E8', 100); assert.equal(value(results, 'K8'), 50);
val(results, 'H8', 0); assert.equal(value(results, 'K8'), 'n.a.');
results.getRange('E8:J8').clear({ applyTo: 'contents' });
val(sales, 'B8', 'Teste interno temporário'); val(sales, 'D8', 'Proposta');
assert.equal(value(start, 'D11'), 1); assert.equal(value(sales, 'L8'), 'Defina próxima ação');
val(sales, 'E8', 'Conferir escopo'); assert.equal(value(sales, 'L8'), 'Defina data');
val(sales, 'F8', new Date('2000-01-01T00:00:00Z')); assert.equal(value(sales, 'L8'), 'Retorno vencido');
val(sales, 'I8', 0); val(sales, 'J8', new Date('2026-12-09T00:00:00Z')); assert.equal(value(start, 'D13'), 0);
val(sales, 'I8', 200); assert.equal(value(start, 'D13'), 200);
val(sales, 'D8', 'Fechado'); assert.equal(value(start, 'D12'), 1); assert.equal(value(sales, 'L8'), '');
sales.getRange('A8:K8').clear({ applyTo: 'contents' });
wb.recalculate();
assert.equal(value(start, 'D13'), 'Sem conferência'); assert.equal(value(costs, 'B26'), '');
assert.equal(value(calendar, 'B8'), ''); assert.equal(value(results, 'B8'), '');
const errorPattern = /^#(REF!|DIV\/0!|VALUE!|NAME\?|N\/A|NUM!|NULL!|SPILL!|CALC!)/;
let formulaCount = 0;
for (const [name, sheet] of Object.entries(sheets)) {
  const used = sheet.getUsedRange();
  for (const row of used.values) for (const v of row) assert.ok(!errorPattern.test(String(v ?? '')), `${name}: ${v}`);
  for (const row of used.formulas) for (const f of row) if (f) formulaCount++;
}
await fs.writeFile(path.join(qaDir, 'verification.json'), JSON.stringify({ sheets: Object.keys(sheets), formulaCount, days: 30, flexibleDays: 8, resultRows: 40, crmRows: 50, checks: 'passed', costsAndActuals: 'blank inputs restored' }, null, 2));
const inspection = await wb.inspect({ kind: 'table', range: 'Custos!A24:B30', include: 'values,formulas', tableMaxRows: 8, tableMaxCols: 2, maxChars: 4500 });
await fs.writeFile(path.join(qaDir, 'inspection.ndjson'), inspection.ndjson);

const views = [
  ['Inicio', 'A1:H33', 'inicio'], ['Custos', 'A1:F32', 'custos'],
  ['Canais', 'A1:I17', 'canais'], ['Canais', 'G6:I10', 'canais-links'],
  ['Calendario', 'A1:L14', 'calendario'], ['Calendario', 'H7:L14', 'calendario-execucao'],
  ['Vendas', 'A1:M12', 'vendas'], ['Vendas', 'H7:M12', 'vendas-valores'],
  ['Resultados', 'A1:L16', 'resultados']
];
for (const [sheetName, range, slug] of views) {
  const png = await wb.render({ sheetName, range, scale: 1.2, format: 'png' });
  await fs.writeFile(path.join(qaDir, `${slug}.png`), new Uint8Array(await png.arrayBuffer()));
}
const file = await SpreadsheetFile.exportXlsx(wb);
await file.save(path.join(outDir, 'Operacao-1M.xlsx'));
const escapeCsv = x => `"${String(x ?? '').replaceAll('"', '""')}"`;
const csv = [['Dia relativo', 'Canais', 'Pilar', 'Peça', 'Abertura / pauta', 'Destino', 'Condição', 'Tarefa', 'Flexível'], ...data.calendar.map(x => [x.day, x.channels, x.pillar, x.id, x.hook, x.path, x.gate, x.task, x.flex ? 'Sim' : 'Não'])].map(row => row.map(escapeCsv).join(',')).join('\r\n');
await fs.writeFile(path.join(dataDir, 'CALENDARIO-30-DIAS.csv'), '\uFEFF' + csv + '\r\n', 'utf8');
console.log(JSON.stringify({ output: path.join(outDir, 'Operacao-1M.xlsx'), formulaCount, previews: views.length, checks: 'passed' }));
