## 1. Preparar contratos e cobertura de regressão

- [x] 1.1 Mapear todas as rotas e testes que instanciam `SiteFrame`, `SiteHeader`, skip link ou `RouteTransition`, registrando os pontos de migração sem alterar mudanças locais alheias.
- [x] 1.2 Adicionar testes para a fonte única dos cinco destinos e para a resolução do item ativo em Home, hashes reconhecidos, `/sobre`, `/projetos`, detalhe de projeto e query string.
- [x] 1.3 Ampliar a cobertura da transição atual para links nativos especiais, navegação rápida, movimento reduzido, limpeza de timers e indisponibilidade de conteúdo oculto antes de refatorar o shell.

## 2. Compartilhar conteúdo e estado de navegação

- [x] 2.1 Renomear os tipos e a coleção de destinos mobile para um contrato global tipado, preservando IDs, rótulos, ordem e URLs consumidos pelo painel existente.
- [x] 2.2 Implementar a resolução compartilhada de pathname e hash e sincronizar mudanças de `hashchange` sem usar efeito para estado derivável do pathname.
- [x] 2.3 Adaptar `MobileNavigation` à fonte global e ao novo breakpoint, mantendo abertura, fechamento, foco, scroll lock e limpeza ao cruzar para desktop.

## 3. Construir a Navbar desktop

- [x] 3.1 Criar `DesktopNavigation` como a menor ilha cliente, com lista e links nativos, nome acessível, `aria-current="page"` único e um indicador ativo mensurável.
- [x] 3.2 Implementar a medição e o movimento do indicador por transform/largura, recalculando após resize, evitando animação na primeira posição e respeitando `prefers-reduced-motion`.
- [x] 3.3 Evoluir `SiteHeader` para compor marca navegável, navegação desktop, CTA opcional validado e `MobileNavigation` a partir da mesma configuração global.
- [x] 3.4 Cobrir `DesktopNavigation` e `SiteHeader` com testes de ordem, destino ativo, descendentes de Projetos, hashes, marca, CTA configurado/indisponível e semântica das apresentações responsivas.

## 4. Migrar para o shell persistente

- [x] 4.1 Refatorar o coordenador de navegação para manter header e skip link em uma camada persistente e aplicar fases visuais somente ao viewport mutável da rota.
- [x] 4.2 Mover a instância única de `SiteHeader` e o skip link para `app/layout.tsx`, preservando o layout raiz como Server Component e o HTML inicial das páginas.
- [x] 4.3 Remover `header` e o skip link de `SiteFrame` e atualizar Home, Sobre, Projetos, detalhes e estados de erro/not-found aplicáveis para fornecer somente `main` e `footer`.
- [x] 4.4 Garantir que navegações por outro pathname executem saída, `router.push` e entrada, enquanto origem externa, download, outro target, modificadores, hash, query e destino atual preservam o comportamento nativo.

## 5. Finalizar acessibilidade e comportamento da transição

- [x] 5.1 Aplicar `inert`/ocultação semântica somente ao conteúdo efetivamente oculto e restaurar interatividade antes de focalizar o `main` atual ao concluir a navegação controlada.
- [x] 5.2 Conciliar intenções rápidas pelo último destino válido e limpar timers, estado inerte e foco em cancelamento, troca confirmada e unmount.
- [x] 5.3 Cobrir o shell com testes de instância única persistente, Navbar fora da região animada, foco pós-navegação, skip link, ausência de landmarks duplicados e atualização imediata com movimento reduzido.

## 6. Aplicar o contrato visual e responsivo

- [x] 6.1 Definir tokens funcionais para inset, altura, clearance, superfície, camada e movimento da Navbar, reutilizando cores, tipografia, espaçamento e foco existentes.
- [x] 6.2 Implementar a composição desktop horizontal, estados hover/foco/pressionado, indicador oliva e redistribuição sem placeholder quando o CTA estiver indisponível.
- [x] 6.3 Unificar em `64rem` o breakpoint candidato de desktop e mobile, ajustando-o somente se a validação de conteúdo/zoom demonstrar colisão e mantendo o literal CSS e a constante cliente equivalentes.
- [x] 6.4 Aplicar o clearance compartilhado às primeiras regiões das rotas para impedir obstrução sem copiar offsets, mantendo a Navbar flutuante sobre o topo visual.
- [x] 6.5 Atualizar `docs/DESIGN-SYSTEM.md` com propriedade global, conteúdo, variantes responsivas, estados, movimento, teclado, leitor de tela e regra de CTA da Navbar.

## 7. Validar a mudança

- [x] 7.1 Executar `npx tsc --noEmit` e a suíte Jest completa, corrigindo toda regressão causada pela implementação.
- [x] 7.2 Executar `npm run lint`, registrando separadamente a ressalva preexistente do script com Next.js 16, e executar `npm run build` com sucesso.
- [x] 7.3 Inspecionar `/`, `/sobre`, `/projetos` e um detalhe de projeto em 320, 640, 1024 e 1440 pixels CSS, incluindo zoom de texto, hero claro/escuro, hashes, query string e ausência de overflow/colisão.
- [x] 7.4 Validar por teclado e leitor de tela a ordem skip link → marca → navegação, foco visível, destino atual, troca desktop/mobile, foco pós-rota, conteúdo inerte e movimento reduzido.
- [x] 7.5 Navegar repetidamente por clique, histórico, hashes e destinos rápidos para confirmar que a Navbar não pisca/remonta e que nenhuma página fica oculta, inerte ou com timers pendentes.

## 8. Manter a Navbar no topo durante o scroll

- [x] 8.1 Atualizar proposta, especificação, design e documentação para registrar a decisão posterior de fixar a Navbar no topo da viewport.
- [x] 8.2 Aplicar posicionamento fixo à Navbar em desktop e mobile, preservando inset, clearance, contraste e a precedência do diálogo.
- [ ] 8.3 Reexecutar as validações automatizadas e confirmar visualmente, em desktop e mobile, que a Navbar mantém sua posição durante o scroll sem overflow ou obstrução do conteúdo inicial.
