## Context

Ver `proposal.md` para motivação e `specs/project-detail-ui-map-alignment/spec.md` para o contrato observável. A rota dinâmica já é um Server Component estático, resolve somente projetos publicados, produz metadata e `notFound()`, e compõe `ProjectDetailHero`, `ProjectOverview`, `ProjectGallery`, `AppliedSolutions`, retorno, contato e footer.

Hoje o hero recebe apenas título e mídia, aplica um único ponto focal e usa o divisor botânico; `summary` e `statement` vivem em um overview separado. A galeria sempre recebe o array integral e atribui papéis fixos às quatro primeiras posições. O parser exige ao menos uma imagem, resolve dimensões intrínsecas e usa a capa como fallback do hero, mas ainda não aceita narrativa longa, acento de título ou foco mobile. O catálogo publicado atual possui de quatro a quinze imagens por projeto e nenhum registro possui `details`; o desenho não pode depender dessa fotografia momentânea dos dados nem inventar conteúdo para preencher a nova anatomia.

## Goals / Non-Goals

**Goals:**

- Manter toda a nova preparação de conteúdo determinística, pura e executável no servidor.
- Separar validação editorial, preparação de mídia e apresentação para que cada regra possa ser testada sem simular layout.
- Produzir uma única ordem de documento coerente com mobile e usar CSS para a ampliação editorial em desktop.
- Fazer hero e galeria compartilharem um contrato explícito de alternativa textual, sem descrição duplicada nem fotografia sem nome acessível.
- Permitir adoção gradual dos campos editoriais sem exigir alteração imediata dos oito projetos.

**Non-Goals:**

- Tornar a galeria interativa ou introduzir estado de cliente.
- Generalizar uma primitive de galeria, hero ou largura antes de existir outro consumidor real.
- Alterar regras de publicação, navegação, metadata, 404, soluções, retorno, contato ou footer.
- Aprovar copy, direitos, ponto focal ou acento para projetos que ainda não possuem decisão editorial registrada.

## Decisions

### 1. O catálogo recebe apenas decisões editoriais; a composição permanece derivada

`PortfolioImage` passará a aceitar `position?: string` da fonte e ganhará `positionMobile?: string`. `PortfolioProjectDetails` ganhará `titleAccent?: string`, `introHeading?: string` e `body?: readonly string[]`, preservando `statement`, `heroFile` e `solutions`. Todos permanecem opcionais. O parser validará strings não vazias, cada parágrafo de `body`, exigirá `introHeading` ou `statement` quando houver corpo, limitará os pontos focais a uma gramática segura de keywords ou pares percentuais e confirmará a presença literal de `titleAccent` no título do mesmo projeto.

`statement` será mantido por compatibilidade e servirá como fallback de `introHeading` quando o novo heading estiver ausente. `body` aprofunda a história e nunca substitui `summary`. Nenhum campo de posição visual como `featured`, `tall` ou `column` entra no JSON; papel e agrupamento são derivados de ordem, quantidade e dimensões intrínsecas.

Alternativas descartadas: cadastrar classes de layout por imagem, pois mistura decisão responsiva com conteúdo; reaproveitar `summary` como corpo, pois cria repetição; e preencher os novos campos em massa com texto inferido, pois publicaria fatos editoriais não aprovados.

### 2. Uma transformação local prepara hero e galeria sem mutar o projeto

Um helper puro e local à rota, por exemplo `prepareProjectDetailMedia`, receberá hero e `images` resolvidos e retornará uma estrutura readonly com mídia do hero, `heroAlt` e `galleryMedia`. Ele preservará a primeira ocorrência de cada `file`, removerá a primeira mídia quando ela for também o hero e houver outra mídia única, e manterá a ordem relativa do restante.

Depois da filtragem, `heroAlt` será vazio somente se o mesmo arquivo ainda possuir uma ocorrência informativa na galeria; caso contrário, usará o `alt` editorial do hero. A transformação não reescreve `project.images`, não compara pixels e não elimina arquivos diferentes.

Alternativas descartadas: deduplicar no parser global, porque a regra pertence apenas à apresentação do detalhe; remover toda ocorrência do hero, porque pode haver repetição posterior intencional; e esconder a duplicação apenas por CSS, porque deixaria conteúdo redundante na árvore e no download.

### 3. O hero recebe conteúdo já validado e não adivinha marcação

