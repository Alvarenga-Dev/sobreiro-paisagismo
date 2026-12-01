## 1. Fixar contratos e cobertura de regressão

- [x] 1.1 Atualizar as fixtures de `ProjectDetailPage.test.tsx` para representar categoria, acento opcional, narrativa, pontos focais, hero repetido e quantidades reduzidas sem depender do catálogo publicado real.
- [x] 1.2 Cobrir no hero breadcrumb semântico, categoria, único `h1`, resumo não repetido, acento explícito, fallback sem acento e alternativa textual calculada.
- [x] 1.3 Cobrir composição e omissão da narrativa para `introHeading + body`, fallback de `statement`, ausência completa e proibição de reutilizar `summary` abaixo do hero.
- [x] 1.4 Cobrir galeria nomeada, lista e ordem das mídias, textos alternativos, ausência de elementos focáveis ou acionáveis e omissão total quando a coleção visual estiver vazia.
- [x] 1.5 Preservar testes de ordem `hero → superfície → retorno → contato`, soluções opcionais, ação de contato, publicação, metadata, geração estática e 404 como regressão explícita.

## 2. Estender e validar o conteúdo editorial

- [x] 2.1 Acrescentar a `PortfolioImage` os pontos focais opcionais `position` e `positionMobile`, mantendo `center center` como fallback e sem alterar os arquivos de mídia atuais.
- [x] 2.2 Acrescentar a `PortfolioProjectDetails` os campos opcionais `titleAccent`, `introHeading` e `body`, preservando `statement`, `heroFile` e `solutions`.
- [x] 2.3 Implementar parsing readonly de `body` com parágrafos não vazios e validação de que conteúdo corporal possua `introHeading` ou `statement` para nomear sua seção.
- [x] 2.4 Validar `titleAccent` como substring literal do título do mesmo projeto e produzir erro determinístico para fragmento ausente ou vazio.
- [x] 2.5 Validar pontos focais pela gramática restrita de keywords ou pares percentuais, rejeitando CSS arbitrário e aplicando fallback desktop ao mobile quando necessário.
- [x] 2.6 Adicionar testes do catálogo para cada novo campo válido, cada erro de validação e registros antigos sem `details`, sem preencher copy, acentos ou crops ainda não aprovados.

## 3. Preparar mídias e planejar a galeria

- [x] 3.1 Criar helper puro local à rota que deduplica por `file`, preserva a primeira ocorrência e não modifica `project.images`.
- [x] 3.2 Implementar a regra que remove a repetição imediata hero → primeira imagem somente quando existe outra mídia única, preservando ocorrências posteriores intencionais.
- [x] 3.3 Derivar `heroAlt` informativo quando o arquivo não permanecer na galeria e vazio quando houver outra ocorrência informativa preservada.
- [x] 3.4 Adicionar testes do helper para coleção vazia resultante, mídia única, hero primeiro, hero posterior, arquivos duplicados, arquivos visualmente parecidos e imutabilidade.
- [x] 3.5 Criar helper puro de plano de linhas para destaque e grupos de um, dois ou três itens, com fechamento especial de quatro itens em dois pares e sem célula órfã vazia.
- [x] 3.6 Derivar orientação pela razão entre dimensões e aplicar fallbacks determinísticos quando uma fotografia não sustentar a proporção preferida do grupo.
- [x] 3.7 Testar planos de `0`, `1`, `2`, `3`, `4`, `5+` e coleções longas, verificando ordem, cobertura exata, alternância `7/5`–`5/7` e ausência de duplicação.

## 4. Evoluir o hero do detalhe

- [x] 4.1 Ampliar a API de `ProjectDetailHero` para receber categoria, resumo, acento validado, alternativa calculada e pontos focais desktop/mobile.
- [x] 4.2 Renderizar breadcrumb, eyebrow de categoria, título por fragmentos e resumo na ordem do documento, removendo o divisor botânico sem criar outro ornamento substituto.
- [x] 4.3 Manter o item atual do breadcrumb no DOM e aplicar ocultação somente visual abaixo de 480 pixels quando o título longo comprometer a composição.
- [x] 4.4 Aplicar um único `Image` prioritário com dimensões intrínsecas, `sizes="100vw"`, foco responsivo e superfície verde de fallback.
- [x] 4.5 Ajustar os overlays lateral e inferior para sustentar contraste de breadcrumb, categoria, título e resumo em carregamento, falha e diferentes recortes.
- [x] 4.6 Atualizar `ProjectDetailPageView` para preparar as mídias uma vez e fornecer ao hero os dados do mesmo registro publicado.

