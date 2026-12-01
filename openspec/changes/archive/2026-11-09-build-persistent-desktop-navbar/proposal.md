## Why

O cabeçalho atual é instanciado por cada página e participa da mesma transição que o conteúdo da rota, fazendo a navegação desaparecer e remontar entre páginas. O contrato de `docs/UI-MAP-NAVBAR-DESKTOP.md` pede uma Navbar desktop global, contínua e animada, capaz de orientar e converter sem perder contexto durante a navegação.

## What Changes

- Mover a propriedade da Navbar e do skip link para o layout compartilhado, mantendo uma única instância global enquanto as rotas mudam.
- Adicionar no desktop a navegação horizontal com os cinco destinos existentes, marca navegável, estado ativo semântico e indicador oliva animado.
- Compartilhar uma fonte tipada de destinos entre desktop e mobile e trocar as duas apresentações em um breakpoint definido pelo conteúdo, sem duplicar landmarks interativos.
- Exibir o CTA `Fale no WhatsApp` somente quando houver um destino real validado, preservando o contato já disponível quando essa configuração estiver ausente.
- Restringir a animação de saída e entrada ao conteúdo mutável da rota, mantendo a Navbar estável e respeitando movimento reduzido, foco e navegações rápidas.
- Centralizar no shell os tokens de inset, altura, camada e clearance da Navbar e mantê-la fixa no topo da viewport durante o scroll.
- **BREAKING**: remover das páginas e do contrato de `SiteFrame` a responsabilidade de fornecer o cabeçalho e o skip link, substituindo-a pela composição global do layout.

## Capabilities

### New Capabilities

- `persistent-site-navigation`: Define a Navbar global persistente, sua navegação desktop, estado ativo, CTA configurável, adaptação para o menu mobile e contrato visual/acessível.
- `route-content-transition`: Define a substituição animada somente do conteúdo da rota sob a Navbar persistente, incluindo movimento reduzido, foco e prevenção de transições indevidas.

### Modified Capabilities

- Nenhuma. Não há especificações principais publicadas em `openspec/specs/`; os contratos relacionados existentes permanecem em mudanças ainda não sincronizadas.

## Impact

- Afeta `app/layout.tsx`, `SiteHeader`, `SiteFrame`, `RouteTransition`, a fonte global em `app/_content/siteContent.ts`, páginas existentes, testes e tokens/estilos em `app/globals.css`.
- Reutiliza `BrandLockup`, `ButtonLink`/`ContactButton` e `MobileNavigation`, preservando Server Components e limitando o código cliente à URL, ao indicador e à transição.
- Exige compatibilidade com `/`, `/sobre`, `/projetos`, detalhes de projeto, hashes da Home e filtros por query string.
- Não adiciona dependências, serviços externos, analytics, CMS nem um número/URL fictício de WhatsApp.
