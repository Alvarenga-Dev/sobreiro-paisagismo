## Why

A Sobreiro apresenta apenas uma seleção de projetos no carrossel da Home, sem uma página para explorar o portfólio por categoria. A rota `/projetos` transformará o contrato de `docs/UI-MAP-PROJETOS.md` em um catálogo acessível, compartilhável e integrado à identidade e à navegação já implementadas.

## What Changes

- Criar a página Projetos com hero fotográfico, sete filtros, seis projetos na ordem editorial do mapa, banner de contato e rodapé global.
- Adotar categoria única na URL (`?categoria=piscinas`), acesso direto com HTML filtrado, histórico do navegador, anúncio de resultados e estado vazio com recuperação.
- Reusar `SiteFrame` fullBleed, `SiteHeader` floating, menu mobile funcional e `siteContent`, que já existem; preservar os breakpoints e o comportamento global do menu.
- Estender `ProjectCard` com layout `split` responsivo e estado informativo quando não houver destino; manter `stacked` e o comportamento dos consumidores existentes como padrão.
- Acrescentar descrição opcional ao `ContactBanner`, indicação de página atual e ícones opcionais de contato ao rodapé, além dos ícones de categoria realmente ausentes.
- Direcionar o item global “Projetos” e “Ver todos” da Home para `/projetos`, mantendo a seção e o carrossel de descoberta na Home.
- Separar conteúdo, categorias, mídia e disponibilidade dos destinos. Na ausência de detalhes, os cards serão informativos; sem WhatsApp configurado, o banner usará o contato existente com rótulo coerente. Não fabricar destinos ou apresentar dados do mockup como fatos confirmados.
- Cobrir filtros, semântica, navegação e regressões com a infraestrutura de testes existente; documentar as extensões do Design System.

Não inclui páginas ou modais de detalhe, CMS, API, integrações novas, busca, paginação, animações de entrada, reformulação do menu ou navegação desktop nova.

## Capabilities

### New Capabilities

- `projects-page-experience`: composição visual e editorial de `/projetos`, cards responsivos, conversão com destinos coerentes e integração com shell e navegação existentes.
- `projects-catalog-filtering`: filtros por categoria com URL compartilhável, renderização inicial no servidor, histórico, estado vazio e atualização acessível.

### Modified Capabilities

Nenhuma spec consolidada: `openspec/specs/` ainda não contém capacidades. As mudanças anteriores concluídas permanecem em `openspec/changes/`; são contexto de compatibilidade, não serão reescritas nem arquivadas aqui. A nova experiência define a transição dos links de descoberta para a rota dedicada.

## Impact

- Novos arquivos em `app/projetos/` para composição, conteúdo tipado, filtros e testes.
- Extensões aditivas em `app/_components/ProjectCard.tsx`, `ContactBanner.tsx`, `SiteFooter.tsx` e `LineIcon.tsx`; estilos escopados em `app/globals.css` e tokens funcionais adicionais somente se necessários.
- Ajustes pontuais em `app/_content/siteContent.ts`, `app/_home/ProjectsSection.tsx` e testes de navegação/consumidores afetados; atualização de `docs/DESIGN-SYSTEM.md`.
- Sem novas dependências ou mudanças de infraestrutura. Jest/Testing Library e ESLint CLI já estão configurados; a proposta considera esse estado real, posterior às ressalvas antigas do AGENTS e do UI map.
- A leitura de filtros na requisição admite renderização dinâmica da rota, mantendo conteúdo estático em módulo e Server Components. A decisão detalhada e os limites editoriais estão em `design.md`.
