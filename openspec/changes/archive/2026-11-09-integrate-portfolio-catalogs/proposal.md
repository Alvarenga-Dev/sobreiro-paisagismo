## Why

O portfólio já foi organizado em `images/portfolio/catalog.json`, mas a página `/projetos` e a seção de projetos da Home ainda exibem referências provisórias do Unsplash e conteúdo fictício. Integrar o catálogo real agora concentra títulos, categorias, capas e galerias em uma fonte editorial única, permitindo que os cards representem o trabalho da Jéssica Sobreiro e que a Home tenha três destaques consistentes com o portfólio.

## What Changes

- Integrar `images/portfolio/catalog.json` à página `/projetos`, substituindo os seis projetos provisórios e suas mídias remotas pelos projetos reais organizados no catálogo.
- Adaptar o modelo de projeto para consumir `id`, `title`, `summary`, `status`, `cover` e `images`, usando `cover` como imagem principal do card e mantendo as demais imagens disponíveis para a futura página de detalhes.
- Atualizar a taxonomia e os filtros de `/projetos` para refletir os tipos de trabalho presentes no catálogo, preservando filtro por URL, renderização inicial no servidor, estado vazio e navegação acessível.
- Criar `images/portfolio/home-catalog.json` como catálogo editorial da Home, contendo exatamente três referências aos projetos em destaque e suas ordens de exibição, sem duplicar a galeria completa.
- Alimentar `homeContent.projects` a partir do catálogo da Home, usando as capas oficiais e mantendo a seção com três cards, carrossel progressivo e link para `/projetos`.
- Definir uma seleção inicial de destaques variados para a Home: residência com piscina e área gourmet, Coffee Comfort e jardim vertical residencial; manter a seleção facilmente editável no catálogo da Home.
- Preservar a separação entre projetos fotografados e `conceitos-e-renders`, evitando apresentar automaticamente a casa suspensa na mata como obra executada.
- Registrar no catálogo e nos tipos os estados editoriais que exigem confirmação antes da publicação, como imagens com possível marca d’água, origem gerada por IA ou autoria ainda não confirmada.
- Atualizar testes, documentação de conteúdo e metadados de imagem para cobrir a nova fonte local e garantir que todos os cards tenham `alt`, dimensões, `sizes` e caminho válido.

## Capabilities

### New Capabilities

- `portfolio-catalog-integration`: fonte local tipada para os projetos reais, conversão para cards, filtros por tipos de trabalho e preparação da galeria de detalhes.
- `home-featured-projects-catalog`: catálogo editorial independente para selecionar e ordenar exatamente três projetos em destaque na Home a partir do portfólio completo.

### Modified Capabilities

Nenhuma. O diretório `openspec/specs/` ainda não possui capacidades consolidadas; as duas capacidades desta mudança serão novas.

## Impact

- Arquivos de conteúdo: `images/portfolio/catalog.json`, novo `images/portfolio/home-catalog.json` e possivelmente tipos/utilitários próximos de `app/projetos/` ou `app/_content/`.
- Página de projetos: `app/projetos/projectsContent.ts`, filtros, adaptação do `ProjectCard` e testes de `/projetos`.
- Home: `app/_home/homeContent.ts`, seção/carrossel de projetos e testes associados.
- Imagens: uso de ativos locais organizados em `images/portfolio`; nenhuma nova dependência ou API será necessária.
- Futuro: os caminhos das galerias ficam prontos para uma rota de detalhes, mas esta mudança não cria a página de detalhe nem inventa URLs de projeto que ainda não existem.
