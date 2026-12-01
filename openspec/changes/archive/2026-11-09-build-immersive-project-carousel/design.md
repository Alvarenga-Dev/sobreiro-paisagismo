## Context

No Gallery Motion, uma abertura tipográfica clara precede uma faixa contínua de fotos, com setas nas bordas. O artigo do Motion+ usa a primeira imagem parcialmente visível como alvo da próxima página. As imagens da Sobreiro variam entre paisagens, quadrados e retratos.

## Goals / Non-Goals

**Goals:** Aproximar a composição visual da referência e tornar a galeria navegável sem sacrificar o enquadramento.

**Non-Goals:** Alterar o catálogo público, adquirir componentes comerciais ou automatizar a reprodução do carrossel.

## Decisions

- Usar o fundo claro, a tipografia editorial e os controles da linguagem visual da Sobreiro. Exibir categoria, título e resumo acima do carrossel e manter narrativa, soluções, retorno e contato no fluxo abaixo dele.
- Unificar capa e acervo pelo caminho do arquivo. Usar altura comum no trilho, larguras derivadas das dimensões de origem e um limite de largura menor que a viewport para permitir prévias vizinhas.
- Usar rolagem nativa com encaixe e setas acionadas pelo cliente. O próximo alvo parte da página em curso ou já solicitada e começa na primeira imagem parcialmente visível. As setas dão a volta nas extremidades.
- Dar prioridade à primeira imagem e manter carregamento sob demanda nas demais com qualidade 90. Preferir alternativas textuais do catálogo.

## Risks / Trade-offs

Proporções muito diferentes podem deixar área de fundo na faixa. A largura da imagem se adapta para conservar todo o enquadramento. A passagem entre extremidades é uma volta direta ao outro lado.
