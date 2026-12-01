## Purpose

Apresentar os enquadramentos completos dos projetos com uma composição regular e resolução adequada ao espaço de exibição.

## ADDED Requirements

### Requirement: A galeria preserva o enquadramento original

A galeria SHALL mostrar todas as imagens preparadas na ordem editorial, com sua proporção original, sem recorte, distorção ou ampliação além da largura do arquivo.

#### Scenario: O acervo mistura formatos
- **WHEN** imagens panorâmicas, verticais, quadradas ou horizontais aparecem na mesma galeria
- **THEN** cada quadro mostra a imagem inteira e a linha usa espaçamento uniforme e colunas equivalentes

#### Scenario: O acervo inclui uma imagem de baixa resolução
- **WHEN** a coluna é mais larga do que a imagem original
- **THEN** a imagem permanece limitada à sua largura intrínseca

### Requirement: Os detalhes compartilham a composição da galeria de referência

Cada galeria SHALL seguir a composição de Residência com jardim e piscina. A primeira imagem é o destaque, junto à narrativa existente em telas a partir de 1200 px. A partir de 768 px, as demais imagens SHALL seguir em pares de colunas iguais, alinhados pelo centro da galeria para manter o vão entre as imagens. Em telas menores, todas as imagens SHALL seguir em uma coluna.

#### Scenario: Sobra uma imagem depois dos pares
- **WHEN** a quantidade de imagens após o destaque é ímpar
- **THEN** a última imagem ocupa uma linha própria, centralizada dentro da largura disponível e limitada por suas dimensões

### Requirement: A galeria entrega imagens responsivas sob demanda

A galeria SHALL incluir dimensões e textos alternativos no HTML, reservar o espaço das imagens e oferecer variantes responsivas otimizadas com qualidade de compressão superior ao padrão do site.

#### Scenario: A página é aberta em uma tela estreita ou com alta densidade
- **WHEN** o navegador seleciona uma variante para uma imagem da galeria
- **THEN** pode escolher a resolução de acordo com a largura exibida e a densidade da tela, mantendo o carregamento sob demanda