`ProjectDetailPageView` fornecerá ao hero título, categoria, resumo, mídia, alternativa calculada, acento e pontos focais. O componente converterá `titleAccent` em fragmentos preservando a sequência integral do título; sem correspondência validada, usará um único fragmento comum. A categoria será eyebrow textual, não heading. O breadcrumb continuará como `nav > ol`, e o item atual permanecerá no DOM no breakpoint mais estreito mesmo quando uma classe o esconder visualmente.

A imagem continuará prioritária, full-bleed e com dimensões conhecidas. Uma custom property ou `<picture>`-independent style selecionará `positionMobile` no breakpoint estreito e `position` no restante, sem duplicar a mídia. Dois gradientes independentes — lateral e inferior — protegem a zona de leitura sobre a superfície verde de fallback. O hero usará altura mínima fluida, não altura fixa, e crescerá quando o texto exigir.

Alternativas descartadas: calcular o último fragmento do título, duplicar `<Image>` por breakpoint e inserir `<br>` editorial no título. Essas opções tornam conteúdo variável frágil, duplicam download/semântica ou fazem a quebra depender de um viewport específico.

### 4. Narrativa e fotos formam uma única composição local de história

A relação independente `ProjectOverview + ProjectGallery` será substituída por uma composição local, por exemplo `ProjectStoryGallery`, que possui a seção clara e delega unidades pequenas de narrativa e mídia. A narrativa é renderizada quando existir `introHeading ?? statement` ou ao menos um parágrafo; `summary` não entra nesse componente. Se só houver corpo, um heading editorial local e verdadeiro será exigido no conteúdo antes da publicação, em vez de fabricar título genérico.

Quando houver mídia, a galeria manterá nome acessível visualmente oculto e lista semântica. Em desktop amplo, um grid de doze colunas alinha a narrativa em quatro colunas e a primeira foto em oito; as linhas seguintes atravessam o trilho útil. A implementação deverá preservar a semântica da lista ao escolher entre subgrid e wrappers internos e será verificada no navegador, não apenas por snapshot do DOM. Sem narrativa, a primeira foto ocupa o início natural do trilho; sem fotos, nenhuma região de galeria aparece.

Alternativas descartadas: manter um overview com `summary`, porque repetiria o hero; inserir narrativa como `li`, porque ela não é mídia; e usar posicionamento absoluto, porque texto ampliado e quantidades variáveis quebrariam o fluxo.

### 5. Um plano de linhas determinístico resolve qualquer quantidade

Um helper de apresentação agrupará as mídias posteriores ao destaque sem reordená-las. Para um restante de um item, ele cria linha integral; dois formam um par; três formam um trio; quatro formam dois pares; acima disso, consome trios enquanto o restante não for quatro e termina com par, trio ou dois pares. Pares alternam colunas `7/5` e `5/7`; trios usam colunas iguais apenas quando a largura sustenta uma fotografia útil.

Cada mídia também recebe uma classe de orientação derivada de `width / height`, usada para escolher uma proporção compatível de frame. A primeira foto mira `16:9` ou `3:2`; linhas em par preferem paisagem próxima de `4:3`; trios aceitam entre `1:1` e `4:5`. Quando orientação e papel conflitarem, a orientação intrínseca vence e a linha degrada para par ou item integral. Esse resultado deriva apenas de dados já validados, sem JavaScript no navegador.

Alternativas descartadas: `nth-child` fixo para todas as quantidades, masonry por script, alturas iguais arbitrárias e preenchimento com a mesma foto. O plano explícito torna `0`, `1`, `2`, `3`, `4` e `5+` testáveis e evita célula final vazia.

### 6. Largura de leitura e largura de mídia permanecem independentes

O conteúdo textual continuará limitado por `--width-content` e `--width-reading`. O trilho de mídia poderá chegar a `90rem` no ultrawide por variável local da rota; ele só se tornará token global como `--width-media` se a implementação encontrar outro consumidor fotográfico real. O corpo nunca usará `100vw` para escapar do container: os gutters usam `max(var(--gutter-section), env(safe-area-inset-*)))` e a centralização evita overflow por scrollbar.

Breakpoints serão ativados pelo espaço mínimo necessário à relação `4/12 + 8/12`, aos pares e aos trios. Mobile usa uma coluna e a ordem DOM; tablet pode permanecer empilhado. O hero limita altura e tipografia após desktop comum, de modo que 1920 e 2560 pixels revelem mais fotografia sem transformar texto em elemento cenográfico desproporcional.

Alternativa descartada: compartilhar automaticamente `--width-content` com toda a galeria, pois comprime a experiência ultrawide; e usar container full-bleed no corpo, pois perde alinhamento, safe area e controle de leitura.

