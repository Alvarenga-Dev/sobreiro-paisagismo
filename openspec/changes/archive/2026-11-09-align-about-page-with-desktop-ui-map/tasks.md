## 1. Preparação e dependência do shell

- [x] 1.1 Confirmar que `build-persistent-desktop-navbar` foi aplicado e validado, que `app/layout.tsx` possui a única Navbar global e que páginas não fornecem mais `header`/skip link ao `SiteFrame`.
- [x] 1.2 Revisar `docs/UI-MAP-SOBRE-DESKTOP.md`, o spec desta mudança e os estilos/componentes atuais de `/sobre`, registrando os ativos e conteúdos que continuam provisórios antes de editar código.
- [x] 1.3 Atualizar os testes de composição de `AboutPage` para o contrato sucessor: ordem `about-hero → essence → team-profile → contact-methods`, um `h1`, ausência de breadcrumb, âncora de história e ausência de header duplicado dentro da rota.

## 2. Modelo de conteúdo editorial

- [x] 2.1 Evoluir os tipos readonly do hero com eyebrow, link interno tipado e statement textual, sem colocar strings novas diretamente no JSX.
- [x] 2.2 Evoluir `AboutEssenceContent` com callout e indicadores estáveis por `id`, usando uma união discriminada que impeça a publicação factual de itens pendentes.
- [x] 2.3 Renomear atomicamente `AboutFounderContent`, `PortraitContent` e a chave `founder` para contratos institucionais de equipe e mídia, removendo termos pessoais sem manter aliases especulativos.
- [x] 2.4 Adicionar callout e estados configurado/indisponível à mídia da equipe, preservando fallback verdadeiro e textos de credenciais pendentes ou aprovados.
- [x] 2.5 Adicionar a introdução editorial ao contrato de contato e manter a união discriminada que só permite `href` e rótulo acessível para métodos configurados.
- [x] 2.6 Configurar apenas conteúdo já seguro no `aboutContent`: manter `+100`, `100%`, ativos e fatos sem aprovação em estado pendente/indisponível, sem fabricar mídia, pessoa, registro ou URL.

## 3. Hero e navegação para a história

- [x] 3.1 Remover o breadcrumb do `AboutHero` e renderizar eyebrow, único `h1`, introdução e statement como texto HTML legível sobre a mídia.
- [x] 3.2 Implementar `Conheça nossa história` como um único link nativo para `#essencia`, com seta decorativa e sem handler, Client Component ou animação própria.
- [x] 3.3 Adicionar o `id` estável à Essência e o clearance de rolagem necessário para a Navbar global, preservando o comportamento global de movimento reduzido.
- [x] 3.4 Cobrir o hero com testes de eyebrow, conteúdo textual, ausência do landmark de breadcrumb, destino da âncora e estrutura preservada quando a mídia não fornece significado essencial.

## 4. Essência, indicadores e valores

- [x] 4.1 Reestruturar `EssenceSection` em uma composição semântica de mídia/callout, narrativa, lista de indicadores publicáveis e lista dos quatro valores, preservando essa ordem no DOM.
- [x] 4.2 Implementar o callout `Natureza que faz sentido` como texto estático associado visualmente à mídia, sem foco ou affordance de ação.
- [x] 4.3 Renderizar somente indicadores aprovados e garantir que estado pendente não exponha `+100`, `100%`, contador animado ou número substituto inventado.
- [x] 4.4 Manter os quatro valores como lista de cards informativos equivalentes, sem `tabIndex`, cursor ou estados de interação promocionais.
- [x] 4.5 Adicionar testes de quantidade e semântica dos valores, indicador aprovado versus pendente, texto do callout e alternativa contextual da mídia de processo.

## 5. Perfil institucional da equipe

