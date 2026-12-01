## Purpose

Define a experiência editorial responsiva do detalhe de projeto, mantendo hero, narrativa e galeria coerentes com o conteúdo real e utilizáveis de telas estreitas a monitores ultrawide.

## ADDED Requirements

### Requirement: Hero informa e contextualiza o projeto

Cada detalhe publicado SHALL abrir com hero fotográfico full-bleed contendo, nesta ordem de leitura, breadcrumb, categoria editorial, um único `h1` com o título e o `summary` do projeto. O breadcrumb SHALL manter Início e Projetos como links e o projeto atual como texto marcado `aria-current="page"`. O divisor botânico do contrato anterior SHALL ser removido, e título, resumo e breadcrumb SHALL permanecer legíveis durante carregamento ou falha da fotografia.

#### Scenario: Projeto publicado é aberto diretamente
- **WHEN** uma pessoa acessa `/projetos/<slug-publicado>`
- **THEN** o hero identifica hierarquia, categoria, título e resumo a partir do mesmo registro publicado, sem esconder conteúdo atrás da Navbar

#### Scenario: Fotografia do hero falha
- **WHEN** a mídia prioritária não carrega
- **THEN** todo o conteúdo textual do hero e seus links permanecem visíveis sobre uma superfície de fallback com contraste suficiente

#### Scenario: Breadcrumb repete um título longo no mobile estreito
- **WHEN** o item atual não cabe de forma útil abaixo de 480 pixels CSS
- **THEN** ele pode ser ocultado apenas visualmente, continua presente e identificado para tecnologia assistiva, e o `h1` permanece completo

### Requirement: Acento do título depende de decisão editorial explícita

O título MAY destacar em oliva um fragmento cadastrado explicitamente que corresponda ao texto real do projeto. A apresentação MUST NOT inferir o fragmento por número de palavras, quebra de linha, posição da última palavra ou seletor CSS. Na ausência de dado válido, o título inteiro SHALL usar a cor principal sem perder significado.

#### Scenario: Fragmento válido foi cadastrado
- **WHEN** `titleAccent` corresponde exatamente a um trecho do título
- **THEN** somente esse trecho recebe o acento visual e o nome acessível do `h1` continua sendo o título integral na ordem correta

#### Scenario: Nenhum acento foi cadastrado
- **WHEN** o projeto não possui `titleAccent`
- **THEN** o título completo é renderizado sem destaque fabricado e sem alteração de conteúdo

#### Scenario: Fragmento não pertence ao título
- **WHEN** o catálogo declara um `titleAccent` que não corresponde ao título do mesmo projeto
- **THEN** a validação do catálogo falha de forma determinística antes da publicação

### Requirement: Narrativa aprofunda sem repetir o resumo

A superfície clara SHALL usar conteúdo adicional opcional para formar uma narrativa com eyebrow `SOBRE O PROJETO`, heading editorial e zero ou mais parágrafos reais. O `summary` já exibido no hero MUST NOT ser repetido nessa região. Quando nenhum heading ou corpo adicional estiver disponível, a narrativa inteira SHALL ser omitida e a galeria SHALL iniciar sem título vazio, texto genérico ou lacuna reservada.

#### Scenario: Narrativa adicional está disponível
- **WHEN** o projeto possui heading editorial e parágrafos cadastrados
- **THEN** a narrativa aparece antes das mídias na ordem de leitura e cada parágrafo preserva a ordem do catálogo

#### Scenario: Somente statement legado está disponível
- **WHEN** existe `statement` e não existe `introHeading`
- **THEN** o statement pode nomear a narrativa como heading editorial sem caixa alta obrigatória e sem ser duplicado como citação decorativa

#### Scenario: Não há narrativa adicional
- **WHEN** `introHeading`, `body` e `statement` estão ausentes
- **THEN** nenhum bloco “Sobre o projeto” vazio ou repetição do `summary` é renderizado

### Requirement: Coleção visual evita duplicação sem alterar a fonte

Antes da apresentação, a página SHALL remover ocorrências duplicadas pelo mesmo `file`, preservando a primeira ocorrência e a ordem editorial das demais mídias. Quando a mídia do hero também for a primeira imagem única e houver outra mídia única, ela SHALL ser omitida dessa primeira posição da galeria para evitar repetição imediata. A preparação MUST NOT modificar o array fonte nem eliminar fotografias distintas apenas por possuírem conteúdo visual semelhante.

#### Scenario: Hero repete a primeira mídia de uma coleção extensa
- **WHEN** o hero usa o primeiro arquivo e existem outras mídias únicas
- **THEN** a galeria começa na próxima mídia única e preserva a ordem relativa de todos os demais arquivos

#### Scenario: Catálogo repete exatamente um arquivo
- **WHEN** duas entradas usam o mesmo valor de `file`
- **THEN** somente a primeira ocorrência participa da coleção visual, sem duplicar célula ou descrição acessível

#### Scenario: Projeto possui uma única mídia única
- **WHEN** hero e coleção resolvem para o mesmo e único arquivo
- **THEN** a fotografia permanece no hero, nenhuma galeria vazia é fabricada e o hero usa o texto alternativo editorial dessa mídia

#### Scenario: Hero continua presente mais adiante na galeria
- **WHEN** a mídia do hero possui uma ocorrência informativa preservada na coleção visual
- **THEN** a ocorrência da galeria mantém seu `alt` editorial e a ocorrência atmosférica no hero usa alternativa vazia para evitar descrição duplicada

### Requirement: Galeria adapta a composição à quantidade real

