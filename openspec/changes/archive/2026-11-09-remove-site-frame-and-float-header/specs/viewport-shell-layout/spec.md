## Purpose

Define como a Home ocupa o viewport sem uma moldura externa e como a navegação permanece destacada, responsiva e utilizável ao flutuar sobre o hero.

## ADDED Requirements

### Requirement: Conteúdo full-bleed no viewport
A Home SHALL ocupar toda a largura disponível do viewport, sem margem externa, largura máxima, borda, arredondamento ou sombra aplicados ao contêiner que envolve a página. As superfícies e mídias das seções SHALL alcançar as bordas laterais do navegador sem produzir rolagem horizontal.

#### Scenario: Home exibida em desktop
- **WHEN** a pessoa acessa a Home em um viewport desktop suportado
- **THEN** não existe moldura nem faixa vazia entre o shell da página e as bordas laterais do navegador

#### Scenario: Home exibida em viewport estreito
- **WHEN** a largura do viewport chega ao mínimo suportado de 320 pixels CSS
- **THEN** o shell continua encostado às bordas e nenhum conteúdo causa overflow horizontal na página

### Requirement: Navbar como superfície flutuante
A navbar SHALL ser apresentada sobre o topo visual do hero como uma superfície independente do shell da página. Ela SHALL possuir recuo responsivo próprio em relação às bordas superior e laterais do viewport, contorno sutil, fundo escuro legível e cantos arredondados em todas as larguras suportadas.

#### Scenario: Navbar sobre o hero
- **WHEN** a Home é carregada no início da página
- **THEN** a fotografia ou superfície do hero continua visível ao redor da navbar e o cabeçalho é percebido como um elemento flutuante

#### Scenario: Largura do viewport muda
- **WHEN** a Home transita entre mobile, tablet e desktop
- **THEN** os recuos da navbar se adaptam sem que ela toque ou ultrapasse as bordas do viewport

### Requirement: Conteúdo não obstruído pela navbar
O hero SHALL reservar uma área de segurança correspondente à altura e ao deslocamento da navbar sobreposta. A navbar SHALL NOT encobrir o título principal, textos, ações ou outros conteúdos essenciais, inclusive com quebra de texto e ampliação de fonte suportada pelo navegador.

#### Scenario: Conteúdo do hero ocupa múltiplas linhas
- **WHEN** título e texto do hero quebram em mais linhas por causa da largura disponível ou do tamanho de fonte
- **THEN** todo o conteúdo permanece abaixo da área ocupada pela navbar e pode ser lido e acionado integralmente

### Requirement: Adaptação das ações do cabeçalho
A navbar SHALL preservar a marca e o controle de menu acessível como elementos prioritários. Quando não houver largura suficiente para todas as ações, o CTA de contato do cabeçalho SHALL ser omitido antes de reduzir alvos de toque, cortar a marca ou causar sobreposição; os demais CTAs de contato da página SHALL continuar disponíveis.

#### Scenario: Navbar em largura compacta
- **WHEN** marca, CTA de contato e menu não cabem na mesma linha com seus espaçamentos mínimos
- **THEN** o CTA de contato do cabeçalho deixa de ser exibido, enquanto marca e menu permanecem visíveis, separados e com alvos de toque de pelo menos 44 por 44 pixels

### Requirement: Navegação e foco permanecem acessíveis
A mudança de posicionamento SHALL preservar a ordem semântica de cabeçalho, conteúdo principal e rodapé. Links e controles da navbar SHALL manter foco visível e o link de salto ao conteúdo SHALL permanecer alcançável e visualmente acima das superfícies sobrepostas quando recebe foco.

#### Scenario: Navegação por teclado a partir do topo
- **WHEN** a pessoa percorre a Home usando somente o teclado
- **THEN** o link de salto, a marca e os controles do cabeçalho recebem foco em ordem coerente, sem serem ocultados pela navbar ou recortados pelo viewport
