# Design sênior: como o agente desenha na 1M

**A identidade vigente está em `DESIGN.md`**: papel frio `#f6f7fb`, tinta `#161b26`, cobalto `#2544d8`, amarelo `#ffe24b`, títulos em Archivo e leitura/controles em Inter, com escala de espaçamento e componentes definidos. O mapa e as prévias de pixels mantêm a superfície escura. A paleta escura com dourado e rosa citada nas convenções antigas do `CLAUDE.md` (julho de 2026) é histórica; não reintroduzir.

Para executar, carregar `refactoring-ui`, `ux-heuristics` e `design-everyday-things` (no repositório) e, quando disponíveis na máquina, `impeccable`, `emil-design-eng` e `redesign-existing-projects`.

## O que um designer sênior faz diferente

1. **Começa pela tarefa, não pela tela.** Quem chega, de onde, com qual dúvida, e qual é a única ação que importa ali.
2. **Desenha o funil, não a página.** Anúncio → página → formulário → confirmação → e-mail → próximo passo contam a mesma história.
3. **Decide e justifica.** Toda escolha visual tem motivo (hierarquia, leitura, conversão, acessibilidade).
4. **Projeta os estados.** Vazio, carregando, erro, sucesso, primeira vez, mobile, teclado. Estado vazio honesto é produto, não sobra.
5. **Revisa no tamanho real de uso.** Celular primeiro: creators e o público deles vivem no celular.
6. **Mede depois.** Uma mudança de layout é uma hipótese; ligar a um evento do funil.

## Fundamentos de escola

**Refactoring UI** (Adam Wathan e Steve Schoger): hierarquia por peso e cor antes de tamanho; começar com espaço demais e tirar; escala fixa de espaçamento e tipo; cinzas com leve matiz da marca; poucas sombras com propósito; rótulos rebaixados e dados em destaque.

**Heurísticas de Nielsen (NN/g):** visibilidade do estado do sistema; linguagem do usuário; controle e saída fácil; consistência; prevenção de erro; reconhecer em vez de lembrar; atalhos para quem já sabe; estética mínima; erros que explicam e resolvem; ajuda contextual.

**Don Norman** (*The Design of Everyday Things*): affordance e significante (parece clicável porque é); mapeamento natural; restrições que evitam erro; feedback imediato; modelo mental coerente.

**Leis de UX** (Jon Yablonski): Hick (menos opções, decisão mais rápida); Fitts (alvo grande e perto); Jakob (usuário espera o padrão que conhece); Miller (agrupar em blocos); pico e fim (caprichar no momento de sucesso e no final); Von Restorff (o diferente é lembrado: um CTA de destaque por tela); Doherty (resposta rápida mantém o fluxo).

**Pensamento de design** (IDEO, d.school): entender, definir, idear, prototipar, testar. Na 1M: protótipo rápido, teste com 5 pessoas do público, iterar.

**Grid suíço e Bauhaus:** grade, alinhamento, contraste tipográfico e forma a serviço da função. Base da linguagem editorial da home.

**Sistemas de referência:** Material 3 (Google), Human Interface Guidelines (Apple) e as diretrizes de interface web da Vercel (foco visível, alvos de toque, estados de carregamento, formulários que não perdem dado).

## Design de conversão na 1M

- **Uma ação principal por tela.** Secundárias em peso menor. A home mantém três caminhos aprovados; cada peça de aquisição leva a um destino.
- **Prova perto do CTA:** prévia real, exemplo real, condição clara ("grátis", "conta só ao publicar", "R$ 0,99 por pixel, uma vez").
- **Atrito com justificativa:** cada campo a mais precisa pagar sua existência. Pré-preencher pelo @ e mostrar prévia ao vivo reduzem esforço (lente Hormozi).
- **Progresso visível:** medidores, passos numerados, missões (`/comecar`). Gamificação com significado, sem pontos vazios.
- **Momento de sucesso caprichado** (pico e fim): publicação da página, compra no mapa e primeira proposta merecem celebração e um próximo passo compartilhável (loop).
- **Texto de interface claro:** botões com verbo e resultado ("Montar minha página grátis"), erros que dizem o que fazer.

## Acessibilidade (não negociável)

- Contraste WCAG AA: 4,5:1 para texto normal, 3:1 para texto grande e componentes.
- Alvo de toque confortável (mínimo de 24×24 px pela WCAG 2.2; preferir 44×44 no celular).
- Foco visível (o sistema usa `focus-orange #de5c13`), navegação por teclado, rótulos reais em campos.
- `prefers-reduced-motion` respeitado em toda animação.
- Imagens com texto alternativo; vídeo com legenda.

## Movimento

Animação serve para explicar mudança de estado, dar feedback e guiar o olhar. Duração curta (150–300 ms para interface), curvas de saída suaves, nada que atrase a ação. Para polimento, seguir a skill `emil-design-eng` quando disponível.

## Peças de marketing (Reels, carrossel, anúncio)

- 9:16 para vídeo curto, 4:5 para feed; área segura sem texto nas bordas onde a interface da rede cobre.
- Gancho legível em 1 segundo: 2 a 4 linhas, contraste alto, sem selo no topo.
- Mostrar o produto real (captura de tela) como prova; exemplo fictício identificado.
- Cores da marca, sem inventar nova identidade por peça; cores de redes sociais só como ícone de rede.

## Checklist de revisão de tela

1. Qual é a ação principal e ela é a mais visível?
2. A hierarquia se lê de relance?
3. Espaçamento e tipografia seguem a escala do `DESIGN.md`?
4. Estados vazio, erro, carregando e sucesso existem?
5. Funciona no celular de 360 px e no teclado?
6. Contraste e foco passam?
7. A copy segue a voz e as regras da 1M?
8. Existe um evento para medir se melhorou?