## 5. Integrar narrativa e galeria editorial

- [x] 5.1 Substituir a relação independente `ProjectOverview + ProjectGallery` por uma composição local de história/galeria, mantendo subcomponentes focados e Server Components.
- [x] 5.2 Renderizar narrativa somente com heading editorial real e conteúdo opcional, usando `introHeading ?? statement`, preservando parágrafos e omitindo o `summary` já usado no hero.
- [x] 5.3 Renderizar uma lista semântica única para a coleção visual, com heading de região visualmente oculto, chaves por arquivo e `Image` informativa não focável.
- [x] 5.4 Aplicar ao primeiro item o papel de mídia principal e às mídias restantes o plano de linhas calculado, sem alterar ordem DOM ou usar posicionamento absoluto.
- [x] 5.5 Definir `sizes` por papel e breakpoint para destaque, item integral, par e trio, mantendo lazy loading nativo em todas as mídias abaixo do hero.
- [x] 5.6 Omitir corretamente narrativa, galeria ou ambas sem headings vazios, wrappers com padding artificial ou interferência em `AppliedSolutions`.
- [x] 5.7 Verificar no navegador que qualquer uso de subgrid ou wrapper mantém a lista e seus itens na árvore de acessibilidade; aplicar fallback estrutural se a semântica for perdida.

## 6. Consolidar layout responsivo e documentação

- [x] 6.1 Remodelar os estilos `projectDetail*` para hero fluido, narrativa em quatro colunas e mídia principal em oito somente quando a largura comportar, com empilhamento como padrão.
- [x] 6.2 Implementar linhas integrais, pares alternados e trios responsivos com proporções compatíveis à orientação, gutter fluido e `--radius-card`, sem sombra ou affordance de clique.
- [x] 6.3 Limitar texto a `--width-content`/`--width-reading` e a mídia a uma variável local de até `90rem`, promovendo-a a token global somente se outro consumidor real for confirmado.
- [x] 6.4 Refinar hero e trilho em 320–767, 768–1199, 1200–1599 e `1600+` pixels, evitando `100vw` no corpo, overflow de scrollbar e crescimento indefinido de tipografia ou altura.
- [x] 6.5 Auditar safe areas, Navbar clearance, títulos longos, 200% de texto, falha de imagem, foco visível, contraste AA e `prefers-reduced-motion` sem alturas rígidas.
- [x] 6.6 Atualizar `docs/DESIGN-SYSTEM.md` com a anatomia local do detalhe, fonte dos dados, regras de acento/narrativa, deduplicação, variantes por quantidade, largura, semântica e movimento.

## 7. Validar implementação e consumidores preservados

- [x] 7.1 Executar `npx tsc --noEmit` e corrigir todos os erros introduzidos pela mudança.
- [x] 7.2 Executar a suíte Jest completa e corrigir falhas novas em catálogo, detalhe e componentes compartilhados.
- [x] 7.3 Executar `npm run lint`, distinguir ressalvas preexistentes e corrigir todas as violações causadas pela implementação.
- [x] 7.4 Executar `npm run build` e confirmar geração de `/projetos`, detalhes publicados, metadata e 404 sem erro.
- [x] 7.5 Inspecionar um detalhe publicado em 360, 390, 768, 1024, 1440, 1920 e 2560 pixels CSS, além de 200% de texto, validando crops, contraste, grupos, ordem e ausência de overflow.
- [x] 7.6 Validar por teclado e árvore de acessibilidade breadcrumb, único `h1`, heading da narrativa quando existente, lista da galeria, alternativas, imagens não focáveis, soluções, retorno e contato.
- [x] 7.7 Revisar `/`, `/projetos`, um detalhe sem novos campos e o estado 404 para confirmar que Navbar, publicação, cards, contato, footer e transição de rota não regrediram.
- [x] 7.8 Executar `openspec validate align-project-detail-with-ui-map --strict` e manter proposal, spec, design e checklist coerentes com a implementação final.
