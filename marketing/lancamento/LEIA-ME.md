# Pacote de lançamento

Direção editorial: [como a 1M se comunica](../COMUNICACAO-E-POSICIONAMENTO.md). Categoria: plataforma para criadores de conteúdo e marcas. Roteiros revisados com abertura, gatilho, demonstração e ação, usando referências de estrutura de Fernando Miranda e Staage e linguagem original da 1M.

- `artes/`: oito PNGs finais, quatro mensagens em feed 1080×1350 e Stories 1080×1920. `previa.png` é só a visão conjunta, não uma peça para publicar.
- `artes.html`: fonte editável das peças, com a tipografia Archivo incluída em `fontes/` sob licença OFL. Não é uma nova página do produto.
- `CONTEUDOS.md`: bio, destaques, oito roteiros com fala/cenas/legendas, sequência de Stories e instruções de publicação. O roteiro de pixels está em espera.
- `CALENDARIO.csv`: quatorze dias relativos à abertura; Instagram e TikTok têm destinos separados por origem. Abrir como UTF-8, separador ponto e vírgula.
- `OPERACAO.md`: oferta, análise de creators, briefing de marca, proposta de piloto, respostas de atendimento e rotina de indicadores.

As artes têm condições reais do produto, sem pessoas, resultados ou depoimentos fictícios. Os elementos geométricos são ilustração da marca, não um retrato da ocupação atual do mapa. Stories precisam do sticker de link inserido manualmente na plataforma; o PNG não tem link clicável. Antes de publicar, conferir o perfil oficial, o destino e as condições de abertura em [LANCAMENTO.md](../../LANCAMENTO.md).

Para reexportar depois de editar a fonte HTML:

```powershell
python marketing/lancamento/exportar-artes.py
```

Requer Python e Playwright/Chromium. O exportador confere fonte, dimensões e limites do texto. As peças foram inspecionadas visualmente em feed e Stories. Os arquivos anteriores em `marketing/pecas/` foram preservados como histórico; use este pacote para acompanhar a identidade atual.
