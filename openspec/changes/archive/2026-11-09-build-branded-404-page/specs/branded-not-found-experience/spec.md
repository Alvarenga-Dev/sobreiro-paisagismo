## Purpose

Estabelece uma experiência 404 responsiva e reconhecível como parte da Sobreiro, com orientação clara para recuperação, conteúdo verdadeiro e tratamento consistente de rotas globais e projetos inexistentes.

## ADDED Requirements

### Requirement: Apresentação global de página não encontrada
O sistema SHALL apresentar uma página 404 da marca para URLs globais inexistentes, mantendo a pessoa na URL solicitada e explicando que o conteúdo não foi encontrado, sem redirecionamento automático.

#### Scenario: URL global inexistente
- **WHEN** uma pessoa acessa uma URL que não corresponde a uma rota publicada
- **THEN** o sistema exibe a experiência 404 com a mensagem principal “Ops! Essa página se perdeu no jardim.” e uma explicação de que a página não foi encontrada

#### Scenario: Recuperação permanece uma escolha
- **WHEN** a experiência 404 é apresentada
- **THEN** o sistema não inicia contagem regressiva, busca automática nem redirecionamento para outro destino

### Requirement: Caminhos explícitos de recuperação
O sistema SHALL oferecer links navegacionais para Início e Projetos, nesta ordem, e SHALL exibir uma ação de contato somente quando seu destino real estiver configurado.

#### Scenario: Ações internas disponíveis
- **WHEN** a experiência 404 é renderizada
- **THEN** a ação primária “Voltar para o início” aponta para `/` e a ação secundária “Ver projetos” aponta para `/projetos`

#### Scenario: Canal de contato configurado
- **WHEN** existe um canal de contato aprovado com destino válido
- **THEN** a experiência exibe um link cujo rótulo corresponde ao canal e cujo destino usa o valor configurado

#### Scenario: WhatsApp indisponível
- **WHEN** nenhum destino de WhatsApp está configurado
- **THEN** a experiência não exibe um link de WhatsApp fictício e pode oferecer o e-mail configurado com rótulo correspondente

### Requirement: Contexto de projeto inexistente
O sistema SHALL aplicar o mesmo contrato de apresentação e recuperação a slugs de projeto inexistentes, podendo adaptar a mensagem ao contexto do portfólio sem revelar estado editorial interno.

#### Scenario: Slug de projeto desconhecido
- **WHEN** uma pessoa acessa um slug que não corresponde a um projeto publicado
- **THEN** o sistema apresenta a experiência 404 compartilhada com acesso a Início e Projetos

#### Scenario: Projeto não publicado
- **WHEN** um registro existe mas não está publicado
- **THEN** a experiência não informa se o projeto está em rascunho, removido ou ausente

#### Scenario: Copy contextual
- **WHEN** a variante de projeto usa uma mensagem específica do portfólio
- **THEN** ela preserva um único título principal, os mesmos destinos de recuperação e a identidade visual da experiência global

### Requirement: Shell e conteúdo globais consistentes
O sistema SHALL apresentar toda experiência 404 dentro do shell global vigente, reutilizando a marca, a navegação e o rodapé compartilhados, e SHALL consumir somente dados institucionais aprovados.

#### Scenario: Estrutura compartilhada
- **WHEN** uma experiência 404 é renderizada
- **THEN** cabeçalho, conteúdo principal e rodapé aparecem na ordem global e a navegação continua disponível

#### Scenario: Conteúdo não configurado na referência visual
- **WHEN** a referência visual contém telefone, grupo de serviços ou outro dado ausente da fonte oficial do site
- **THEN** o sistema omite esse dado em vez de reproduzi-lo como informação real

#### Scenario: Navegação global evolui
- **WHEN** o cabeçalho ou o rodapé compartilhado muda em outra entrega
- **THEN** a experiência 404 recebe a mudança sem manter uma cópia exclusiva desses elementos

