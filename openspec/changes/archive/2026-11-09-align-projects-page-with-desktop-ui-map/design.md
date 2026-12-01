## Context

Veja `proposal.md` para a motivação e `specs/projects-page-desktop-alignment/spec.md` para o contrato observável. Hoje `/projetos` já é renderizada no servidor, usa `?categoria=` como fonte de seleção, deriva oito projetos e oito opções do catálogo versionado, preserva parâmetros desconhecidos e oferece detalhes publicados. A apresentação, porém, ainda é hero linear, filtros em grade uniforme, lista de cards horizontais escuros e `ContactBanner` contido.

O shell persistente já instancia `SiteHeader` no layout raiz e mantém o header fora da transição de rota. `ProjectCard` e `ContactBanner` são compartilhados com outras páginas; o primeiro já aceita `stacked`/`split`, enquanto o segundo possui uma anatomia estreita para superfície sólida. O projeto usa Server Components, CSS global nativo, tokens funcionais, imagens locais pelo componente de imagem do framework e testes Jest/Testing Library. O screenshot não aprova novos fatos, destinos globais nem a fotografia final do banner.

## Goals / Non-Goals

**Goals:**

- Produzir a composição desktop do UI Map sem alterar filtragem, publicação ou fontes editoriais verdadeiras.
- Manter a rota e seus componentes de conteúdo no servidor, com URL compartilhável e funcionamento sem JavaScript.
- Modelar o padrão visual dos cards de forma tipada, estável sob filtragem e compatível com consumidores existentes.
- Preservar uma ordem DOM linear que funcione tanto no grid amplo quanto no empilhamento estreito.
- Isolar a composição fotográfica exclusiva de Projetos e permitir fallback enquanto o ativo final estiver pendente.

**Non-Goals:**

- Alterar Navbar, transição de rota, menu mobile, rodapé, redes sociais ou política global de CTA.
- Mudar copy, categorias, ordem, status ou destinos no catálogo para reproduzir dados divergentes do screenshot.
- Criar página de detalhe, CMS, API, formulário, agenda, analytics, paginação ou carregamento cliente.
- Implementar uma direção mobile específica além do fallback responsivo necessário.
- Adicionar parallax, animação de entrada, stagger, autoplay ou transição de altura da grade.

## Decisions

### 1. A rota manterá o shell global e separará regiões full-bleed de conteúdo limitado

`ProjectsPage` continuará fornecendo somente o conteúdo do `main` ao `SiteFrame`; não receberá nem instanciará header local. A composição será `ProjectsHero` full-bleed, superfície clara com `ProjectsCatalog` limitado por `--width-content`, `ProjectsContactBanner` full-bleed e `SiteFooter` global. Hero, catálogo e contato possuirão seus próprios headings e `aria-labelledby`.

Essa separação deixa a Navbar persistente e o rodapé em seus proprietários e permite que a faixa de contato atravesse a viewport sem margens negativas dependentes do container. A alternativa de posicionar a Navbar ou o banner dentro de `ProjectsCatalog` foi rejeitada por misturar landmarks globais, filtragem e conversão em uma única responsabilidade.

### 2. O conteúdo editorial novo ficará tipado em `projectsContent`, sem copiar o catálogo

`projectsContent.ts` ganhará eyebrow e statement do hero, introdução/nota do catálogo e conteúdo/estado de mídia da faixa. Categorias e projetos continuarão vindo exclusivamente de `portfolioCatalog`; títulos, resumos, capa, ordem e `href` não serão repetidos no conteúdo da rota.

A apresentação xadrez será declarada em uma tabela readonly local indexada por ID de projeto, contendo somente `direction` e `surface`. Uma validação de desenvolvimento/teste garantirá que cada projeto da coleção publicada possua exatamente uma entrada e que não existam IDs desconhecidos. Assim, a variante permanece estável ao filtrar sem transformar metadados de layout em domínio global.

A alternativa de derivar variante pelo índice do resultado filtrado foi rejeitada porque o mesmo projeto mudaria de superfície e direção entre `Todos` e uma categoria. Adicionar esses campos ao JSON editorial também foi rejeitado porque são exclusivos desta página e não descrevem o projeto.

