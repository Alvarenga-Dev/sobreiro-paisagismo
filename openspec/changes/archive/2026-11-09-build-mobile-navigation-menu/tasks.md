## 1. Conteúdo global e regressão inicial

- [x] 1.1 Registrar em testes a saída atual do `SiteHeader`, do `MenuTrigger` desabilitado e dos links globais da Home antes de alterar seus contratos.
- [x] 1.2 Criar ou estender `app/_content/siteContent.ts` com tipos readonly para os cinco destinos globais, conteúdo editorial do menu e estados configurado/indisponível de WhatsApp e telefone; se `build-about-page` já tiver criado o módulo, integrá-lo sem duplicação.
- [x] 1.3 Mapear a navegação para `/`, `/#sobre`, `/#projetos`, `/#beneficios` e `/#contato`, preservando os destinos atuais da Home e atualizando seus consumidores sem mudança observável.
- [x] 1.4 Preencher WhatsApp e telefone somente se houver destinos aprovados; caso contrário, manter cada ação explicitamente indisponível e comprovar que nenhum link fictício é produzido.

## 2. Extensões compatíveis do Design System

- [x] 2.1 Estender `BrandLockup` com uma apresentação empilhada e escala própria do painel, mantendo a composição horizontal como padrão e cobrindo ambas em teste.
- [x] 2.2 Adicionar a `LineIcon` somente `home`, `user`, `sprout`, `phone`, `chevronRight` e `close`, reutilizando `leaf`, `mail` e `message`, preservando `currentColor`, caixa estável e semântica decorativa.
- [x] 2.3 Estender `MenuTrigger` com encaminhamento tipado do ref do botão, sem alterar seu contrato controlado, nomes acessíveis, estado desabilitado ou teste existente.
- [x] 2.4 Auditar tokens de camada e backdrop e adicionar apenas aliases funcionais que não possam ser representados pelos papéis atuais, mantendo cores, espaçamento, alvos, raios, foco e movimento existentes como base.

## 3. Estrutura semântica do menu

- [x] 3.1 Implementar `MobileMenuItem` como um único link de linha inteira com ícone decorativo, rótulo, chevron, estado pressionado/focado e `aria-current="page"` quando ativo.
- [x] 3.2 Implementar `MobileMenu` com `dialog` nomeado “Menu principal”, painel lateral, botão “Fechar menu”, marca empilhada e `<nav aria-label="Navegação principal"><ul>…</ul></nav>` alimentado pelos dados tipados.
- [x] 3.3 Compor ações opcionais de WhatsApp e telefone com `ButtonLink` nas variantes `accent` e `outlineInverse`, sem renderizar âncora para estado indisponível e sem aproximar um símbolo oficial não aprovado.
- [x] 3.4 Adicionar o rodapé editorial com convite, dois statements e `BotanicalDecoration` oculto de tecnologia assistiva, preservando sua ordem textual após navegação e contatos.

## 4. Ciclo modal e integração com o cabeçalho

- [x] 4.1 Implementar em `MobileNavigation` os estados fechado, abrindo, aberto e fechando e coordenar `showModal()`, presença durante a saída e `close()` com conclusão de transição e fallback idempotente.
- [x] 4.2 Unificar fechamento por botão, evento `cancel`/`Escape`, clique no backdrop e ativação de link, garantindo que nenhum gesto atravesse o modal e que links continuem navegando sem atraso artificial.
- [x] 4.3 Focar o botão de fechar após a abertura, confirmar contenção nativa de foco e devolver foco ao gatilho após fechamento sem navegação quando ele continuar montado e visível.
- [x] 4.4 Bloquear o scroll no documento preservando o valor inline anterior e implementar uma única limpeza idempotente para fechamento, navegação, timeout, desmontagem e falha de abertura.
- [x] 4.5 Observar a media query de `40rem` e fechar com segurança qualquer menu aberto quando o viewport sair do escopo mobile, sem deixar dialog, foco ou scroll presos.
- [x] 4.6 Integrar `MobileNavigation` ao `SiteHeader`, substituir o gatilho permanentemente desabilitado no mobile e manter página, layout, `SiteHeader` e demais conteúdo estático fora da fronteira cliente.

