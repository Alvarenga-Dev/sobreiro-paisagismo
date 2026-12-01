## Purpose

Oferecer uma página individual de projeto acessível, responsiva e editorialmente coerente com a Sobreiro, usando a narrativa e todas as imagens aprovadas do catálogo sem depender de interação no cliente.

## ADDED Requirements

### Requirement: Composição editorial do detalhe

Cada projeto publicado MUST possuir uma página individual composta, na ordem do documento, por hero, apresentação, galeria, soluções quando existentes, retorno ao catálogo e contato. A página MUST reutilizar a navegação e o rodapé globais e MUST possuir um único `h1` com o título do projeto.

#### Scenario: Projeto publicado completo
- **WHEN** uma pessoa acessa o detalhe de um projeto publicado que possui frase e soluções
- **THEN** a página apresenta todas as regiões na ordem definida, identifica o projeto em um único `h1` e mantém Projetos como seção atual da navegação global

#### Scenario: Projeto sem conteúdo editorial opcional
- **WHEN** um projeto publicado não possui frase nem soluções
- **THEN** a página omite esses blocos sem deixar títulos vazios, lacunas artificiais ou impedir o acesso à apresentação, galeria, retorno e contato

### Requirement: Hero legível e orientador

O hero MUST exibir breadcrumb semântico com Início, Projetos e o item atual, título do projeto e fotografia atmosférica. Início e Projetos MUST ser links, o item atual MUST permanecer sem link e identificado como a página corrente. O texto MUST continuar legível durante carregamento lento ou falha da imagem e em qualquer fotografia permitida pelo catálogo.

#### Scenario: Orientação por breadcrumb
- **WHEN** uma pessoa chega diretamente a uma página de detalhe
- **THEN** o breadcrumb informa a hierarquia Início / Projetos / título atual, permite voltar aos dois ancestrais e não transforma o item atual em link

#### Scenario: Mídia do hero indisponível
- **WHEN** a fotografia do hero ainda não carregou ou falha na apresentação
- **THEN** título e breadcrumb permanecem visíveis com contraste suficiente sobre uma superfície de fallback

### Requirement: Apresentação usa a fonte editorial única

A seção “Sobre o projeto” MUST usar o `summary` do mesmo registro que fornece título e imagens, sem manter descrição paralela para o detalhe. Uma frase editorial MAY ser apresentada quando cadastrada e MUST ser completamente omitida quando ausente.

#### Scenario: Resumo alterado no catálogo
- **WHEN** o `summary` de um projeto publicado é revisado
- **THEN** a seção “Sobre o projeto” reflete a revisão sem exigir atualização de uma segunda cópia textual

#### Scenario: Frase editorial ausente
- **WHEN** o projeto não possui frase editorial cadastrada
- **THEN** o resumo ocupa uma composição equilibrada e nenhum contêiner vazio da frase é exposto visualmente ou à tecnologia assistiva

### Requirement: Galeria preserva todo o acervo e sua ordem

A galeria MUST renderizar todas as imagens do projeto na ordem editorial declarada, com seus textos alternativos e dimensões intrínsecas. As quatro primeiras posições MUST formar, quando a largura comportar, uma imagem panorâmica seguida por uma imagem alta e duas imagens menores; imagens adicionais MUST continuar em grade sem serem ocultadas. Em largura estreita, todas as imagens MUST ser empilhadas na mesma ordem do DOM.

#### Scenario: Galeria com quatro imagens
- **WHEN** um projeto possui exatamente quatro imagens e há largura para o mosaico
- **THEN** a primeira ocupa a faixa panorâmica e as três seguintes formam o mosaico assimétrico na ordem declarada

#### Scenario: Galeria com mais de quatro imagens
- **WHEN** um projeto possui imagens após a quarta posição
- **THEN** cada imagem adicional continua visível em ordem editorial, com texto alternativo próprio, sem controle “ver mais” nem truncamento

#### Scenario: Galeria em tela estreita
- **WHEN** a composição em mosaico deixa de comportar conteúdo legível
- **THEN** as imagens são empilhadas na ordem do documento sem recorte excessivo, reordenação visual ou rolagem horizontal obrigatória

