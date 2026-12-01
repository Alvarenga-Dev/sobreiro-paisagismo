## Purpose

Definir o catálogo completo e reutilizável de componentes identificado no UI MAP Home, com contratos previsíveis de conteúdo, aparência, interação, acessibilidade e documentação.

## ADDED Requirements

### Requirement: Cobertura integral do catálogo do UI MAP
O design system SHALL cobrir todos os nós nomeados do UI MAP por um componente público, um componente local de seção ou um slot estrutural documentado. O catálogo SHALL incluir `ButtonLink`, `SectionHeading`, `DisplayHeading`, `SupportingCopy`, `LineIcon`, `CardSurface`, `PaginationDots`, `BrandLockup`, `BrandEmblem`, `BotanicalDecoration`, `ContactButton`, `SecondaryButton`, `MenuTrigger`, `ActionGroup`, `BenefitCard`, `ProjectCard`, `SectionAction`, `MediaFrame`, `QuoteCard`, `MediaQuoteComposite`, `BannerMessage`, `FooterBrand`, `FooterNavGroup`, `SocialLinks`, `LegalBar`, `SiteFrame`, `SiteHeader`, `HeroSection`, `HeroBackdrop`, `HeroContent`, `BenefitsPanel`, `ProjectsSection`, `ProjectCarousel`, `AboutPanel`, `ContactBanner` e `SiteFooter`.

#### Scenario: Catálogo é conferido contra a árvore de composição
- **WHEN** a documentação e a implementação são comparadas com a árvore do UI MAP Home
- **THEN** cada nó nomeado possui proprietário, contrato e uso documentados, sem região visual órfã

### Requirement: Primitivas de ação, texto e superfície
`ButtonLink` SHALL oferecer variantes `accent`, `outlineInverse` e `outlineNeutral`, tamanhos `md` e `lg`, e ícones opcionais antes ou depois do rótulo. `SectionHeading` SHALL oferecer contextos `onDark` e `onLight`, eyebrow e fragmento destacado tipado. `DisplayHeading`, `SupportingCopy`, `LineIcon`, `CardSurface` e `PaginationDots` SHALL possuir tamanhos, contextos ou estados coerentes com seus papéis descritos no UI MAP.

#### Scenario: Ação é reutilizada em contextos diferentes
- **WHEN** a mesma primitiva de ação é usada no hero, no bloco Sobre ou no banner final
- **THEN** variante, tamanho e ícone mudam por propriedades documentadas enquanto foco, semântica e área de toque permanecem consistentes

#### Scenario: Título usa trecho de destaque
- **WHEN** um título editorial precisa realçar parte do texto em oliva
- **THEN** o componente recebe fragmentos tipados e produz uma ordem de leitura contínua sem exigir HTML arbitrário do consumidor

#### Scenario: Paginação informa posição
- **WHEN** uma coleção possui mais de uma página
- **THEN** `PaginationDots` diferencia a página ativa visualmente e por informação acessível sem usar apenas cor

### Requirement: Elementos de marca e decoração
`BrandLockup`, `BrandEmblem`, `FooterBrand` e `BotanicalDecoration` SHALL aceitar ativos substituíveis e dimensões estáveis. Elementos de marca informativos SHALL possuir alternativa textual adequada, enquanto ornamentos puramente decorativos SHALL permanecer ocultos da árvore de acessibilidade e não SHALL interceptar interação.

#### Scenario: Ativo oficial ainda não está disponível
- **WHEN** um logo, emblema ou ornamento definitivo não foi fornecido
- **THEN** o componente mantém seu contrato de tamanho e acessibilidade com um fallback substituível sem acoplar o layout ao arquivo temporário

### Requirement: Cards e composições de conteúdo
`BenefitCard`, `ProjectCard`, `MediaFrame`, `QuoteCard` e `MediaQuoteComposite` SHALL receber conteúdo e mídia por contratos tipados, preservar proporções definidas e suportar as superfícies previstas. Um `ProjectCard` navegável SHALL expor um único link principal sem controles interativos aninhados.

#### Scenario: Lista é alimentada por conteúdo local
- **WHEN** benefícios ou projetos são mapeados a partir de dados locais
- **THEN** cada card renderiza título, descrição ou metadados e mídia previstos sem duplicação de marcação

#### Scenario: Card de projeto recebe foco ou apontador
- **WHEN** um `ProjectCard` navegável recebe `focus-visible`, `focus-within`, hover suportado ou pressão por toque
- **THEN** ele comunica o estado interativo sem esconder metadados e sem criar destinos concorrentes dentro do card