## 5. Direção visual e responsividade

- [x] 5.1 Estilizar o backdrop de viewport completo e o painel direito na linguagem forest/ivory/olive, com borda esquerda sutil, canto superior esquerdo, close elevado e marca central, sem conflito com o clipping ou stacking do `SiteFrame`.
- [x] 5.2 Estilizar a lista com cinco linhas de área integral, divisores, estado ativo não dependente apenas de cor, feedback de foco/pressão e alvos de pelo menos 44 por 44 pixels.
- [x] 5.3 Dimensionar o painel por conteúdo e viewport, usar altura dinâmica/safe areas e rolagem interna, validando rótulos e ações sem overflow horizontal desde 320 pixels CSS e em orientação paisagem.
- [x] 5.4 Implementar transição coordenada de `translateX` e opacidade com `--motion-base`/`--ease-standard`, sem stagger de itens, e garantir presença/remoção praticamente imediata sob `prefers-reduced-motion: reduce`.
- [x] 5.5 Ocultar gatilho, painel e backdrop no breakpoint de `40rem` ou acima, mantendo-os fora da ordem de foco e sem introduzir navegação desktop.
- [x] 5.6 Refinar o rodapé editorial como o único gesto expressivo do painel, limitando ilustração, serif e acentos para não competir com os destinos principais.

## 6. Testes de comportamento e regressão

- [x] 6.1 Adicionar um stub JSDOM focado para `HTMLDialogElement.showModal` e `close` usado somente pelos testes do menu, sem incluir polyfill ou dependência de produção.
- [x] 6.2 Testar por papéis e nomes acessíveis a abertura, `aria-expanded`, nome do dialog, foco inicial, ordem e destinos dos cinco links e item atual.
- [x] 6.3 Testar fechamento por botão, `Escape`, backdrop e link, incluindo presença durante a saída, retorno de foco somente quando aplicável e navegação não bloqueada.
- [x] 6.4 Testar contenção de foco, restauração exata do overflow anterior, limpeza por desmontagem e fechamento automático ao cruzar o breakpoint.
- [x] 6.5 Testar WhatsApp e telefone nos estados configurado e indisponível, garantindo rótulos, protocolos e ausência de âncoras falsas.
- [x] 6.6 Executar as suítes de `MenuTrigger`, primitivas e Home e corrigir qualquer regressão em defaults, landmarks, skip link, conteúdo ou destinos existentes.

## 7. Documentação e validação final

- [x] 7.1 Atualizar `docs/DESIGN-SYSTEM.md` com propósito, propriedade, APIs, variantes, estados, tokens, responsividade, teclado, leitor de tela e exemplos de `MobileNavigation`, `MobileMenu`, `MobileMenuItem` e extensões compartilhadas.
- [x] 7.2 Conferir a implementação contra todas as regiões e lacunas de `docs/UI-MAP-MENU-MOBILE.md`, registrando contatos e ativos ainda não aprovados sem tratar dimensões do print como pixels CSS.
- [x] 7.3 Executar `npx tsc --noEmit`, `npm test` e `npm run lint` e corrigir todas as falhas causadas pela mudança.
- [x] 7.4 Executar `npm run build` e corrigir erros de App Router, serialização de props, fronteiras cliente/servidor ou APIs do dialog.
- [x] 7.5 Inspecionar visualmente fechado, abrindo, aberto e fechando em 320 pixels, mobile de referência e paisagem, além do estado oculto em `40rem` e desktop, corrigindo hierarquia, recorte, overflow e stacking.
- [x] 7.6 Auditar por teclado e tecnologia assistiva o foco inicial/contido/retornado, `Escape`, backdrop, ordem de leitura, nomes, `aria-current`, fundo inerte, contraste WCAG 2.2 AA, alvos de toque, scroll lock e movimento reduzido.
