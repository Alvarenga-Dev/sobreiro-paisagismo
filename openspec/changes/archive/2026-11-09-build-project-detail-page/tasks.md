## 1. Preparação e decisões editoriais

- [x] 1.1 Revisar `proposal.md`, `design.md`, as duas specs, `docs/UI-MAP-DETALHE-PROJETO.md` e a implementação atual de catálogo/projetos antes de editar código.
- [x] 1.2 Aplicar as skills `frontend-design` e `design-system` à direção visual e às extensões compartilhadas; preservar as primitives, tokens e convenções documentadas no repositório.
- [x] 1.3 Registrar quais slugs receberam aprovação editorial explícita para o primeiro lançamento e manter como `draft` todos os registros sem essa decisão, sem inferir aprovação pelo campo `status`.
- [x] 1.4 Levantar frase, hero e soluções reais disponíveis por projeto aprovado; omitir cada campo opcional que não possua conteúdo confirmado em vez de usar o texto demonstrativo do print.

## 2. Catálogo e contrato de publicação

- [x] 2.1 Adicionar aos tipos do catálogo `ProjectDetailPublication`, `PortfolioProjectDetails` e `ProjectSolution`, mantendo `summary`, `cover` e `images` como fontes existentes do detalhe.
- [x] 2.2 Estender o parser para exigir `detailPublication` como `draft` ou `published` e validar, quando presentes, frase não vazia, referência de hero pertencente à galeria e soluções com IDs únicos, campos preenchidos e ícones suportados.
- [x] 2.3 Resolver a mídia do hero para `heroFile` válido ou `cover` sem reler nem duplicar o ativo e fornecer `sizes` apropriado ao uso full-bleed.
- [x] 2.4 Criar helpers puros para coleção publicada, lookup exato por slug, parâmetros estáticos e transformação do card com href `/projetos/{id}` somente quando publicado.
- [x] 2.5 Migrar todos os registros de `images/portfolio/catalog.json` com estado explícito, marcar como `published` somente os aprovados em 1.3 e incluir apenas conteúdo opcional confirmado em 1.4.
- [x] 2.6 Atualizar os testes do catálogo com fixtures de `draft`/`published`, ausência e valor inválido, hero válido/fallback/referência externa, frase vazia, IDs de solução repetidos, ícone desconhecido, lookup e href seletivo.

## 3. Extensões pequenas do Design System

- [x] 3.1 Adicionar o ícone `grid` a `LineIcon` com o contrato atual de `currentColor`, viewBox, traço, decoração e rótulo acessível; não adicionar ícones sem consumidor aprovado.
- [x] 3.2 Estender `ContactBanner.supportingAction` com apresentação opcional em botão de contorno e ícone, preservando o link textual atual como default dos consumidores existentes.
- [x] 3.3 Criar o mapeamento de ações do detalhe: WhatsApp preenchido e e-mail em contorno quando ambos existem; somente e-mail quando WhatsApp estiver indisponível, sem dois rótulos para o mesmo destino.
- [x] 3.4 Atualizar testes de `LineIcon` e `ContactBanner` para defaults, nova apresentação, ícone decorativo, um/dois contatos e ausência de destino fabricado.
- [x] 3.5 Atualizar `docs/DESIGN-SYSTEM.md` com as APIs, defaults, estados, acessibilidade e tokens compartilhados realmente alterados.

## 4. Rota dinâmica e estados de navegação

- [x] 4.1 Criar `app/projetos/[slug]/page.tsx` como Server Component e compor o shell full-bleed, header flutuante sem CTA duplicado e rodapé interno com Projetos como seção atual.
- [x] 4.2 Implementar `generateStaticParams` com todos e somente os projetos publicados e resolver novamente o slug na página antes de renderizar.
- [x] 4.3 Implementar `generateMetadata` com título e `summary` do registro publicado, sem Open Graph ou fatos estruturados não aprovados.
- [x] 4.4 Chamar `notFound()` para slug desconhecido ou em `draft` e criar `not-found.tsx` com heading, mensagem neutra e link acessível para `/projetos`, sem revelar a existência de rascunhos.
- [x] 4.5 Integrar os hrefs publicados em `/projetos`, preservando um único link por card e “Detalhes em breve” nos cards em `draft`.

## 5. Componentes editoriais do detalhe

