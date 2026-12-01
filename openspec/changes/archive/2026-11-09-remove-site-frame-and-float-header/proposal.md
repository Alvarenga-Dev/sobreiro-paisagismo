## Why

A Home hoje é apresentada dentro de um frame com margem externa, largura máxima, borda, cantos arredondados e sombra, o que cria uma moldura indesejada entre o conteúdo e as bordas do navegador. A navegação também está presa ao fluxo desse frame; ela deve se tornar a única superfície destacada no topo, flutuando sobre o hero conforme a referência visual de menor largura.

## What Changes

- Fazer a superfície principal da página ocupar toda a largura do viewport, sem gutter externo, limite máximo de largura, borda, raio ou sombra no contêiner global.
- Manter a ordem semântica e a composição das seções existentes, permitindo que seus fundos e mídias cheguem às bordas do navegador.
- Transformar a navbar em uma superfície flutuante e responsiva, com recuo próprio das bordas do viewport, cantos arredondados, contorno sutil e sobreposição ao topo do hero.
- Reservar no hero espaço suficiente para que a navbar sobreposta não cubra título, texto ou ações em nenhuma largura suportada.
- Preservar o comportamento responsivo atual dos elementos internos da navbar: CTA de contato visível quando houver espaço e controle de menu acessível em larguras menores.
- Cobrir com testes os contratos estruturais relevantes e validar visualmente desktop, tablet e mobile, inclusive foco visível e ausência de overflow horizontal.

## Capabilities

### New Capabilities

- `viewport-shell-layout`: Define o shell full-bleed da página e o comportamento visual, responsivo e acessível da navbar flutuante sobre o hero.

### Modified Capabilities

- Nenhuma. Não há especificações principais publicadas em `openspec/specs/`; o novo contrato será registrado como uma capacidade própria.

## Impact

- CSS global e tokens de layout em `app/globals.css`, especialmente `.siteFrame`, `.siteHeader`, `.homeHero` e seus breakpoints.
- Estrutura dos componentes `SiteFrame` e `SiteHeader` apenas se necessária para expressar corretamente o posicionamento; não há mudança prevista nas suas APIs públicas nem no conteúdo da Home.
- Testes da Home e do cabeçalho deverão refletir o novo contrato estrutural sem acoplar-se a coordenadas exatas ou detalhes frágeis de CSS.
- Nenhuma dependência, API externa, rota, conteúdo editorial ou integração será adicionada.
