## Why

O catálogo de `/projetos` já apresenta o portfólio real, mas seus cards ainda terminam em “Detalhes em breve” e não permitem conhecer a narrativa ou a galeria completa de cada trabalho. A nova página de detalhe transforma `docs/UI-MAP-DETALHE-PROJETO.md` em uma experiência editorial acessível e indexável, preservando o catálogo existente como fonte única e mantendo projetos sem aprovação explícita fora da navegação pública.

## What Changes

- Criar o template Server Component `/projetos/[slug]` com hero fotográfico, breadcrumb, apresentação, galeria editorial responsiva, soluções opcionais, retorno ao catálogo, banner de contato e rodapé global.
- Usar o `id` atual como slug estável; gerar paths e metadados a partir do catálogo e responder com `notFound()` para slug inexistente ou projeto não publicado.
- Estender o catálogo tipado somente com os dados novos do detalhe: controle explícito de publicação, frase editorial opcional, mídia de hero opcional que referencia a galeria existente e lista opcional de soluções.
- Preservar `summary` como texto de “Sobre o projeto”, a ordem e os textos alternativos de `images` como contrato da galeria e `cover` como fallback do hero, sem duplicar conteúdo ou transformar os textos demonstrativos do print em dados reais.
- Tornar os cards de projetos publicados links para seus detalhes e manter “Detalhes em breve” nos demais, sem inferir aprovação a partir do campo livre `status`.
- Reusar `SiteFrame`, `SiteHeader`, `SiteFooter`, tipografia, superfícies, ornamentos e contatos globais; evoluir `ContactBanner` para uma segunda ação visual e `LineIcon` apenas com os ícones realmente necessários.
- Implementar a galeria sem lightbox ou carrossel: as quatro primeiras imagens formam o mosaico editorial e eventuais imagens adicionais continuam em grade, sem ocultação; em telas estreitas todas seguem a ordem do DOM.
- Cobrir publicação, lookup de slug, paths estáticos, metadados, 404, semântica, conteúdo opcional, ordem/alt da galeria, navegação dos cards e regressões de componentes compartilhados com testes automatizados e revisão visual/acessível.

Não inclui CMS, API, formulário, analytics, compartilhamento, lightbox, zoom, download, navegação anterior/próximo, projetos relacionados, dados estruturados ou publicação de conteúdo e direitos ainda não aprovados.

## Capabilities

### New Capabilities

- `project-detail-experience`: composição visual, semântica e comportamento responsivo da página individual, incluindo hero, visão geral, galeria, soluções opcionais, retorno ao catálogo e conversão.
- `project-detail-publication`: modelo editorial, elegibilidade pública, resolução de slug, geração estática, metadados, 404 e ativação seletiva dos links nos cards do catálogo.

### Modified Capabilities

Nenhuma spec consolidada: `openspec/specs/` ainda não contém capacidades. As mudanças existentes em `openspec/changes/` são contexto de compatibilidade; esta mudança acrescenta contratos novos sem reescrever seus delta specs.

## Impact

- Novos arquivos em `app/projetos/[slug]/` para rota dinâmica, conteúdo de página, componentes locais, estado `not-found` e testes.
- Extensão validada de `images/portfolio/catalog.json` e `app/_content/portfolioCatalog.ts`, incluindo consulta por slug e transformação de cards com href somente quando o detalhe estiver publicado.
- Ajustes aditivos em `app/_components/ContactBanner.tsx`, `app/_components/LineIcon.tsx`, `app/_components/ProjectCard.tsx` e respectivos testes; atualização de `docs/DESIGN-SYSTEM.md` quando a API compartilhada mudar.
- Estilos escopados da rota em `app/globals.css`, usando os tokens atuais de `app/color-tokens.css` e sem nova tecnologia de estilos.
- Sem novas dependências, API, persistência ou Client Component para a galeria; a rota permanece estática/SSR conforme os recursos nativos do App Router.
- A implementação depende de aprovação editorial explícita por registro para expor cada URL. Ausência de aprovação não bloqueia o template, mas mantém o projeto sem href e sua rota pública indisponível.
