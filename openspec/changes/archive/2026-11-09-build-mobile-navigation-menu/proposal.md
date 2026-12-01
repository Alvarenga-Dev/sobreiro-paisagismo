## Why

O cabeçalho da Sobreiro já apresenta um gatilho de menu, mas ele permanece desabilitado e não oferece navegação em telas mobile. `docs/UI-MAP-MENU-MOBILE.md` agora fornece o contrato visual e comportamental necessário para transformar esse ponto morto em uma navegação modal coerente com a marca, acessível e utilizável em todas as rotas.

## What Changes

- Criar uma navegação mobile controlada que conecte o `MenuTrigger` existente a backdrop, painel lateral, controle de fechar, marca, lista principal, ações de contato e rodapé editorial.
- Implementar os estados fechado, abrindo, aberto e fechando, com animação lateral curta, scroll interno, bloqueio da página ao fundo e alternativa sem deslocamento para `prefers-reduced-motion`.
- Tratar o painel aberto como uma navegação modal: fundo não interativo, foco inicial no controle de fechar, contenção de foco, fechamento por `Escape`, backdrop, link interno e botão explícito, seguido de retorno do foco ao gatilho quando aplicável.
- Usar uma fronteira cliente pequena em `MobileNavigation`, preservando `SiteHeader`, páginas e conteúdo estático como Server Components sempre que possível.
- Alimentar a navegação por dados locais readonly e tipados, reutilizando destinos já confirmados pela Home (`início`, `sobre`, `projetos`, `benefícios` e `contato`) sem criar novas páginas como parte desta mudança.
- Expor o item correspondente à página atual com tratamento visual e `aria-current="page"`, sem depender somente de cor.
- Reutilizar `BrandLockup`, `BrandEmblem`, `ButtonLink`, `LineIcon` e `BotanicalDecoration`; adicionar somente as variantes, ícones e papéis de token indispensáveis ao menu.
- Modelar WhatsApp e telefone como ações configuráveis. A implementação não inventará número ou URL: uma ação sem destino validado não será apresentada como link operacional.
- Manter a navegação desktop/tablet, novas rotas, analytics, CMS e integrações externas fora do escopo.
- Documentar os novos componentes e estados no Design System e adicionar testes de interação, teclado, foco, links, responsividade observável e regressão do cabeçalho.

## Capabilities

### New Capabilities

- `mobile-navigation-menu`: Define a navegação modal mobile, sua integração com o cabeçalho, conteúdo configurável, estados visuais, comportamento responsivo, gerenciamento de foco, fechamento e requisitos de acessibilidade.

### Modified Capabilities

- Nenhuma. Não há specs principais em `openspec/specs/`; as extensões das primitivas atuais fazem parte da nova capacidade e devem preservar os contratos observáveis existentes.

## Impact

- Novos componentes compartilhados em `app/_components/`, principalmente `MobileNavigation`, `MobileMenu` e `MobileMenuItem`.
- Extensões compatíveis em `SiteHeader`, `BrandLockup`, `LineIcon`, conteúdo global tipado, tokens e estilos de `app/globals.css`.
- Novos testes colocados junto aos componentes e atualização de `docs/DESIGN-SYSTEM.md`.
- Nenhuma nova dependência, API, persistência, variável de ambiente ou rota obrigatória.
- Validação por TypeScript, Jest, ESLint, build do Next.js e inspeções visuais e de acessibilidade em viewports mobile.