### 3. `ProjectCard` receberá variantes ortogonais com defaults compatíveis

A API compartilhada acrescentará `direction?: "mediaFirst" | "contentFirst"` e `surface?: "dark" | "light"`; os defaults serão `mediaFirst` e `dark`, preservando Home e consumidores atuais. As variantes produzirão classes ou atributos explícitos. O JSX manterá sempre mídia antes do conteúdo, e a inversão ampla será obtida por áreas de grid, nunca por duplicação da anatomia ou mudança da ordem DOM.

Superfícies clara e escura selecionarão apenas tokens semânticos de fundo, texto, borda, categoria, affordance e foco. O contrato de ação continuará subordinado a `href`: link único e `Ver detalhes` quando presente; artigo informativo e `Detalhes em breve` quando ausente.

A alternativa de criar oito componentes ou montar dois JSX diferentes por direção foi rejeitada por multiplicar caminhos de acessibilidade e risco de conteúdo divergente. Usar `order` em flex foi rejeitado porque poderia separar ordem visual e de leitura de modo pouco previsível.

### 4. O catálogo será dividido em introdução, status e coleção sem estado cliente

`ProjectsCatalog` comporá um cabeçalho editorial com eyebrow/h2, `ProjectFilters` e nota botânica; depois manterá `ResultsAnnouncement`, lista/estado vazio e a tabela de variantes. `ProjectFilters` continuará emitindo links reais calculados pela página, mas passará de colunas iguais com ícones para `flex-wrap` com pills intrínsecas e rótulos integrais.

`ResultsAnnouncement` permanecerá montado e acessível por `aria-live="polite"`; sua apresentação poderá usar a utilidade visualmente oculta para reproduzir a referência sem remover o feedback de tecnologia assistiva. Foco e scroll continuarão sob comportamento nativo, com `scroll={false}` já usado apenas como aprimoramento do App Router.

A alternativa de tabs, estado React ou filtragem da coleção no cliente foi rejeitada porque não representa navegação entre URLs, duplicaria estado e degradaria HTML direto, histórico e uso sem JavaScript.

### 5. O hero usará grid editorial e conteúdo HTML real

`ProjectsHero` continuará usando a primeira capa aprovada do portfólio como imagem informativa com dimensões/recorte do catálogo. O conteúdo será dividido em introdução e statement dentro de um grid amplo; o overlay combinará camada uniforme e gradientes direcionais para manter contraste sem apagar a cena central. O divisor atual será removido.

Eyebrow, heading, apoio e statement serão texto selecionável no DOM. Em larguras insuficientes, o statement retornará ao fluxo ou será ocultado por ser complementar; o heading e o apoio nunca serão sacrificados. A alternativa de inserir quebras obrigatórias no título ou incorporar frases na imagem foi rejeitada por fragilidade com zoom, copy e tecnologia assistiva.

### 6. A faixa de contato será local à rota em vez de ampliar a primitiva compartilhada

Será criado `ProjectsContactBanner` em `app/projetos/_components`, reutilizando primitivas de tipografia, botões, ícones e o resolvedor `projectContactActions`, mas com anatomia própria para eyebrow, mídia full-bleed, conteúdo, ações e statement lateral. `ContactBanner` manterá sua API e aparência para Home, Sobre e detalhe.

A mídia será modelada como estado discriminado `approved` com contrato completo de imagem, ou `pendingApproval`. O primeiro renderiza imagem otimizada com overlay; o segundo usa somente a superfície verde profunda e não gera `src` vazio. A escolha evita publicar um ativo semanticamente inadequado e permite trocar dados sem reescrever o componente.

A alternativa de adicionar muitas props condicionais a `ContactBanner` foi rejeitada porque a nova composição altera estrutura e responsabilidade, não apenas estilo. Reutilizar arbitrariamente outra capa como folha decorativa também foi rejeitado por não possuir aprovação editorial para esse papel.

### 7. O layout mudará por falha de conteúdo e reutilizará os tokens atuais