- [x] 5.1 Implementar `ProjectDetailHero` com mídia decorativa, fallback visual escuro, overlay responsivo, header clearance, título único, divisor botânico e breadcrumb semântico Início / Projetos / item atual.
- [x] 5.2 Implementar `ProjectOverview` com heading, `summary` e frase opcional; remover estruturalmente a segunda área e reequilibrar a largura quando a frase estiver ausente.
- [x] 5.3 Implementar `ProjectGallery` como lista estática de todas as imagens na ordem do catálogo, com heading acessível, dimensões intrínsecas, `sizes`, alt e classes posicionais para quatro primeiras e excedentes.
- [x] 5.4 Implementar `AppliedSolutions` como seção/lista opcional de cards informativos com `h3`, descrição e ícones decorativos; retornar `null` quando não houver itens.
- [x] 5.5 Implementar `ProjectsReturnLink` como um único link full-width para `/projetos`, com `grid` e `arrowRight` decorativos e sem promover uma variante compartilhada sem segundo consumidor.
- [x] 5.6 Compor hero, visão geral, galeria, soluções opcionais, retorno e `ContactBanner` na ordem do documento, sem Client Component, controles de galeria ou importação das composições da listagem/Home.

## 6. Estilos, responsividade e acessibilidade

- [x] 6.1 Adicionar estilos `projectDetail*` escopados em `app/globals.css` para a sequência hero escuro, superfície marfim, faixa de retorno e contato/rodapé escuros, reutilizando tokens antes de criar novos.
- [x] 6.2 Implementar o mosaico desktop `panorama + alta + duas baixas` e grade de excedentes sem reordenação DOM; empilhar todas as imagens quando o conteúdo deixar de caber.
- [x] 6.3 Implementar grades responsivas da apresentação, soluções e banner por falha de conteúdo, com largura de leitura, espaços e recortes adequados entre 320 e 1440 px.
- [x] 6.4 Garantir contraste independente da fotografia, foco visível, alvos de 44 × 44 px, ausência de corte com conteúdo longo/zoom de 200%, ornamentos inertes e respeito a `prefers-reduced-motion`.
- [x] 6.5 Confirmar que as imagens da galeria não possuem `tabIndex`, papel de controle, cursor de ação, clique, lightbox, zoom, autoplay ou navegação gestual.

## 7. Testes de comportamento e regressão

- [x] 7.1 Consultar a seção 12 de `docs/CODING-PATTERNS.md` e aplicar a skill `javascript-typescript-jest` antes de escrever ou alterar testes.
- [x] 7.2 Testar params estáticos e lookup para catálogo misto e vazio, garantindo somente slugs publicados, ordem estável e ausência de duplicatas.
- [x] 7.3 Testar rota e metadados para projeto publicado, slug desconhecido e slug em `draft`, incluindo o retorno acessível do estado 404.
- [x] 7.4 Testar a composição com único `h1`, breadcrumb, `summary` como fonte, frase presente/ausente, todas as imagens em ordem e com alt, hero decorativo e soluções presentes/ausentes.
- [x] 7.5 Testar retorno ao catálogo, contatos configurados/indisponíveis, página atual no rodapé e cards publicados/em rascunho com exatamente um ou nenhum link.
- [x] 7.6 Executar a suíte de Home, Sobre, Projetos, menu, primitives e catálogo para detectar regressões das extensões compartilhadas.

## 8. Verificação integrada

- [x] 8.1 Aplicar a skill `web-design-guidelines` na revisão final de semântica, teclado, contraste, nomes acessíveis, headings, ordem de foco e redução de movimento.
- [x] 8.2 Inspecionar no navegador pelo menos um projeto com quatro imagens, um com imagens excedentes e um sem conteúdo opcional em 320, 640, 863 e 1440 px e zoom de 200%.
- [x] 8.3 Verificar carregamento lento e falha de mídia do hero, recortes variados, conteúdo longo, navegação direta/reload, link do card, retorno ao catálogo e 404 de slug desconhecido/em rascunho.
- [x] 8.4 Executar `npx tsc --noEmit`, `npm test -- --runInBand`, `npm run lint` e `npm run build`; resolver regressões e confirmar no build somente os paths aprovados.
- [x] 8.5 Conferir cada cenário das duas specs, executar `openspec validate build-project-detail-page --strict` e registrar aprovações editoriais e limitações manuais restantes sem editar o UI Map original.
