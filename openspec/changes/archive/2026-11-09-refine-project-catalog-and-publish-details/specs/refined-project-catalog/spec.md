## Purpose

Oferecer uma coleção coerente e navegável com fichas completas para os novos trabalhos da Sobreiro.

## ADDED Requirements

### Requirement: Cards mantêm escala visual consistente

O catálogo SHALL exibir cards com dimensões consistentes na mesma grade, capa de proporção uniforme e alternância de superfícies pela ordem exibida.

#### Scenario: Visitante filtra por categoria

- **WHEN** o visitante abre o catálogo ou seleciona um filtro
- **THEN** os cards usam o mesmo formato e alternam verde escuro e creme
- **AND** os textos e links permanecem legíveis em telas estreitas

### Requirement: Cards aparecem progressivamente durante a rolagem

O catálogo SHALL animar uma vez a entrada de cada card que chega à tela durante a rolagem. O conteúdo SHALL permanecer acessível sem JavaScript e com movimento reduzido.

#### Scenario: Visitante avança pelo catálogo

- **WHEN** um card entra na área visível pela primeira vez
- **THEN** sua entrada usa um desvanecimento breve com deslocamento vertical
- **AND** o efeito é dispensado em movimento reduzido

### Requirement: Catálogo usa a seleção residencial e publica os novos detalhes

O hero de Projetos SHALL usar a imagem do hero de Residência com jardim e piscina. O catálogo SHALL incluir as páginas de detalhe da residência nova e da suíte e SHALL retirar a entrada da residência antiga.

#### Scenario: Visitante explora os projetos atualizados

- **WHEN** abre o catálogo ou um dos destaques correspondentes na Home
- **THEN** pode abrir os detalhes com narrativa e galeria de cada projeto novo
- **AND** a antiga Residência com piscina e área gourmet não aparece entre os resultados e sua rota retorna 404