Quando existir ao menos uma mídia após a preparação, a página SHALL renderizar uma galeria estática nomeada e semântica, mantendo arquivos e alternativas textuais na ordem resultante. No desktop, a primeira mídia SHALL funcionar como imagem principal ao lado da narrativa quando esta existir; as demais SHALL formar linhas completas de um, dois ou três itens conforme a quantidade e o espaço útil. Um item órfão SHALL ocupar a largura útil, dois SHALL dividir a linha e três MAY formar três colunas quando cada fotografia conservar tamanho legível. A página MUST NOT duplicar, ocultar, esticar ou fabricar ativos para preencher uma matriz.

#### Scenario: Restam zero mídias para a galeria
- **WHEN** a preparação resulta em uma coleção vazia
- **THEN** nenhum heading ou contêiner de galeria é renderizado e o fluxo segue para narrativa, soluções ou retorno conforme o conteúdo disponível

#### Scenario: Restam de uma a quatro mídias
- **WHEN** a coleção visual contém uma, duas, três ou quatro mídias
- **THEN** a composição usa somente as células necessárias, apresenta a primeira como destaque e distribui as demais em linhas completas sem espaço reservado para itens inexistentes

#### Scenario: Restam cinco ou mais mídias
- **WHEN** a coleção visual contém pelo menos cinco mídias
- **THEN** todas permanecem visíveis em sequência editorial, e as linhas posteriores alternam grupos determinísticos de dois ou três sem criar uma célula vazia final

#### Scenario: Proporção da fotografia diverge da célula preferida
- **WHEN** uma fotografia panorâmica, quadrada ou vertical sofreria recorte extremo no papel calculado
- **THEN** a célula preserva uma proporção compatível com suas dimensões e seu ponto focal em vez de impor o recorte incompatível

### Requirement: Fotografias permanecem conteúdo estático e acessível

As mídias da galeria SHALL reservar espaço por dimensões intrínsecas, usar ponto focal editorial e possuir `alt` informativo. Elas MUST NOT ser links, botões ou itens focáveis e MUST NOT oferecer lightbox, zoom, download, carrossel, autoplay, swipe ou transformação de hover que sugira clique.

#### Scenario: Pessoa percorre o detalhe por teclado
- **WHEN** a tecla Tab avança pela página
- **THEN** o foco visita breadcrumb e ações reais, mas ignora todas as fotografias estáticas da galeria

#### Scenario: Pessoa toca uma fotografia
- **WHEN** uma imagem da galeria é clicada ou tocada
- **THEN** nenhum modal, ampliação, download ou mudança de posição é acionado

#### Scenario: Imagem carrega lentamente
- **WHEN** uma mídia abaixo do hero ainda não terminou de carregar
- **THEN** sua célula já reserva dimensões coerentes e o restante do conteúdo não depende da conclusão do download para manter a ordem

### Requirement: Composição responde de mobile a ultrawide

Hero, narrativa e galeria SHALL permanecer utilizáveis a partir de 320 pixels CSS, com texto ampliado a 200% e em telas de pelo menos 2560 pixels CSS, sem sobreposição ou rolagem horizontal da página. Em telas estreitas, a ordem visual SHALL ser idêntica à ordem do documento e cada mídia SHALL ocupar uma coluna. Em desktop comum, o texto SHALL manter largura de leitura limitada; em ultrawide, o trilho fotográfico MAY crescer até um limite próprio centralizado, sem ampliar indefinidamente texto, título ou altura do hero.

#### Scenario: Viewport estreito apresenta conteúdo longo
- **WHEN** a página é exibida a 320 pixels CSS com título e narrativa quebrando em várias linhas
- **THEN** hero e superfície clara crescem no fluxo e todas as mídias empilham em ordem sem corte de texto ou overflow horizontal

#### Scenario: Texto é ampliado a 200 por cento
- **WHEN** uma pessoa amplia o texto do navegador
- **THEN** breadcrumb, título, resumo, narrativa e regiões posteriores permanecem completos, e a galeria abandona colunas que não sustentem conteúdo útil

#### Scenario: Página é exibida em monitor ultrawide
- **WHEN** a largura chega a 1920 ou 2560 pixels CSS
- **THEN** o hero revela mais fotografia e a galeria ganha respiro até seu limite, enquanto o eixo de leitura, a escala tipográfica e a altura do hero permanecem controlados

#### Scenario: Movimento reduzido está ativo
- **WHEN** `prefers-reduced-motion: reduce` está habilitado
- **THEN** o detalhe não executa parallax, revelação, zoom automático ou transição não essencial de suas fotografias

### Requirement: Fronteiras existentes permanecem compatíveis

O alinhamento SHALL preservar a elegibilidade `draft`/`published`, resolução de slug, geração estática, metadados, 404, Navbar, menu, soluções aplicadas, retorno ao catálogo, banner de contato e footer atuais. Depois da superfície editorial, a ordem SHALL continuar sendo soluções quando existentes, `Ver outros projetos`, contato e footer. Os novos campos editoriais SHALL ser opcionais e sua ausência MUST NOT despublicar nem quebrar um projeto válido.

#### Scenario: Projeto publicado não recebe conteúdo editorial novo
- **WHEN** um registro existente não possui acento, narrativa adicional ou foco mobile
- **THEN** sua URL, metadata, hero, galeria derivada e regiões posteriores continuam disponíveis por meio dos fallbacks definidos

#### Scenario: Pessoa conclui a galeria
- **WHEN** chega ao fim do conteúdo fotográfico
- **THEN** encontra soluções quando cadastradas, o retorno único a `/projetos`, o banner de contato atual e o rodapé global na ordem preservada

#### Scenario: Referência visual contém CTA alternativo
- **WHEN** a composição da referência diverge do pré-footer implementado
- **THEN** a página preserva retorno, contato e footer atuais e não introduz o CTA excluído do escopo