- [x] 5.1 Renomear `FounderSection.tsx` para `TeamProfileSection.tsx` e migrar imports, classes, IDs, `data-region` e rótulos acessíveis para a linguagem institucional.
- [x] 5.2 Compor a região escura com introdução, `Equipe Sobreiro Paisagismo`, `Estúdio de paisagismo`, mídia botânica ou fallback verdadeiro, callout textual e lista de quatro credenciais.
- [x] 5.3 Garantir que mídia não pessoal não seja anunciada como retrato e que pessoa, registro, biografia ou credencial não aprovada permaneçam omitidos, neutros ou explicitamente pendentes.
- [x] 5.4 Adicionar testes da nomenclatura institucional, ausência dos termos pessoais anteriores, mídia configurada versus fallback e credenciais como lista textual com ícones decorativos.

## 6. Contato, rodapé e integração da rota

- [x] 6.1 Reorganizar `ContactMethodsSection` em título à esquerda e, à direita, introdução seguida da lista de WhatsApp, e-mail e agenda, sem alterar a ordem DOM.
- [x] 6.2 Preservar um único link nativo no card configurado e superfície não focável com mensagem textual nos estados indisponíveis, ampliando testes para os três métodos do conteúdo real.
- [x] 6.3 Posicionar o ornamento de contato a partir da borda direita, mantê-lo atrás do conteúdo e ocultá-lo semanticamente e do ponteiro.
- [x] 6.4 Remover da composição de `AboutPage` qualquer header local remanescente e reutilizar o rodapé/dados globais do shell sem copiar navegação ou contato para `aboutContent.ts`.
- [x] 6.5 Verificar por testes de regressão que `/sobre` apresenta exatamente um banner global, um main e um footer e que as demais rotas preservam o shell esperado.

## 7. Layout desktop e fallback responsivo

- [x] 7.1 Reutilizar tokens existentes e adicionar somente aliases funcionais indispensáveis a indicadores e callouts, documentando qualquer novo token em vez de repetir valores arbitrários.
- [x] 7.2 Ajustar o hero full-bleed, overlay e coluna editorial para manter contraste e foco de recorte, sem altura fixa de seção nem dependência semântica da fotografia.
- [x] 7.3 Implementar a Essência em três zonas e quatro valores em uma linha quando houver largura útil, fazendo indicadores descerem antes de comprimir texto.
- [x] 7.4 Implementar o perfil em três colunas e o contato em grade assimétrica quando houver largura útil, mantendo superfícies full-bleed e conteúdo limitado por `--width-content`.
- [x] 7.5 Fazer callouts voltarem ao fluxo e grades empilharem antes de qualquer corte, colisão ou overflow; preservar 44 × 44 px para alvos e conteúdo completo em 320 e 640 px.
- [x] 7.6 Manter hero, callouts, indicadores, valores e seções sem parallax, reveal, bounce ou contadores animados e verificar a regra global de `prefers-reduced-motion`.

## 8. Documentação e validação

- [x] 8.1 Atualizar `docs/DESIGN-SYSTEM.md` com a composição sucessora de `/sobre`, APIs locais, estados editoriais, propriedade global da Navbar, responsividade, semântica, teclado e movimento.
- [x] 8.2 Executar `npx tsc --noEmit` e a suíte Jest completa, corrigindo erros e regressões causados pela mudança.
- [x] 8.3 Executar `npm run lint` conforme a configuração vigente e distinguir qualquer ressalva preexistente de falhas introduzidas pela implementação.
- [x] 8.4 Executar `npm run build` e confirmar que `/sobre` permanece estaticamente renderizável, sem erro de imagem, tipo ou fronteira cliente/servidor.
- [x] 8.5 Inspecionar visualmente `/sobre` em 320, 640, largura limite da composição desktop, referência disponível e 1440 CSS pixels; corrigir hierarquia, gutters, recortes, sobreposições e overflow horizontal.
- [x] 8.6 Auditar teclado, ordem de foco, âncora, um único `h1`, relações `aria-labelledby`, listas, textos alternativos, contraste WCAG 2.2 AA e movimento reduzido em todas as superfícies.
- [x] 8.7 Comparar o resultado final com cada região e lacuna resolvida de `docs/UI-MAP-SOBRE-DESKTOP.md`, mantendo documentados os ativos, números e destinos que ainda aguardam aprovação editorial.
