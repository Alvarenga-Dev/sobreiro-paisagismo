## Purpose

Disponibilizar uma página de portfólio da Sobreiro com apresentação editorial, navegação acessível e caminhos de contato coerentes com os destinos efetivamente disponíveis.

## ADDED Requirements

### Requirement: Rota e ordem narrativa
A página `/projetos` SHALL apresentar, nesta ordem, hero fotográfico com cabeçalho flutuante, filtros, lista de projetos, banner de contato e rodapé. O documento SHALL conter metadados específicos em português do Brasil, um único conteúdo principal e um único h1, preservando o idioma pt-BR e o link de salto ao conteúdo.

#### Scenario: Acesso à página de projetos
- **WHEN** a pessoa abre `/projetos`
- **THEN** encontra todas as regiões na ordem definida e o título e a descrição do documento identificam o portfólio da Sobreiro

### Requirement: Hero interno e identidade visual
O hero SHALL ocupar a largura do viewport, mostrar “Projetos que transformam espaços” com a segunda parte em oliva e o apoio “Cada projeto é único e pensado para refletir a essência de quem vive e sente cada ambiente.”. A mensagem SHALL permanecer legível sobre a fotografia ou sua superfície de fallback, abaixo da área ocupada pelo cabeçalho. Divisor e folha SHALL ser decorativos.

#### Scenario: Fotografia não carrega
- **WHEN** a fotografia do hero não é exibida
- **THEN** título, apoio, contraste e área de segurança do cabeçalho continuam preservados

#### Scenario: Pessoa amplia o texto
- **WHEN** o conteúdo quebra em mais linhas ou é ampliado a 200%
- **THEN** o cabeçalho não encobre a mensagem e nenhuma parte essencial do hero é cortada

### Requirement: Coleção editorial completa
O catálogo inicial SHALL conter seis projetos, nesta ordem: Jardim Contemporâneo, Espaço Gourmet Natural, Oásis Particular, Varanda Verde, Circulação Verde e Projeto Corporativo. Cada projeto SHALL apresentar mídia com alternativa textual específica, categoria, título e resumo conforme o UI map, admitindo as revisões editoriais registradas no design. Material provisório SHALL permanecer identificado como tal no registro de conteúdo e não ser declarado comprovadamente autoral sem confirmação.

#### Scenario: Todos os projetos estão visíveis
- **WHEN** o catálogo é aberto sem restrição de categoria
- **THEN** os seis títulos aparecem uma vez cada na ordem editorial, com categorias Residencial, Área Gourmet, Piscinas, Varandas, Áreas Externas e Comerciais respectivamente

### Requirement: Cards responsivos com destinos verdadeiros
Cards SHALL combinar mídia e conteúdo escuro lado a lado em largura suficiente, aproximadamente na razão 42/58, e empilhar a mídia antes do conteúdo em telas estreitas. Um card com destino configurado SHALL ser um único link, com “Ver detalhes” e seta como parte da mesma ação. Um card sem destino SHALL ser informativo, apresentar “Detalhes em breve” e não simular uma ação disponível.

#### Scenario: Projeto possui destino configurado
- **WHEN** a pessoa percorre o card por teclado e pressiona Enter
- **THEN** um único link recebe foco visível e conduz ao mesmo destino representado por “Ver detalhes”, sem links ou botões aninhados

#### Scenario: Projeto não possui página de detalhe
- **WHEN** nenhum destino foi configurado para o projeto
- **THEN** o conteúdo permanece legível e o card não entra na sequência de foco, não exibe “Ver detalhes” acionável e não aponta para contato, fragmento vazio ou rota fictícia

#### Scenario: Card tem resumo mais longo
- **WHEN** o texto exige espaço adicional
- **THEN** o card cresce sem truncar texto, distorcer a imagem ou alterar a ordem de leitura