### 7. Responsabilidades preservadas ficam fora da refatoração

`AppliedSolutions`, `ProjectsReturnLink`, `ContactBanner`, `SiteFooter`, helpers de publicação, `generateStaticParams`, metadata e `notFound()` permanecem com suas APIs e ordem atuais. A única mudança de composição em `page.tsx` é fornecer o conteúdo adicional ao hero, preparar as mídias e substituir overview/galeria pelo novo bloco local. Nenhum componente recebe `"use client"`.

Alternativa descartada: aproveitar a mudança para aplicar o CTA da Referência C ou remodelar soluções. Isso ampliaria risco e impediria validar isoladamente o objetivo do UI Map.

### 8. Testes automatizados validam contratos; navegador valida geometria

Testes puros do catálogo cobrirão novos campos válidos e inválidos. O helper de mídia cobrirá duplicatas, hero primeiro, hero posterior, mídia única, imutabilidade e `heroAlt`. O plano de galeria cobrirá `0`, `1`, `2`, `3`, `4`, `5+`, orientação, grupos e ordem. Testes de componentes cobrirão hierarquia do hero, acento, fallback, narrativa opcional, lista/alt, ausência de foco e a ordem preservada das regiões posteriores.

Inspeção no navegador cobrirá 360, 390, 768, 1024, 1440, 1920 e 2560 pixels CSS, 200% de texto, título longo, falha de hero, ausência de narrativa e movimento reduzido. Serão verificados contraste, crop, clearance da Navbar, linhas órfãs, overflow, ordem de leitura e semântica da lista. Snapshots amplos não substituem essa inspeção porque não comprovam geometria, recorte ou acessibilidade computada.

## Risks / Trade-offs

- [Nenhum projeto atual possui narrativa ou acento aprovados] → implementar omissão e fallback como estados de primeira classe; preencher o catálogo somente quando conteúdo real for fornecido.
- [Remover o hero da primeira posição muda o contrato histórico de “todas as imagens”] → limitar a regra à coleção visual do detalhe, preservar o array fonte e testar que toda outra mídia única continua em ordem.
- [Subgrid ou outra técnica de alinhamento pode prejudicar semântica em um navegador] → manter lista real, inspecionar a árvore de acessibilidade nas plataformas-alvo e usar wrapper degradável se o agrupamento não for exposto corretamente.
- [Crops automáticos podem cortar o assunto de imagens muito panorâmicas ou verticais] → derivar orientação das dimensões, permitir foco mobile editorial e favorecer proporção intrínseca sobre simetria da grade.
- [Uma galeria de quinze fotos continua longa] → manter lazy loading nativo abaixo do hero, `sizes` por papel e todas as mídias visíveis; paginação ou lightbox exige proposta separada.
- [Novos campos opcionais podem aceitar conteúdo inconsistente] → validar texto não vazio, acento contido no título, parágrafos individualmente e ponto focal na fronteira do catálogo.
- [CSS da rota pode atingir Home ou catálogo] → usar seletores `projectDetail*`, não alterar defaults compartilhados e revisar `/`, `/projetos` e um detalhe publicado.

## Migration Plan

1. Acrescentar testes e validação dos campos opcionais ao catálogo sem preencher dados não aprovados.
2. Implementar e testar os helpers puros de preparação de mídia e plano de linhas, preservando os arrays de origem.
3. Evoluir o hero e seus testes com categoria, resumo, acento explícito, alternativa calculada e foco responsivo.
4. Introduzir a composição de narrativa/galeria e migrar `page.tsx`, mantendo intactas as regiões posteriores.
5. Ajustar CSS local, `sizes` e documentação; promover largura a token global somente se houver reuso comprovado.
6. Executar TypeScript, Jest, ESLint, build, validação OpenSpec e a matriz visual/acessível definida na decisão 8.

Rollback técnico: restaurar os componentes e estilos anteriores; os novos campos são opcionais e podem permanecer ignorados apenas durante uma reversão coordenada do parser. Rollback editorial: remover acento, narrativa ou foco mobile de um registro sem alterar slug, publicação ou mídia fonte.

## Open Questions

- Quais projetos receberão primeiro `titleAccent`, `introHeading`, `body` e `positionMobile`. A resposta altera apenas conteúdo opcional e crops, não o contrato, a arquitetura ou a ordem das tarefas.
- Se outro fluxo fotográfico adotar o mesmo limite de `90rem`, a variável local poderá ser promovida a token do Design System em uma mudança compatível.
