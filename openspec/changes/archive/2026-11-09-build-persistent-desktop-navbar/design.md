## Context

Veja `proposal.md` para a motivação e `specs/` para o contrato observável. Hoje cada rota compõe `SiteFrame` com um `SiteHeader`, o skip link pertence ao frame da página e `RouteTransition` envolve todo o `children` do `body`. O resultado é que header, conteúdo principal e rodapé desaparecem juntos. A fonte dos cinco destinos já existe em `siteContent.mobileMenu`, mas está nomeada e tipada como conteúdo exclusivo do mobile; `SiteHeader` não possui lista horizontal e o estado ativo existe apenas no painel mobile.

A solução precisa conviver com alterações locais ainda não versionadas, preservar o App Router e Server Components por padrão, usar CSS global/tokens existentes e não criar dados de contato. O contrato visual e de movimento vem de `docs/UI-MAP-NAVBAR-DESKTOP.md`; o menu abaixo do breakpoint continua regido por `docs/UI-MAP-MENU-MOBILE.md`.

## Goals / Non-Goals

**Goals:**

- Estabelecer uma composição de shell cuja identidade sobreviva às mudanças de rota.
- Compartilhar conteúdo e regras de destino ativo entre as apresentações desktop e mobile.
- Coordenar saída, navegação e entrada sem animar a Navbar nem duplicar conteúdo acessível.
- Concentrar geometria e movimento em tokens funcionais e pequenas fronteiras cliente testáveis.

**Non-Goals:**

- Adicionar ocultação, compactação ou animação de entrada da Navbar dependente de scroll.
- Redesenhar o painel mobile, o conteúdo das páginas ou o rodapé.
- Configurar WhatsApp, inventar um fallback ou adicionar analytics, biblioteca de animação ou novo gerenciador de estado.
- Aplicar a transição completa a filtros por query string ou navegação entre âncoras da Home.

## Decisions

### 1. O layout raiz será o proprietário do shell persistente

`app/layout.tsx` continuará como Server Component e passará slots persistentes e mutáveis para um coordenador de navegação pequeno. A composição lógica será `skip link → SiteHeader global → RouteViewport`, com o header fora do elemento que recebe classes de saída/entrada. `SiteFrame` passará a representar somente `main` e `footer`; suas props `header` e a marcação do skip link serão removidas, e todas as páginas deixarão de importar `SiteHeader`.

Colocar o header em cada página foi rejeitado porque força remontagem e divergência. Colocar classes de transição no wrapper inteiro também foi rejeitado porque ainda faria a Navbar desaparecer. Tornar o próprio `RootLayout` cliente foi rejeitado porque ampliaria desnecessariamente a fronteira de JavaScript.

### 2. Um coordenador persistente capturará a intenção; apenas o viewport animará

O componente cliente do shell manterá as fases `visible`, `leaving` e `entering`, observará o pathname confirmado e capturará cliques internos no wrapper comum para que links da Navbar e da página usem a mesma transição. O elemento externo permanece estável; somente o `RouteViewport` recebe fase visual e estado de interação. A navegação é adiada apenas pela saída padrão e executada imediatamente com movimento reduzido.

O filtro de links preservará downloads, origem externa, outro `target`, botões não primários e modificadores. Pathname igual, inclusive hashes e mudanças de query, seguirá o navegador/Next.js sem transição completa. Uma nova intenção durante `leaving` cancelará o timer anterior e substituirá o destino pendente, fazendo o último link válido prevalecer. A entrada começa quando `usePathname` confirma a rota e não renderiza cópias simultâneas das páginas.

Uma captura instalada globalmente em `document` foi rejeitada por esconder o escopo e competir com outros comportamentos. Exigir um link proprietário em todo o site foi rejeitado por ampliar a migração e enfraquecer a melhoria progressiva dos links nativos.

### 3. O conteúdo global será neutro a viewport e continuará tipado

`MobileNavigationItem` e `MobileMenuContent.navigation` serão evoluídos para nomes globais, mantendo os mesmos IDs, rótulos, ordem e destinos. Desktop e mobile consumirão a mesma coleção; dados editoriais e contatos exclusivos do painel permanecem no contrato mobile. A regra compartilhada de correspondência classificará `/projetos` e descendentes como `projects`, reconhecerá os hashes `#beneficios` e `#contato` na Home e usará `home` para `/` sem hash reconhecido.

Duplicar arrays desktop/mobile foi rejeitado porque permite divergência silenciosa. Tratar todos os caminhos apenas por igualdade foi rejeitado porque detalhes de projeto perderiam o estado de `Projetos`. Como `usePathname` não expõe hash, a pequena ilha da navegação lerá o hash inicial e ouvirá `hashchange`, sem tornar o header inteiro dependente de estado cliente.

### 4. A navegação desktop terá uma única ilha cliente e um único indicador

`SiteHeader` continuará responsável pela superfície, marca e alternância responsiva. Um `DesktopNavigation` cliente renderizará a lista semântica, derivará `aria-current` da URL e controlará um único indicador posicionado dentro da lista. Medidas dos links ativos serão convertidas em custom properties de `transform` e largura; a primeira medição e o modo reduzido não interpolam, e mudanças posteriores usam os tokens de movimento. Recalcular após resize evita desalinhamento sem provocar relayout contínuo.

Um pseudo-elemento separado em cada link foi rejeitado porque produz desaparecimento/aparecimento, não deslocamento contínuo. Uma biblioteca de motion foi rejeitada porque a geometria é pequena, os tokens existentes bastam e o custo de dependência não se justifica.

### 5. O breakpoint será único e validado pelo conteúdo real

