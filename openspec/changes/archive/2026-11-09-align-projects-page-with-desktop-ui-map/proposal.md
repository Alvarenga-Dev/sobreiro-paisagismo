## Why

A rota `/projetos` já entrega catálogo, filtros e detalhes publicados, mas sua composição desktop ainda segue o contrato visual anterior: hero sem eyebrow ou frase editorial, catálogo em lista de uma coluna e banner contido sem mídia. O novo `docs/UI-MAP-PROJETOS-DESKTOP.md` define um alvo mais rico que precisa ser reconciliado com o comportamento verdadeiro do produto, sem copiar estados fictícios do screenshot nem duplicar o catálogo.

## What Changes

- Alinhar o hero desktop de `/projetos` ao UI Map com eyebrow, título editorial, apoio e frase complementar sobre a mídia, removendo o divisor visual atual.
- Reestruturar o início do catálogo com eyebrow, `h2` visível, filtros em pills de largura intrínseca e nota botânica editorial, preservando filtragem por URL, renderização no servidor e anúncio acessível de resultados.
- Apresentar os oito projetos em grade desktop de duas colunas, com metades de mídia e conteúdo, direção alternada e superfícies clara/escura em padrão xadrez, mantendo ordem DOM coerente e fallback empilhado.
- Evoluir `ProjectCard` com variantes tipadas de direção e superfície, sem alterar o layout padrão da Home nem o contrato de link único dos detalhes publicados.
- Transformar o contato final em uma faixa fotográfica full-bleed com eyebrow, mensagem, apoio, ações verdadeiras e frase editorial lateral, mantendo um fallback de alto contraste se não houver mídia aprovada.
- Preservar o shell, a Navbar persistente, o rodapé global, o catálogo tipado, os oito destinos de detalhe, o estado vazio e as fontes editoriais atuais quando divergirem do screenshot.
- Atualizar testes semânticos, responsivos e de regressão, além da documentação do design system afetada; validar teclado, contraste, zoom, movimento reduzido e filtragem sem JavaScript.

## Capabilities

### New Capabilities

- `projects-page-desktop-alignment`: Define a experiência reconciliada de `/projetos`, incluindo hero editorial, introdução e filtros do catálogo, grade xadrez responsiva, cards acionáveis ou informativos e contato fotográfico integrado ao shell global.

### Modified Capabilities

- Nenhuma. Não há especificações principais publicadas em `openspec/specs/`; os contratos anteriores de Projetos permanecem em mudanças históricas ainda não sincronizadas.

## Impact

- Afeta `app/projetos/page.tsx`, `app/projetos/projectsContent.ts`, os componentes locais do hero e catálogo, `app/_components/ProjectCard.tsx`, possivelmente uma variante compatível de `ContactBanner`, os testes relacionados e os estilos/tokens em `app/globals.css` e `docs/DESIGN-SYSTEM.md`.
- Reutiliza `app/_content/portfolioCatalog.ts` como fonte única de categorias, ordem, copy, mídia e destinos; não adiciona API, CMS, estado global, Client Component ou dependência de produção.
- Integra-se ao shell persistente existente e não redefine Navbar, transição de rotas, rodapé, redes sociais ou política global de contato.
- Exige decisão ou fallback seguro para a mídia fotográfica do banner, mas não bloqueia a estrutura, o conteúdo e os estados acessíveis da página.
