import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { COURSE, MODULES } from '../src/lib/academy/course.ts'

const root = join(process.cwd(), 'public/materiais/ugc')
const whop = join(process.cwd(), 'marketing/ugc/whop/aulas')
mkdirSync(root, { recursive: true }); mkdirSync(whop, { recursive: true })
const header = '1M INFLUENCER | KIT GRATUITO PARA CREATORS | 11/12/2026\nMateriais educacionais originais. Adapte a fatos, experiência e condições reais.\n\n'
const files = {
  'roteiros.txt': `12 ROTEIROS PARA ADAPTAR
Em cada modelo, preencha produto, público, demonstração e ação. Não invente experiência, cliente, resultado, promoção ou escassez. Um exemplo de treino deve ser identificado como autoral e sem parceria.

1. DEMONSTRAÇÃO DIRETA
Abertura: Veja como [ação observável] funciona.
Cenas: produto inteiro; sua mão usando; detalhe da ação; resultado visível.
Desenvolvimento: explique um passo e uma característica comprovável.
Fechamento: Confira [informação útil] antes de escolher.

2. UMA DÚVIDA CONCRETA
Abertura: [Produto] cabe em [espaço real]?
Cenas: medir o espaço; mostrar as medidas; testar encaixe.
Desenvolvimento: responda com sua observação, incluindo limitações.
Fechamento: Compare essas medidas com o seu espaço.

3. ROTINA DE USO
Abertura: É assim que uso [objeto] quando [situação real].
Cenas: contexto; preparação; uso; organização depois.
Desenvolvimento: narre a sequência sem prometer resultados universais.
Fechamento: Adapte esse passo à sua rotina.

4. O QUE VEM NA EMBALAGEM
Abertura: Vou mostrar o que veio neste [produto].
Cenas: embalagem; abertura; itens; proporção na mão.
Desenvolvimento: nomeie os itens e confira as especificações.
Fechamento: Veja na oferta quais itens estão incluídos.

5. COMPARAÇÃO OBSERVÁVEL
Abertura: O mesmo espaço, organizado de dois jeitos.
Cenas: situação A e B com o mesmo enquadramento e luz.
Desenvolvimento: mostre as diferenças mensuráveis, sem omitir contexto.
Fechamento: Qual opção faz sentido depende de [condição concreta].

6. UM DETALHE QUE MUDA O USO
Abertura: Este detalhe ajuda na hora de [ação].
Cenas: detalhe; uso em tempo real; plano mostrando o contexto.
Desenvolvimento: explique a característica sem extrapolar o que ela faz.
Fechamento: Confira se sua necessidade é esta.

7. PASSO A PASSO
Abertura: Como [tarefa] em três etapas.
Cenas: preparação; etapa 1; etapa 2; etapa 3.
Desenvolvimento: uma frase para cada etapa; use as instruções do fabricante.
Fechamento: Salve a sequência se ela for útil para você.

8. ANTES DE ESCOLHER
Abertura: Confira estas informações antes de escolher [tipo de produto].
Cenas: medida; material; forma de uso; limite relevante.
Desenvolvimento: diferencie especificação e opinião.
Fechamento: Leia as condições da oferta e compare com sua necessidade.

9. PERGUNTA FREQUENTE
Abertura: Uma dúvida comum sobre [categoria] é [pergunta].
Cenas: pergunta em texto; demonstração; detalhe da resposta.
Desenvolvimento: responda com informação conferida. Não invente que um cliente perguntou.
Fechamento: Consulte a orientação oficial para [ponto específico].

10. MÃOS E NARRAÇÃO
Abertura: comece pela ação principal, sem apresentação longa.
Cenas: mãos preparando, usando e guardando o produto.
Desenvolvimento: narre o que a pessoa consegue ver.
Fechamento: ação compatível com o briefing.

11. EXPERIÊNCIA REAL, COM CONTEXTO
Abertura: Usei [produto] em [situação verdadeira] e observei isto.
Cenas: uso real; detalhe relevante; contexto da experiência.
Desenvolvimento: o que funcionou para você e qual limitação encontrou.
Fechamento: sua experiência pode variar; confira se a proposta combina com você.

12. DUAS ABERTURAS, UM DESENVOLVIMENTO
Abertura A: mostre a ação logo no primeiro quadro.
Abertura B: comece pela pergunta que a ação responde.
Cenas: mantenha demonstração e fechamento semelhantes.
Desenvolvimento: registre hipótese, versão, data e janela de observação.
Fechamento: só declare um vencedor se os dados sustentarem a escolha.

FOLHA PARA PREENCHER
Produto e fato conferido:
Público e situação:
Objetivo:
Abertura A / B:
Fala | imagem | duração:
Identificação comercial / exemplo autoral:
Ação final:
Permissões conferidas:
`,
  'briefing-e-cenas.txt': `BRIEFING DE PRODUÇÃO
Projeto / responsável / data:
Produto e link oficial:
Público e dúvida que o vídeo responde:
Objetivo e critério de avaliação:
Quantidade, duração, proporção e resolução:
Entrega de arquivo, publicação no perfil ou ambos:
Canais, prazo de uso, anúncio pago e território:
Permissão de edição, arquivos brutos e exclusividade:
Uso de imagem ou voz em IA: somente com autorização específica.
Fatos e afirmações comprovados / itens proibidos:
Identificação comercial aplicável:
Remuneração: cachê / permuta / comissão / combinação.
Preço, base da comissão, atribuição, devoluções e prazo de pagamento:
Amostra, frete, devolução e início do prazo:
Datas de roteiro, primeira versão e versão final:
Quantidade de revisões e definição de mudança de escopo:
Responsável por aprovar / prazo de retorno:
Forma de entrega e acesso aos arquivos:
Registro de aceite das condições:

LISTA DE CENAS
Cena | fala/ação | enquadramento | objeto | local | gravada?
01 | situação inicial | | | |
02 | produto inteiro | | | |
03 | detalhe relevante | | | |
04 | demonstração | | | |
05 | resultado observável | | | |
06 | fechamento | | | |

Antes de gravar: lente limpa, bateria, espaço, luz, teste de áudio, produto correto e roteiro aprovado quando previsto.
`,
  'checklist-entrega.txt': `CHECKLIST DE REVISÃO E ENTREGA
[ ] Produto, nome e versão corretos.
[ ] Ideia compreensível desde o começo.
[ ] Demonstração sustenta a fala.
[ ] Fatos, experiência e afirmações conferidos.
[ ] Sem depoimento, promoção ou escassez inventados.
[ ] Áudio compreensível, sem cortes de palavras.
[ ] Imagem legível e ação completa.
[ ] Legendas revisadas, com contraste e tempo para leitura.
[ ] Informações importantes visíveis na prévia do canal.
[ ] Música, imagem, voz e pessoas têm permissões adequadas.
[ ] Identificação comercial / de IA revisada conforme o caso.
[ ] Formato, duração e versões atendem ao briefing.
[ ] Arquivo exportado assistido do início ao fim.
[ ] Link testado sem login pessoal.
[ ] Acesso limitado ao que foi combinado.
[ ] Nome: projeto_ideia_versao_data.
[ ] Mensagem informa o que mudou e qual retorno é esperado.
[ ] Original e aceite guardados.
[ ] Aprovação e pagamento acompanhados separadamente.

MENSAGEM DE ENTREGA
Projeto:
Versão:
Link:
O que foi entregue / ajustado:
Dúvidas:
Próximo passo e data combinada:
`,
  'proposta.txt': `MODELO EDUCACIONAL DE PROPOSTA
Este roteiro ajuda a negociar. Não substitui um contrato nem avaliação jurídica do caso. Não envie com campos em branco como se fossem condições acordadas.

Partes e responsáveis:
Projeto / data / validade da proposta:
Objetivo:
Entregas (quantidade, duração, formato e versões):
Publicação no perfil do creator: incluída? Quais canais e datas?
Etapas: briefing, recebimento do produto, roteiro, gravação, edição e entrega.
Cronograma e dependências:
Revisões incluídas e prazo para solicitá-las:
O que exige novo orçamento (ex.: nova ideia, produto ou refilmagem fora do briefing):

PREÇO
Horas de pesquisa/roteiro:
Horas de gravação/edição:
Atendimento e revisão:
Custos diretos e tributos aplicáveis:
Cachê de produção:
Direitos/licenças adicionais:
Total e forma de pagamento:
Condições de cancelamento e atraso a negociar:

USO DO CONTEÚDO
Canais autorizados:
Prazo e território:
Uso orgânico / anúncio pago:
Uso a partir do perfil do creator (Spark Ads ou equivalente): autorização e duração a combinar.
Permissão de cortes, adaptações e novas versões:
Arquivos brutos e projeto editável: incluídos ou não?
Exclusividade (categoria, duração e contrapartida):
Autorização para portfólio:
Uso de imagem e voz para treinamento, clonagem ou novas gerações com IA: negociar expressamente; não presumir autorização.

SE HOUVER AFILIAÇÃO
Percentual e base:
Sistema e janela de atribuição:
Pedidos elegíveis / cancelamentos / devoluções:
Quem calcula e paga / prazo / documentação:
Como esclarecer divergências:

Aceite escrito das partes e ajuste contratual antes de produzir.
`,
  'plano-sete-dias.txt': `PLANO DE PRÁTICA EM SETE DIAS
Adapte o ritmo à sua disponibilidade. Use itens que já tem. O objetivo é um portfólio inicial; não há promessa de contratação.

DIA 1 | ESCOLHER
Escolha um produto conhecido, uma pessoa e uma dúvida. Confira fatos e limites.
Entrega: uma frase com a ideia de cada um de três vídeos.

DIA 2 | ESCREVER
Pesquise estruturas sem copiar o conteúdo. Faça fala e cenas lado a lado.
Entrega: demonstração, rotina e resposta a dúvida; duas aberturas para uma peça.

DIA 3 | GRAVAR
Teste luz e áudio. Grave por cenário e nomeie os arquivos.
Entrega: cenas suficientes para as três peças.

DIA 4 | EDITAR
Monte a sequência, corte repetições e revise as legendas.
Entrega: três primeiras versões.

DIA 5 | REVISAR
Use o checklist. Confira afirmações, permissões, formato e arquivo final.
Entrega: três peças identificadas como exemplos autorais quando aplicável.

DIA 6 | MOSTRAR
Organize a página gratuita, contexto dos exemplos e links acessíveis.
Entrega: uma página de portfólio compartilhável.

DIA 7 | APRESENTAR
Escreva uma ideia para uma marca compatível e organize sua proposta.
Entrega: apresentação curta e uma melhoria definida para a semana seguinte.

Antes de enviar abordagem, confira o canal e as regras do serviço usado. Na comunidade 1M, a inscrição é separada, gratuita, a partir de 18 anos e sujeita a análise.
`,
  'LEIA-ME.txt': `O QUE TEM NESTE KIT
roteiros.txt: 12 estruturas originais com cenas.
briefing-e-cenas.txt: escopo e gravação.
checklist-entrega.txt: revisão e envio.
proposta.txt: roteiro de negociação, sem substituir contrato.
plano-sete-dias.txt: desafio de portfólio.
controle-conteudos.csv: cabeçalhos para preencher na sua planilha. Separador ponto e vírgula; UTF-8. Não há dados de alunos, leads nem resultados fictícios.
formacao-completa.txt: as 24 aulas em texto, incluindo exercícios e gabaritos.

Na planilha, use datas AAAA-MM-DD, registre a fonte e a janela de observação. Deixe métricas desconhecidas em branco. Não compare vendas de sistemas/janelas diferentes como se fossem o mesmo resultado. Este CSV não conecta suas redes, não contém fórmulas nem calcula comissões.
Curso: /aprender/tiktok-ugc | Materiais: /ugc/materiais
Este material original pode ser usado na sua preparação e em seus próprios projetos. Não inclui conteúdo proprietário de cursos de terceiros.
`,
}
for (const [name, content] of Object.entries(files)) writeFileSync(join(root,name), header + content, 'utf8')
const columns = ['Projeto','Creator','Canal de origem','Produto','Ideia','Versão','Status','Prazo AAAA-MM-DD','Data de entrega AAAA-MM-DD','Link de conteúdo','Janela de observação','Fonte dos dados','Impressões','Visualizações','Cliques','Vendas elegíveis','GMV BRL','Custo de produção BRL','Mídia BRL','Comissão BRL','Direitos até AAAA-MM-DD','Próxima melhoria']
writeFileSync(join(root, 'controle-conteudos.csv'), '\ufeff' + columns.join(';') + '\r\n', 'utf8')
let manual = header + COURSE.title + '\n\n' + COURSE.description + '\n\nFormação de leitura e prática. Progresso pessoal, sem certificação profissional ou garantia de contratação.\n\n'
let count = 0
for (const [moduleIndex, module] of MODULES.entries()) {
  manual += `\nMÓDULO ${moduleIndex+1}: ${module.title}\n${module.description}\n\n`
  for (const lesson of module.lessons) {
    count++
    const text = `AULA ${count}: ${lesson.title}\nObjetivo: ${lesson.outcome}\nTempo aproximado com prática: ${lesson.minutes} minutos\n\n` + lesson.sections.map(section => `${section.title}\n${section.body}\n`).join('\n') + `\nEXEMPLO\n${lesson.example}\n\nEXERCÍCIO\n` + lesson.exercise.map((item,i) => `${i+1}. ${item}`).join('\n') + `\n\nCONFIRA SEU ENTENDIMENTO\n${lesson.question.prompt}\n` + lesson.question.options.map((item,i) => `${i+1}. ${item}`).join('\n') + `\n\nGABARITO\n${lesson.question.answer+1}. ${lesson.question.explanation}\n\n`
    manual += text
    writeFileSync(join(whop, `${String(count).padStart(2,'0')}-${lesson.slug}.txt`), text.trimEnd() + '\n', 'utf8')
  }
}
manual += '\nFONTES OFICIAIS\n' + COURSE.sources.map(source => `${source.label}\n${source.href}`).join('\n\n')
writeFileSync(join(root,'formacao-completa.txt'), manual, 'utf8')
writeFileSync(join(whop,'../curso.json'), JSON.stringify({ ...COURSE, modules: MODULES }, null, 2), 'utf8')
execFileSync('python', ['-c', "from pathlib import Path; import zipfile; root=Path('public/materiais/ugc'); names=['LEIA-ME.txt','roteiros.txt','briefing-e-cenas.txt','checklist-entrega.txt','proposta.txt','plano-sete-dias.txt','controle-conteudos.csv','formacao-completa.txt']; z=zipfile.ZipFile(root/'kit-creator-1m.zip','w',zipfile.ZIP_DEFLATED); [z.write(root/n,n) for n in names]; z.close(); z=zipfile.ZipFile(root/'kit-creator-1m.zip'); assert z.testzip() is None"], { stdio: 'pipe' })
console.log(JSON.stringify({ lessons: count, publicFiles: Object.keys(files).length+2, zipFiles: 8 }))