A implementação partirá de `64rem` como fronteira candidata para a composição completa e a ajustará apenas se a validação com os cinco rótulos, marca, CTA opcional e zoom demonstrar colisão. A mesma fronteira governará a visibilidade desktop, o gatilho mobile e a limpeza do diálogo ao redimensionar. Como CSS nativo não permite reutilizar uma custom property dentro de `@media`, o literal CSS e uma constante tipada da lógica mobile serão documentados como o mesmo contrato e cobertos por teste de comportamento.

Manter o breakpoint mobile atual de `40rem` foi rejeitado porque ele deixa uma faixa sem espaço suficiente para cinco destinos horizontais. Exibir duas navegações e apenas reduzir opacidade/escala foi rejeitado porque duplicaria landmarks e alvos de foco.

### 6. O CTA não será publicado antes do destino real

O header receberá a configuração global de WhatsApp e renderizará `Fale no WhatsApp` somente no estado discriminado `configured` e após validação do esquema de URL permitido. Enquanto `siteContent` mantiver o contato como `unavailable`, a área será omitida; e-mail, banner e rodapé continuam fornecendo os canais já verdadeiros. O ícone será decorativo quando existir um asset aprovado e poderá ser omitido sem alterar o nome acessível.

Usar o e-mail sob o rótulo de WhatsApp ou fabricar um número foi rejeitado por criar uma ação enganosa. Bloquear toda a Navbar até a configuração chegar também foi rejeitado porque navegação e contato são capacidades independentes.

### 7. Foco e interatividade acompanharão as fases visuais

O viewport da rota ficará `inert` e com `aria-hidden` somente durante a porção efetivamente oculta das fases de saída/entrada, nunca na renderização inicial do servidor. Ao concluir uma navegação interna controlada, o coordenador focalizará o `main` atual com `tabIndex={-1}` depois de torná-lo visível; o skip link usa o mesmo alvo. Timers e flags serão limpos em nova intenção e unmount. Em movimento reduzido, a navegação e o foco não aguardam a duração padrão.

Manter controles focáveis sob `opacity: 0` foi rejeitado porque cria uma discrepância entre visão e teclado. Sobrepor página antiga e nova foi rejeitado porque duplicaria landmarks, IDs e conteúdo anunciado.

### 8. Geometria e camadas serão papéis do shell

Tokens funcionais representarão inset, altura mínima, clearance, superfície, camada e durações da navegação. A Navbar usará `position: fixed` para manter o mesmo inset no topo da viewport durante o scroll. O viewport fornecerá o clearance compartilhado para o contrato de primeira seção; páginas não copiarão offsets numéricos. A superfície escura existente será refinada com borda, raio e opacidade suficientes antes de recorrer a efeitos de blur, preservando contraste sobre heros claros e escuros.

Aplicar offsets independentes em cada página foi rejeitado porque o header global precisa de uma única fonte geométrica. `position: sticky` foi rejeitado porque vincularia o comportamento aos limites de um ancestral; `position: absolute` foi substituído após a decisão posterior de manter a Navbar disponível durante toda a rolagem. A camada fixa usa a superfície opaca existente e permanece abaixo do diálogo mobile.

## Risks / Trade-offs

- [O wrapper cliente recebe slots renderizados pelo servidor] → manter estado e eventos apenas no coordenador, sem mover busca de dados ou conteúdo estático para o cliente, e confirmar o HTML inicial no build.
- [Hash não faz parte de `usePathname`] → sincronizar a ilha ativa com leitura inicial do navegador e `hashchange`, mantendo fallback de Home antes da hidratação.
- [Medidas do indicador mudam após fonte ou resize] → recalcular no primeiro layout útil e em resize, desabilitando transição na primeira posição para evitar salto desde a origem.
- [Breakpoint duplicado entre CSS e `matchMedia`] → centralizar a constante cliente, documentar seu espelho CSS e testar abertura/fechamento ao cruzar a fronteira.
- [Inert aplicado no momento errado pode prender o foco] → associar interatividade à fase, restaurá-la antes de focalizar o novo `main` e limpar estado em todo cancelamento/unmount.
- [Mudanças locais e mudanças OpenSpec concluídas tocam os mesmos componentes] → editar incrementalmente sobre o estado atual, preservar alterações alheias e validar o conjunto completo sem reverter arquivos.
- [CTA ausente deixa assimetria na barra] → permitir que o grid redistribua o espaço sem placeholder; publicar o CTA somente após configuração verdadeira.

## Migration Plan

1. Proteger com testes o contrato atual de destinos, landmarks, navegação mobile e transição antes de mover responsabilidades.
2. Tornar a fonte dos destinos global e introduzir a regra compartilhada de correspondência de rota/hash sem mudar conteúdo visível.
3. Criar a navegação desktop, o indicador e a alternância no breakpoint, mantendo o header ainda compatível durante a migração.
4. Introduzir o shell persistente no layout, mover skip link/header para ele e adaptar `SiteFrame` e todas as rotas na mesma etapa para não deixar contratos intermediários quebrados.
5. Restringir fases, `inert` e foco ao viewport da rota; depois refinar tokens, clearance e estados visuais.
6. Validar tipos, testes, build, teclado, movimento reduzido e screenshots nas rotas e larguras-alvo antes de considerar a mudança pronta.

O rollback restaura o header e o skip link em `SiteFrame`, recoloca `RouteTransition` ao redor de `children` e remove a navegação desktop. A extração neutra dos destinos pode permanecer se não alterar o conteúdo, mas não deve deixar duas fontes concorrentes.

## Open Questions

- Qual URL aprovada deverá mudar `siteContent` de WhatsApp para `configured` e ativar o CTA?
- Existe um asset oficial do WhatsApp para o CTA ou a primeira versão deve omitir o ícone?