#### Scenario: Citação se adapta a tela estreita
- **WHEN** não há espaço seguro para manter a citação sobreposta à mídia
- **THEN** `MediaQuoteComposite` reduz ou remove a sobreposição mantendo mídia, citação, autoria e ordem de leitura

### Requirement: Ações semânticas compostas
`ContactButton`, `SecondaryButton`, `ActionGroup`, `SectionAction` e `BannerMessage` SHALL compor as primitivas do sistema sem duplicar estilos ou alterar a semântica do destino. Ações de navegação SHALL ser links e ações de interface SHALL ser botões.

#### Scenario: Destino de contato é configurado
- **WHEN** `ContactButton` recebe um destino válido de contato
- **THEN** ele o expõe como link com rótulo acessível consistente em todos os pontos de uso

### Requirement: Cabeçalho e gatilho de menu
`SiteHeader` SHALL organizar `BrandLockup`, `ContactButton` e `MenuTrigger` em uma linha no mobile de referência e permitir quebra controlada apenas quando necessário em telas mais estreitas. `MenuTrigger` SHALL suportar estados fechado, pressionado, focado e expandido, e SHALL comunicar a relação com o painel controlado sem exigir que o conteúdo desse painel faça parte desta mudança.

#### Scenario: Menu é alternado
- **WHEN** a pessoa aciona `MenuTrigger`
- **THEN** o estado expandido controlado é atualizado e `aria-expanded` e `aria-controls` refletem o painel associado

#### Scenario: Menu permanece sem painel definitivo
- **WHEN** o conteúdo do menu expandido ainda não foi definido
- **THEN** o gatilho pode ser demonstrado e testado por seu contrato controlado sem inventar navegação ou conteúdo não presente no UI MAP

### Requirement: Carrossel de projetos com melhoria progressiva
`ProjectCarousel` SHALL tornar todos os projetos alcançáveis em uma faixa horizontal mesmo sem comportamento cliente. Quando paginação interativa estiver habilitada, o componente SHALL fornecer navegação anterior e próxima, página ativa, estados de início e fim, operação por teclado e atualização acessível; ele SHALL NOT habilitar autoplay.

#### Scenario: JavaScript ou paginação interativa não está disponível
- **WHEN** a coleção é renderizada apenas como conteúdo ou a melhoria cliente falha
- **THEN** todos os projetos permanecem visíveis e alcançáveis por rolagem horizontal

#### Scenario: Pessoa muda a página ativa
- **WHEN** a pessoa aciona próximo, anterior ou um indicador navegável
- **THEN** o conjunto visível, os estados de início e fim e a informação de página ativa são atualizados de forma sincronizada

### Requirement: Componentes estruturais e seções
`SiteFrame`, `HeroSection` com `HeroBackdrop` e `HeroContent`, `BenefitsPanel`, `ProjectsSection`, `AboutPanel`, `ContactBanner` e `SiteFooter` SHALL expor slots ou propriedades suficientes para compor todo o conteúdo mapeado. `FooterNavGroup`, `SocialLinks` e `LegalBar` SHALL usar listas e links semânticos com rótulos de navegação distinguíveis.

#### Scenario: Seção é reutilizada com outro conteúdo
- **WHEN** uma seção recebe textos, links, cartões ou mídia diferentes mas compatíveis com seu contrato
- **THEN** ela preserva hierarquia, superfícies e comportamento responsivo sem depender da redação ou fotografia original

#### Scenario: Rodapé possui múltiplos grupos
- **WHEN** o rodapé renderiza marca, navegação, redes sociais e conteúdo legal
- **THEN** cada grupo mantém estrutura semântica, nome acessível e ordem de leitura coerente na grade compacta

### Requirement: Documentação executável do design system
Cada componente reutilizável SHALL documentar propósito, proprietário, API, variantes, tamanhos, estados, comportamento, tokens, responsividade, teclado, anúncio por leitor de tela, recomendações de uso e ao menos um exemplo. Slots estruturais SHALL documentar por que não são exports independentes.

#### Scenario: Pessoa desenvolvedora consulta um componente
- **WHEN** uma pessoa precisa aplicar ou estender um componente do catálogo
- **THEN** a documentação fornece informação suficiente para escolher a variante correta e verificar estados e acessibilidade sem ler estilos internos