#### Scenario: Imagem também usada no hero
- **WHEN** a mídia do hero pertence à galeria do projeto
- **THEN** ela continua presente em sua posição editorial na galeria com alt informativo, enquanto sua ocorrência atmosférica no hero não duplica a descrição para tecnologia assistiva

### Requirement: Galeria permanece estática e acessível

Imagens da galeria MUST ser conteúdo informativo não focável, sem aparência ou semântica de controle. A primeira versão MUST NOT oferecer lightbox, zoom, download, carrossel, autoplay ou navegação por gesto.

#### Scenario: Navegação por teclado
- **WHEN** uma pessoa percorre a página usando Tab
- **THEN** o foco ignora imagens estáticas e visita somente os links e controles reais da página

#### Scenario: Interação sobre uma imagem
- **WHEN** uma pessoa clica ou toca uma imagem da galeria
- **THEN** a página não abre modal, não amplia a mídia e não altera a posição da galeria

### Requirement: Soluções aplicadas são conteúdo opcional e semântico

Quando cadastradas, as soluções MUST aparecer como uma lista de um ou mais itens, cada um com ícone decorativo, título e descrição. Os itens MUST ser informativos, não receber foco nem sugerir ação. Quando a lista estiver ausente ou vazia, a seção inteira MUST ser omitida.

#### Scenario: Projeto com soluções
- **WHEN** um projeto publicado possui três soluções cadastradas
- **THEN** a página apresenta três itens na ordem editorial, com títulos de nível inferior ao heading da seção e sem comportamento de clique

#### Scenario: Projeto sem soluções
- **WHEN** não há soluções cadastradas para o projeto
- **THEN** nenhum heading “Soluções aplicadas”, lista vazia ou card residual é renderizado

### Requirement: Retorno e contato encerram a jornada

A página MUST oferecer um único link “Ver outros projetos” para `/projetos` após o conteúdo editorial. Em seguida, MUST apresentar o banner global de contato com duas ações visuais quando WhatsApp e e-mail estiverem configurados; se WhatsApp estiver indisponível, o banner MUST apresentar somente ações distintas com destinos realmente disponíveis, mesmo que isso resulte em uma única ação. O rodapé MUST consumir os dados globais atuais.

#### Scenario: Retorno ao catálogo
- **WHEN** uma pessoa aciona “Ver outros projetos”
- **THEN** o navegador acessa `/projetos` por um único link com foco visível e nome acessível

#### Scenario: WhatsApp configurado
- **WHEN** o contato global possui WhatsApp configurado e e-mail disponível
- **THEN** o banner apresenta “Fale no WhatsApp” como ação preenchida e “Envie um e-mail” como ação de contorno com destinos globais

#### Scenario: WhatsApp indisponível
- **WHEN** o contato global não possui WhatsApp configurado
- **THEN** o banner oferece o e-mail global como ação disponível, não duplica o mesmo destino sob rótulos diferentes e não cria destino `wa.me` a partir do mockup

### Requirement: Layout responde ao conteúdo e às preferências do usuário

O detalhe MUST permanecer utilizável entre 320 px e telas largas, com ordem de leitura e de foco equivalente à ordem visual. Títulos, parágrafos, cards e ações MUST crescer sem corte em zoom de 200%; controles MUST manter alvo mínimo de 44 por 44 px e foco visível. Movimento não essencial MUST respeitar `prefers-reduced-motion`.

#### Scenario: Tela estreita e conteúdo longo
- **WHEN** a página é exibida a 320 px com título, resumo e descrições quebrando em várias linhas
- **THEN** hero, apresentação, galeria, soluções e ações empilham sem sobreposição, elipse ou rolagem horizontal da página

#### Scenario: Zoom de 200 por cento
- **WHEN** uma pessoa amplia a página para 200 por cento
- **THEN** todo o conteúdo permanece disponível e a ordem de leitura, os links e os headings continuam compreensíveis

#### Scenario: Movimento reduzido
- **WHEN** o sistema indica preferência por movimento reduzido
- **THEN** a página não executa revelação, parallax, zoom automático ou transição não essencial no detalhe