### Requirement: Conversão e informações globais coerentes
O banner SHALL apresentar “Seu projeto pode ser o próximo.”, texto de apoio e ações coerentes com os destinos disponíveis. “Fale no WhatsApp” SHALL existir como link somente com WhatsApp configurado; na ausência dele, SHALL usar o contato global existente com rótulo “Fale com a Sobreiro”. “Agende uma conversa” SHALL permitir solicitar conversa pelo contato configurado sem inventar calendário ou confirmação de horário. O rodapé SHALL reusar marca, contato, dados legais e crédito globais, sem incorporar telefone ou ano do mockup.

#### Scenario: WhatsApp está indisponível
- **WHEN** a página usa a configuração atual sem WhatsApp
- **THEN** o banner oferece o contato global com rótulo coerente e não gera um endereço wa.me nem telefone fictício

#### Scenario: WhatsApp é configurado
- **WHEN** existe destino de WhatsApp validado
- **THEN** o CTA principal comunica “Fale no WhatsApp” e abre esse destino

### Requirement: Descoberta e indicação da página atual
O item “Projetos” dos rodapés e do menu global e a ação “Ver todos” da seção de projetos da Home SHALL conduzir a `/projetos`. Na página de projetos, rodapé e menu mobile SHALL identificar “Projetos” com `aria-current="page"`, inclusive quando a URL contiver filtro. O menu SHALL preservar sua disponibilidade abaixo de `40rem` e seu ciclo de abertura, fechamento e foco existentes.

#### Scenario: Pessoa chega pelo portfólio resumido
- **WHEN** ativa “Ver todos” na seção de projetos da Home
- **THEN** acessa `/projetos` com a coleção completa

#### Scenario: Pessoa abre o menu na categoria Piscinas
- **WHEN** abre o menu mobile em `/projetos?categoria=piscinas`
- **THEN** “Projetos” é a página atual, “Início” não recebe essa indicação e os demais destinos permanecem funcionais

#### Scenario: Viewport não é mobile
- **WHEN** a página é exibida em largura igual ou superior a `40rem`
- **THEN** o menu mobile permanece oculto e fora da ordem de foco, sem nova navegação desktop

### Requirement: Acessibilidade e adaptação visual
A página SHALL preservar legibilidade e ordem de leitura a partir de 320 pixels CSS, sem rolagem horizontal da página nem alturas rígidas de conteúdo. Filtros, lista e banner SHALL compartilhar o eixo horizontal de conteúdo. Catálogo e banner SHALL possuir títulos h2 e cards títulos h3. Controles SHALL ter foco visível, alvo mínimo de 44 por 44 pixels e contraste compatível com WCAG 2.2 AA. Ornamentos SHALL permanecer fora da leitura assistiva; movimento reduzido SHALL ser respeitado e a filtragem não SHALL animar a altura da lista.

#### Scenario: Página em mobile estreito
- **WHEN** o viewport possui 320 pixels CSS
- **THEN** filtros quebram integralmente em linhas, cards e banner empilham, rótulos não são cortados e a página não exige rolagem horizontal

#### Scenario: Pessoa navega por teclado
- **WHEN** percorre os controles a partir do topo
- **THEN** encontra skip link visível ao foco, navegação coerente, filtros nomeados e somente cards com destino na sequência de interação

#### Scenario: Movimento reduzido está ativo
- **WHEN** a pessoa usa a preferência por movimento reduzido
- **THEN** a página e suas ações permanecem completas sem deslocamentos decorativos ou transições necessárias à compreensão

### Requirement: Compatibilidade das páginas existentes
As extensões compartilhadas SHALL preservar layout empilhado e links dos cards existentes, banner sem descrição opcional, shell, conteúdo e interações de Home e Sobre, exceto pelas mudanças de navegação para o catálogo explicitamente definidas nesta capacidade.

#### Scenario: Home e Sobre são visitadas após a adição
- **WHEN** a pessoa visita `/` e `/sobre`
- **THEN** carrossel, contatos, menu e ordem de conteúdo mantêm seu comportamento anterior, com os links de descoberta de Projetos atualizados
