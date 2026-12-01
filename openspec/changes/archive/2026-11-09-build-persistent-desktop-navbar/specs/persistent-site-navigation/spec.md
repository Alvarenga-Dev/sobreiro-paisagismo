## Purpose

Oferecer uma navegação global contínua que identifique a marca, revele a localização atual e preserve acesso coerente às rotas em desktop e mobile.

## ADDED Requirements

### Requirement: Navegação pertence ao shell global
O site SHALL renderizar uma única Navbar e um único link de salto antes do conteúdo da rota. A Navbar SHALL permanecer montada e visualmente estável quando a pessoa navega entre páginas, enquanto nenhuma página individual SHALL renderizar outra instância da navegação global.

#### Scenario: Pessoa navega entre páginas do site
- **WHEN** a navegação troca entre `/`, `/sobre`, `/projetos` ou uma página de detalhe de projeto
- **THEN** a mesma Navbar permanece disponível na mesma posição visual e somente o conteúdo pertencente à rota é substituído

#### Scenario: Pessoa usa o link de salto
- **WHEN** a pessoa ativa “Ir para o conteúdo principal” em qualquer rota
- **THEN** o foco alcança o conteúdo principal único da rota atual sem ser encoberto pela Navbar

### Requirement: Composição desktop da navegação principal
Quando houver espaço suficiente para a composição horizontal, a Navbar SHALL apresentar marca navegável para o Início, uma navegação chamada “Navegação principal” e, nesta ordem, os links “Início”, “Sobre”, “Projetos”, “Por que um projeto?” e “Contato”. Os destinos SHALL ser respectivamente `/`, `/sobre`, `/projetos`, `/#beneficios` e `/#contato`.

#### Scenario: Navbar é exibida em desktop
- **WHEN** marca, cinco destinos e ação configurada cabem sem colisão no viewport
- **THEN** a composição horizontal mostra os cinco links na ordem definida, com a marca na extremidade inicial e a área de ação na extremidade final

#### Scenario: Marca é acionada
- **WHEN** a pessoa ativa a marca navegável
- **THEN** o navegador segue para `/` por meio de um link nativo cujo nome acessível comunica retorno ao Início

### Requirement: Destino ativo reflete rota e seção
A navegação SHALL diferenciar exatamente um destino atual por ênfase textual, indicador oliva e `aria-current="page"`. “Sobre” SHALL representar `/sobre`, “Projetos” SHALL representar `/projetos` e seus detalhes, “Por que um projeto?” e “Contato” SHALL representar seus hashes correspondentes na Home, e “Início” SHALL representar a Home quando nenhum desses hashes estiver ativo.

#### Scenario: Pessoa está em uma página institucional
- **WHEN** o pathname atual é `/sobre`
- **THEN** somente “Sobre” é anunciado e apresentado como destino atual

#### Scenario: Pessoa está em um projeto
- **WHEN** o pathname atual é `/projetos` ou começa com `/projetos/`
- **THEN** somente “Projetos” é anunciado e apresentado como destino atual, independentemente da query string

#### Scenario: Pessoa navega para uma seção da Home
- **WHEN** a URL atual é `/#beneficios` ou `/#contato`
- **THEN** somente o link correspondente ao hash é anunciado e apresentado como destino atual

#### Scenario: Pessoa está no topo da Home
- **WHEN** a URL atual é `/` sem um hash de navegação reconhecido
- **THEN** somente “Início” é anunciado e apresentado como destino atual

### Requirement: Indicador ativo comunica continuidade
O indicador do destino ativo SHALL deslocar-se ou redimensionar-se de forma curta entre destinos sem alterar a altura, a largura geral ou a posição da Navbar. A semântica do novo destino atual SHALL ser atualizada assim que a navegação for confirmada e não SHALL aguardar o fim do movimento visual.

#### Scenario: Destino ativo muda no desktop
- **WHEN** uma navegação confirmada seleciona outro destino principal e movimento padrão está habilitado
- **THEN** o indicador alcança o novo rótulo em uma transição contínua de aproximadamente 180 a 280 milissegundos sem deslocar os demais itens

#### Scenario: Pessoa prefere movimento reduzido
- **WHEN** `prefers-reduced-motion: reduce` está ativo e o destino atual muda
- **THEN** o indicador assume a nova posição sem deslocamento interpolado e o novo `aria-current` permanece correto

### Requirement: Ação de WhatsApp depende de configuração verdadeira
A Navbar desktop SHALL apresentar `Fale no WhatsApp` como link nativo somente quando houver uma URL de WhatsApp validada e compatível com essa finalidade. Quando esse destino estiver indisponível, a Navbar SHALL omitir a ação sem fabricar número, URL ou substituição enganosa, e os demais canais configurados no conteúdo das páginas SHALL permanecer acessíveis.

#### Scenario: WhatsApp está configurado
- **WHEN** a fonte global fornece uma URL válida de WhatsApp
- **THEN** a Navbar apresenta `Fale no WhatsApp` com o destino configurado e um ícone decorativo quando houver asset aprovado

#### Scenario: WhatsApp está indisponível
- **WHEN** a fonte global não fornece uma URL válida de WhatsApp
- **THEN** nenhum CTA de WhatsApp é renderizado na Navbar e a navegação preserva sua composição sem link inoperante

### Requirement: Uma apresentação de navegação por breakpoint
O shell SHALL apresentar a lista horizontal em larguras onde todo o conteúdo cabe e o controle do menu mobile nas larguras menores. Em nenhum viewport a lista desktop e o menu mobile SHALL permanecer simultaneamente visíveis, alcançáveis por teclado ou anunciados como duas navegações principais equivalentes.

#### Scenario: Conteúdo horizontal deixa de caber
- **WHEN** o viewport fica abaixo do breakpoint validado para marca, cinco links, espaçamentos e ação
- **THEN** a lista desktop sai da apresentação e da ordem de foco enquanto o gatilho mobile acessível fica disponível

#### Scenario: Viewport retorna ao desktop
- **WHEN** o viewport cruza o breakpoint para a composição horizontal enquanto o menu mobile está aberto
- **THEN** o painel mobile fecha com limpeza de foco e scroll antes de ficar oculto, e somente a navegação desktop permanece operável

### Requirement: Superfície fixa permanece legível e não obstrui conteúdo inicial
A Navbar SHALL formar uma superfície escura, insetada e arredondada no topo da viewport, com contraste WCAG 2.2 AA, foco visível e alvos de pelo menos 44 por 44 pixels. O shell SHALL reservar clearance suficiente para que títulos, textos e ações iniciais não sejam encobertos. A Navbar SHALL acompanhar a pessoa durante todo o scroll sem alterar sua posição visual.

#### Scenario: Rota inicia com hero claro ou escuro
- **WHEN** a Navbar é apresentada sobre qualquer topo visual suportado
- **THEN** marca, links, indicador, ação e foco permanecem legíveis, enquanto a superfície da rota continua visível ao redor da Navbar

#### Scenario: Conteúdo inicial quebra em mais linhas
- **WHEN** largura, zoom ou tamanho de fonte aumentam a altura do conteúdo inicial
- **THEN** o conteúdo essencial permanece integralmente visível abaixo da área reservada para a Navbar sem overflow horizontal

#### Scenario: Pessoa rola a página
- **WHEN** a pessoa ultrapassa a região inicial da rota
- **THEN** a Navbar permanece fixa no mesmo inset superior da viewport e legível sobre as seções posteriores
