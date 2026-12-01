## Purpose

Estabelecer uma linguagem visual semântica, acessível e responsiva que mantenha todos os componentes da Sobreiro coerentes sem acoplá-los a valores visuais arbitrários.

## ADDED Requirements

### Requirement: Catálogo completo de tokens
O design system SHALL oferecer tokens primitivos e semânticos para cores, tipografia, espaçamento, dimensões, bordas, raios, sombras, camadas e movimento. Tokens semânticos SHALL ser nomeados pela função e SHALL cobrir superfícies claras, escuras, de mídia e de destaque, seus textos, bordas e estados interativos.

#### Scenario: Componente usa uma decisão visual recorrente
- **WHEN** um componente aplica cor, espaçamento, tipografia, raio, borda, sombra, camada ou movimento recorrente
- **THEN** ele referencia o token semântico correspondente em vez de repetir um valor arbitrário

#### Scenario: Componente muda de contexto de superfície
- **WHEN** um componente suportado é renderizado sobre superfície clara ou escura
- **THEN** seus tokens de texto, borda, ícone e foco preservam a hierarquia visual e o contraste exigidos para o contexto

### Requirement: Hierarquia tipográfica da marca
O design system SHALL disponibilizar papéis tipográficos fluidos para display, título de seção, eyebrow, corpo, legenda e controle. Títulos editoriais SHALL usar a família serifada configurada e os demais papéis SHALL usar a família sem serifa configurada, com fallbacks estáveis enquanto as fontes oficiais não estiverem disponíveis.

#### Scenario: Conteúdo editorial é renderizado
- **WHEN** a Home exibe um título editorial e seu texto de apoio
- **THEN** o título e o corpo usam papéis tipográficos distintos, legíveis e fluidos sem depender de estilos locais duplicados

### Requirement: Geometria e ritmo responsivos
O design system SHALL fornecer escalas funcionais para gutters, espaçamento entre seções e componentes, largura de conteúdo, alvos de toque, raios e bordas. As escalas SHALL permitir preservar o frame editorial, os painéis arredondados e a densidade do UI MAP sem usar alturas fixas para as seções.

#### Scenario: Viewport muda de tamanho
- **WHEN** a página é exibida em mobile estreito, mobile de referência, tablet ou desktop
- **THEN** gutters, tipografia e espaçamentos se adaptam dentro das escalas definidas enquanto o conteúdo determina a altura das regiões

### Requirement: Base de interação acessível
Todo controle do design system SHALL ter foco visível, semântica nativa ou equivalente, contraste compatível com WCAG 2.2 AA e alvo de toque de pelo menos 44 por 44 pixels. Estados não SHALL depender exclusivamente de cor ou de hover para comunicar significado.

#### Scenario: Pessoa navega por teclado
- **WHEN** o foco alcança um link, botão ou controle do carrossel
- **THEN** um indicador de foco de contraste adequado fica visível e o controle pode ser acionado pelo teclado esperado para seu elemento semântico

#### Scenario: Pessoa usa uma tela de toque
- **WHEN** um controle visual compacto é exibido no cabeçalho, carrossel ou rodapé
- **THEN** sua área interativa mantém no mínimo 44 por 44 pixels sem forçar o elemento visual a ocupar toda essa área

### Requirement: Movimento progressivo e reduzível
O design system SHALL limitar movimento a transições curtas de estado e, quando habilitado, deslocamento do track e indicador do carrossel. O sistema SHALL remover deslocamentos e reduzir transições não essenciais quando a preferência por movimento reduzido estiver ativa e SHALL proibir autoplay por padrão.

#### Scenario: Movimento reduzido está ativo
- **WHEN** o ambiente informa `prefers-reduced-motion: reduce`
- **THEN** animações e deslocamentos não essenciais são eliminados ou reduzidos a duração imperceptível sem ocultar conteúdo ou estado

#### Scenario: Carrossel é exibido sem configuração adicional
- **WHEN** o componente de projetos é inicializado com sua configuração padrão
- **THEN** nenhum item avança automaticamente
