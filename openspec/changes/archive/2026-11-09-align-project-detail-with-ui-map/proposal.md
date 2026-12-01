## Why

A página `/projetos/[slug]` já publica o conteúdo real de cada projeto, mas o hero atual não mostra categoria nem resumo e a galeria depende de um mosaico rígido que repete a capa e pressupõe ao menos quatro imagens. O contrato definido em `docs/UI-MAP-DETALHE-PROJETO.md` precisa ser aplicado para tornar a abertura mais informativa e a sequência fotográfica intencional de mobile a ultrawide, inclusive quando o acervo for reduzido.

## What Changes

- Reestruturar o hero full-bleed para apresentar breadcrumb, categoria, título com acento editorial opcional e resumo sobre a fotografia, removendo o divisor botânico e mantendo contraste mesmo durante falha da imagem.
- Transformar a superfície clara em uma abertura editorial que combina narrativa adicional opcional e a primeira mídia disponível, sem repetir o `summary` já apresentado no hero.
- Derivar uma coleção visual sem arquivos duplicados e sem repetição imediata da mídia do hero quando houver outra imagem única, preservando a ordem editorial das demais mídias e uma descrição acessível para cada fotografia exibida.
- Fazer a galeria estática adaptar sua composição à quantidade real de mídias (`0`, `1`, `2`, `3`, `4` e `5+`), sem células vazias, ativos fabricados, controles falsos, masonry por JavaScript ou recortes incompatíveis com a proporção original.
- Ampliar o trilho fotográfico de forma limitada em telas ultrawide, sem aumentar indefinidamente o bloco de leitura, a tipografia ou a altura do hero; em telas estreitas, preservar uma única ordem DOM e visual.
- Estender o catálogo tipado somente com decisões editoriais opcionais necessárias ao alvo: acento explícito no título, narrativa posterior ao hero e pontos focais responsivos, todos validados e com omissão segura.
- Preservar Navbar, menu, publicação, geração estática, metadados, 404, soluções aplicadas, `Ver outros projetos`, banner de contato, footer e a ordem atual do pré-footer.
- Cobrir contratos de conteúdo, deduplicação, alternativa textual, quantidades de galeria, semântica, responsividade e regressões com testes automatizados e revisão visual/acessível.

Não inclui lightbox, zoom, download, carrossel, swipe, paginação, projetos relacionados ou anterior/próximo, novo CTA, formulário, agenda, analytics, CMS, API, persistência nem criação de texto ou mídia editorial inexistente.

## Capabilities

### New Capabilities

- `project-detail-ui-map-alignment`: alinhamento responsivo do hero, narrativa e galeria de `/projetos/[slug]` ao UI Map, incluindo contratos editoriais opcionais, preparação acessível das mídias e composições por quantidade.

### Modified Capabilities

Nenhuma spec consolidada: `openspec/specs/` ainda não contém capacidades. A mudança concluída `build-project-detail-page` permanece como contexto de compatibilidade; este delta especializa sua apresentação sem reescrever o artefato histórico.

## Impact

- Extensão compatível de `images/portfolio/catalog.json` e de tipos, parser, validações e helpers em `app/_content/portfolioCatalog.ts`; nenhum projeto passa a exigir os novos campos opcionais.
- Reorganização de `app/projetos/[slug]/page.tsx` e dos componentes locais `ProjectDetailHero`, `ProjectOverview` e `ProjectGallery`, possivelmente consolidando narrativa e fotos em uma composição local de história/galeria.
- Ajustes escopados em `app/globals.css` e, somente se houver reuso comprovado, novo token funcional de largura em `app/color-tokens.css`; sem dependências ou Client Components novos.
- Atualização de `app/projetos/[slug]/ProjectDetailPage.test.tsx`, testes do catálogo e documentação do Design System quando o contrato de dados ou o padrão visual compartilhável mudar.
- Nenhuma mudança nos destinos públicos, na fronteira `draft`/`published`, nos componentes globais ou na composição posterior à galeria.