### Requirement: Composição responsiva orientada por conteúdo
O sistema SHALL adaptar a composição do conteúdo 404 sem alterar sua mensagem, destinos ou ordem de navegação por teclado e SHALL evitar rolagem horizontal em larguras estreitas e texto ampliado.

#### Scenario: Largura ampla
- **WHEN** mensagem, ações e ilustração cabem sem compressão em duas colunas
- **THEN** o sistema apresenta conteúdo textual à esquerda e a ilustração como área visual dominante à direita, com as ações principais lado a lado quando houver espaço

#### Scenario: Largura estreita
- **WHEN** duas colunas não sustentam o conteúdo sem compressão
- **THEN** o sistema empilha mensagem, ilustração, epílogo e ações, apresenta os botões em largura disponível e preserva respiro lateral

#### Scenario: Viewport de 320 pixels e zoom de 200 por cento
- **WHEN** a página é visualizada em 320 px ou com texto ampliado a 200%
- **THEN** todo conteúdo e todos os controles permanecem utilizáveis sem rolagem horizontal

#### Scenario: Conteúdo cresce verticalmente
- **WHEN** o texto ocupa mais linhas do que na referência
- **THEN** a página cresce verticalmente sem sobreposição, corte ou altura fixa que oculte o rodapé

### Requirement: Ilustração editorial
O sistema SHALL tratar a ilustração “404 no jardim” como mídia responsiva não interativa e SHALL manter a compreensão e os caminhos de recuperação independentes de seu carregamento.

#### Scenario: Ilustração disponível
- **WHEN** o asset aprovado é carregado
- **THEN** os números 404 e os elementos narrativos principais permanecem visíveis sem transformar placas ou objetos da imagem em áreas clicáveis

#### Scenario: Ilustração indisponível
- **WHEN** o asset falha ou não pode ser exibido
- **THEN** a mensagem de erro, o contexto textual e todas as ações continuam compreensíveis e utilizáveis sem lacuna estrutural crítica

#### Scenario: Informação 404 disponível em texto
- **WHEN** a arte é exposta a tecnologia assistiva
- **THEN** o sistema evita descrição redundante porque “Erro 404” e a mensagem de página não encontrada já estão disponíveis como texto

### Requirement: Semântica e operação acessíveis
O sistema SHALL fornecer estrutura semântica, nomes acessíveis, foco visível e alvos de interação compatíveis com WCAG 2.2 AA, sem depender de cor, imagem ou movimento para comunicar o erro e a recuperação.

#### Scenario: Hierarquia de títulos e região
- **WHEN** a experiência é inspecionada por tecnologia assistiva
- **THEN** existe um único `h1`, a seção de conteúdo é nomeada por esse título e “Erro 404” está disponível como texto

#### Scenario: Breadcrumb
- **WHEN** a pessoa navega pelo breadcrumb
- **THEN** encontra uma navegação nomeada com link acessível “Início” e item atual “Página não encontrada” marcado como página corrente

#### Scenario: Navegação por teclado
- **WHEN** a pessoa percorre os controles com teclado
- **THEN** o foco segue cabeçalho, conteúdo, ações e rodapé, permanece visível e não é movido automaticamente para um CTA

#### Scenario: Alvos de toque e contraste
- **WHEN** a pessoa usa os links em uma superfície clara ou escura
- **THEN** os controles mantêm alvo de pelo menos 44 por 44 pixels, texto e foco com contraste AA e significado não dependente apenas do acento oliva

### Requirement: Movimento contido
O sistema SHALL manter a composição 404 estática e SHALL herdar somente transições e microinterações já aprovadas pelo sistema global.

#### Scenario: Preferência por movimento reduzido
- **WHEN** `prefers-reduced-motion: reduce` está ativo
- **THEN** deslocamentos e animações decorativas são removidos e as mudanças de estado permanecem imediatas

#### Scenario: Movimento padrão
- **WHEN** a preferência por movimento reduzido não está ativa
- **THEN** a ilustração e seus elementos permanecem estáticos, enquanto links e transição de rota usam apenas os comportamentos globais existentes