O CSS base empilhará introdução, filtros, nota, cards e contato. Cards split poderão usar duas metades a partir da largura já suportada; a lista passará a duas colunas somente no primeiro breakpoint existente em que dois cards mantenham texto e alvos confortáveis, usando `68.75rem` como candidato e `75rem` como fallback de validação. O conteúdo continuará limitado por `--width-content`, com gutters por `--gutter-section`, `aspect-ratio`, dimensões intrínsecas e `object-position`.

Novos tokens serão adicionados somente quando houver papel recorrente, como superfície clara do card ou limite da nota editorial; valores usados uma vez permanecerão locais. Não haverá alturas fixas, coordenadas copiadas do screenshot ou `overflow: hidden` em contêineres de texto. A alternativa de assumir 941 pixels físicos como breakpoint foi rejeitada porque a referência não informa viewport CSS nem densidade.

### 8. Testes automatizados cobrirão contrato; inspeção visual cobrirá composição

Jest/Testing Library verificará ordem e níveis de headings, textos editoriais, oito filtros, seleção única, status persistente, padrão estável por ID, defaults/variantes de `ProjectCard`, ação única versus estado informativo, fallback do banner e ausência de header local. Testes existentes de normalização e preservação de parâmetros continuarão como regressão.

A inspeção visual cobrirá 320, 640, 1024 e 1440 pixels CSS, além do ponto de colisão do grid e zoom de texto a 200%. Serão verificados recorte, contraste sobre imagem, padrão xadrez, overflow, foco, teclado, histórico, uso sem JavaScript e movimento reduzido. Snapshot amplo foi rejeitado porque não comprova essas propriedades e é frágil para copy e ajuste de crop.

## Risks / Trade-offs

- [A fotografia do banner ainda não está aprovada] → implementar o estado `pendingApproval` com fallback sólido completo e promover a mídia somente por alteração explícita de conteúdo.
- [A tabela de apresentação pode ficar fora de sincronia com o catálogo] → validar cobertura exata dos IDs em teste e falhar de forma clara durante desenvolvimento.
- [Duas colunas podem comprimir títulos longos ou filtros podem alterar a largura útil] → ativar o grid pelo conteúdo no breakpoint candidato, testar zoom e mover para o próximo breakpoint existente se houver colisão.
- [Inverter visualmente alguns cards pode confundir leitura] → manter DOM invariável, usar áreas de grid somente no amplo e validar teclado/leitor de tela e empilhamento.
- [Texto oliva ou claro sobre fotografia pode perder contraste em outro crop] → aplicar overlay independente da imagem e auditar cada mídia aprovada antes da publicação.
- [Mudanças em `ProjectCard` e `globals.css` podem afetar Home e detalhes] → usar defaults compatíveis, seletores de variante/localidade e executar a suíte completa e inspeção das rotas consumidoras.
- [O screenshot mostra dados globais divergentes] → manter `siteContent` e catálogo como autoridade; mudanças de rodapé, redes, ano, copy ou publicação exigem decisão separada.

## Migration Plan

1. Atualizar os testes de composição de `/projetos` e adicionar cobertura das variantes visuais/fallback antes das mudanças estruturais.
2. Evoluir `projectsContent.ts` com conteúdo local, tabela de apresentação e estado discriminado da mídia, sem modificar o catálogo.
3. Acrescentar variantes compatíveis a `ProjectCard` e validar a Home antes de aplicá-las ao catálogo.
4. Reestruturar hero, introdução/filtros e lista, preservando filtragem no servidor, status e estado vazio.
5. Criar a faixa de contato local e movê-la para fora do container limitado, mantendo destinos derivados da configuração global.
6. Ajustar CSS/tokens e documentar o padrão no design system; então executar TypeScript, Jest, ESLint e build.
7. Inspecionar as larguras, zoom, teclado, contraste, histórico, JavaScript desabilitado e movimento reduzido definidos na decisão 8.

Rollback: reverter os arquivos desta mudança restaura a apresentação anterior sem migração de dados. O catálogo, URLs e páginas de detalhe permanecem compatíveis durante todo o processo.

## Open Questions

- Qual arquivo local, licença, alt, dimensões e ponto focal serão aprovados para a fotografia de folha do banner? Até essa aprovação, o estado publicado permanecerá `pendingApproval` e usará o fallback sólido definido neste design.
