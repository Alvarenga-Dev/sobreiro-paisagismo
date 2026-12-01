## Context

O detalhe possui uma lista estática de mídia deduplicada, com destaque inicial ao lado da narrativa em desktop e grupos de até três imagens nas linhas seguintes. Os quadros atuais dependem de proporções predefinidas e carregamento controlado por JavaScript.

## Goals / Non-Goals

**Goals:** Regularizar a grade, preservar o enquadramento e melhorar a nitidez das variantes servidas.

**Non-Goals:** Mudanças no hero, no catálogo ou na navegação.

## Decisions

- Usar o mesmo ritmo de Residência com jardim e piscina. Manter o destaque inicial ao lado da narrativa existente em desktop. A partir de 768 px, distribuir as imagens seguintes em pares de mesma largura e centralizar a última em uma linha própria se sobrar uma imagem. Em telas menores, empilhar todas as imagens.
- Derivar a proporção de cada quadro das dimensões da mídia. Limitar a largura ao arquivo e a altura em telas maiores para que imagens verticais caibam na área de leitura. Alinhar os pares pelo centro da galeria para manter o vão de referência quando a imagem é mais estreita que a coluna.
- Entregar `next/image` com dimensões, `loading="lazy"`, `sizes` responsivo e qualidade 90. O HTML já inclui a lista de imagens, e o navegador controla o momento da busca.

## Risks / Trade-offs

Imagens com alturas diferentes deixam respiro no fim da célula. A qualidade 90 aumenta o peso da variante, controlado pela seleção responsiva e pelo carregamento sob demanda.
