## Context

Veja a motivação em `proposal.md` e os contratos observáveis em `specs/project-detail-experience/spec.md` e `specs/project-detail-publication/spec.md`. A fonte visual e editorial é `docs/UI-MAP-DETALHE-PROJETO.md`; o print documentado ali define ritmo e hierarquia, não dimensões fixas nem conteúdo real.

A base já contém `/projetos`, oito registros validados em `images/portfolio/catalog.json`, resolução de dimensões e ativos em `app/_content/portfolioCatalog.ts`, cards com `href` opcional e o shell global completo. Todos os projetos têm `summary`, capa e entre quatro e quinze imagens. O campo `status` é texto editorial heterogêneo e alguns valores registram pendências de origem, autoria ou direitos, portanto não serve como booleano de publicação.

`SiteFrame`, `SiteHeader`, `SiteFooter`, `ContactBanner`, `ProjectCard`, `CardSurface`, `LineIcon`, `Typography` e `Brand` já formam o Design System em código. O projeto usa CSS global nativo, Server Components por padrão, TypeScript estrito e validação síncrona do catálogo no build. A mudança `build-projects-page` ainda possui apenas verificações manuais pendentes; sua implementação e testes automatizados já são a base real a preservar.

## Goals / Non-Goals

**Goals:** manter o catálogo como fonte única; introduzir uma fronteira editorial explícita; gerar uma rota estática e majoritariamente server-rendered por projeto aprovado; traduzir a composição “jardim noturno editorial” do mapa para conteúdo variável; manter extensões compartilhadas pequenas e compatíveis; tornar estados ausentes e inválidos determinísticos e testáveis.

**Non-Goals:** criar abstração genérica de páginas editoriais, mover o catálogo para CMS, introduzir estado de cliente, reproduzir pixels do print, esconder imagens excedentes, resolver direitos autorais por heurística, adicionar metadados não sustentados por conteúdo aprovado ou alterar os filtros de `/projetos`.

## Decisions

### 1. Rota dinâmica isolada e Server Component

A implementação ficará em:

```text
app/projetos/[slug]/
  page.tsx
  not-found.tsx
  _components/
    ProjectDetailHero.tsx
    ProjectOverview.tsx
    ProjectGallery.tsx
    AppliedSolutions.tsx
    ProjectsReturnLink.tsx
```

`page.tsx` compõe `SiteFrame variant="fullBleed"`, `SiteHeader presentation="floating" showContact={false}`, regiões locais, `ContactBanner` e `SiteFooter` com `currentPath="/projetos"`. A galeria é estática, portanto nenhum arquivo recebe `"use client"`. Componentes locais recebem o registro já validado e não importam composições da listagem ou da Home.

`not-found.tsx` usa o mesmo shell interno, heading claro e link para `/projetos`; ele não informa se o slug existe como rascunho. Isso preserva uma resposta única para conteúdo ausente ou não público.

Alternativas descartadas: adaptar `ProjectsHero`/`ProjectsCatalog`, que têm responsabilidades de listagem; criar um componente de página genérico, sem segundo consumidor; ou usar um modal sobre `/projetos`, que prejudicaria URL, HTML inicial e navegação sem JavaScript.

### 2. Estado de publicação separado do conteúdo opcional

Cada registro bruto passa a declarar:

```ts
type ProjectDetailPublication = "draft" | "published";

interface ProjectSolution {
  readonly id: string;
  readonly icon: LineIconName;
  readonly title: string;
  readonly description: string;
}

interface PortfolioProjectDetails {
  readonly statement?: string;
  readonly heroFile?: string;
  readonly solutions?: readonly ProjectSolution[];
}

interface PortfolioProject {
  // campos existentes
  readonly detailPublication: ProjectDetailPublication;
  readonly details?: PortfolioProjectDetails;
}
```

`detailPublication` é obrigatório e distinto de `status`. `details` permanece opcional: o template é publicável com título, `summary`, capa e galeria já existentes. Na migração, registros sem aprovação editorial explícita recebem `draft`; marcar `published` é uma decisão de conteúdo localizada no JSON, não uma mudança de código.

O parser valida o enum, textos não vazios, IDs de solução únicos por projeto, ícones suportados e `heroFile` pertencente a `images`. Ele resolve `hero` para a imagem referenciada ou para `cover`, mas não cria outro registro de mídia. Helpers públicos e puros oferecem a coleção publicada e lookup exato por ID; `ProjectCardData.href` é derivado como `/projetos/${encodeURIComponent(id)}` somente para `published`.

Alternativas descartadas: inferir aprovação de `status`; usar presença de `details` como flag, pois todos os seus campos são opcionais; criar um segundo arquivo de detalhes, que duplicaria identidade e dificultaria validação referencial; usar título como slug, que criaria URLs instáveis após revisão editorial.

### 3. Geração estática e metadados compartilham o mesmo lookup

`generateStaticParams` mapeia somente a coleção publicada. A página aguarda `params`, resolve o slug por correspondência exata e chama `notFound()` quando não encontra um registro elegível. `generateMetadata` usa o mesmo helper e a mesma regra, gerando `title` e `description` a partir de título e `summary`.

Não será adicionada imagem Open Graph nesta mudança. As imagens atuais foram validadas para exibição local, mas isso não comprova autorização editorial ou recorte apropriado para compartilhamento. Também não haverá Schema.org sem fatos estruturados sobre autoria, local, cliente e natureza da obra.

Alternativa descartada: gerar todos os IDs e esconder rascunhos na renderização. Isso materializaria paths que não deveriam existir e facilitaria divergência entre cards, metadata e página.

### 4. Hero usa capa como fallback e permanece decorativo

`ProjectDetailHero` recebe a mídia já resolvida. A imagem ocupa a largura, usa `sizes="100vw"`, dimensões conhecidas, `object-fit: cover` e ponto de recorte existente. Um overlay verde quase preto, mais denso à esquerda e na base, garante contraste; a superfície escura permanece mesmo antes da imagem. Como a mídia também aparece de forma informativa na galeria, o hero usa alt vazio.

O breadcrumb é `nav` com lista ordenada: Início e Projetos são links, o título atual é texto com `aria-current="page"`. O `h1` usa o título completo sem algoritmo para colorir a última palavra; o acento oliva vem do divisor/ornamento. Isso evita quebrar nomes próprios e títulos compostos por conteúdo variável.

Alternativa descartada: retirar automaticamente a imagem do hero da galeria para evitar repetição. O catálogo define a ordem editorial e a spec exige que nenhum ativo seja ocultado; a duplicação visual tem papéis diferentes e é neutralizada semanticamente no hero.

### 5. Galeria dirigida por posição, não por quantidade fixa

`ProjectGallery` renderiza uma lista semântica com todas as mídias e um heading acessível visualmente oculto. Classes de posição modelam `featured`, `tall`, `stacked` e `additional`; nenhuma lógica reordena os nós.

Em larguras que comportem o desenho, CSS Grid cria:

```text
imagem 1: faixa panorâmica completa
imagem 2: coluna esquerda alta
imagem 3: coluna direita superior
imagem 4: coluna direita inferior
imagem 5+: grade regular de duas colunas
```

Em mobile, a lista vira uma coluna e usa proporções responsivas sem altura fixa de seção. Cada `Image` usa dimensões intrínsecas, `sizes` próprio por papel e `object-position`; as alternativas textuais vêm do catálogo. Não há wrapper interativo, listener, `tabIndex` ou botão oculto.

Alternativas descartadas: limitar a quatro imagens; carrossel para excedentes; masonry por script; e `fill` sem reserva de espaço. Todas aumentariam complexidade, ocultariam conteúdo ou criariam mudança de layout desnecessária.

### 6. Conteúdo opcional reequilibra a composição

`ProjectOverview` sempre apresenta `summary`. Quando existe `statement`, a seção usa duas áreas; quando não existe, uma classe de ausência limita a largura de leitura e remove completamente a coluna vazia. `AppliedSolutions` retorna `null` para lista ausente ou vazia e, quando presente, usa `section > ul > li > CardSurface`, com `h3`, descrição e ícone decorativo.

Soluções usam ícones existentes (`leaf`, `sprout`, `sun`, `plant` etc.) escolhidos no conteúdo. A mudança não adiciona `lightbulb` apenas para copiar o mockup. `grid` será o único novo `LineIcon` necessário para a faixa de retorno; ele preserva `currentColor`, o mesmo `viewBox` e o contrato acessível da primitive.

Alternativa descartada: preencher soluções genéricas em todos os projetos. Isso publicaria decisões de projeto não confirmadas e reduziria a confiabilidade editorial.

### 7. Retorno e banner evoluem sem quebrar consumidores

`ProjectsReturnLink` é um único `Link` de largura total para `/projetos`, com ícones `grid` e `arrowRight` decorativos. Ele possui aparência de faixa escura, mas não cria variante genérica em `ButtonLink` sem outro consumidor compatível.

`ContactBanner.supportingAction` recebe propriedades opcionais aditivas de apresentação e ícone, mantendo o link textual como default para Home, Sobre e Projetos. No detalhe, quando WhatsApp e e-mail estiverem configurados, a ação principal usa WhatsApp e a secundária usa o estilo de botão de contorno com `mail`. Com o estado atual — WhatsApp indisponível — o detalhe renderiza somente a ação de e-mail e não repete o mesmo `mailto:` com outro rótulo.

Alternativas descartadas: transformar o banner em uma lista genérica de CTAs ou codificar telefone/e-mail do print. A primeira amplia a API sem necessidade; a segunda diverge de `siteContent`.

### 8. CSS segue o sistema atual e falha pelo conteúdo

Os estilos permanecem em `app/globals.css`, com prefixo `projectDetail*`; novos tokens entram em `app/color-tokens.css` somente quando exprimirem um papel reutilizável. A superfície alterna hero escuro, conteúdo marfim, retorno escuro e banner/rodapé verde profundo. Conteúdo interno usa `--width-content`; títulos e parágrafos mantêm limites de leitura.

Breakpoints serão escolhidos quando apresentação, mosaico, cards de solução ou ações deixarem de caber — não a partir dos 863 px do print. A validação mínima cobre 320, 640, 863 e 1440 px e zoom de 200%. A ordem DOM nunca muda. Foco visível e alvos mínimos seguem o Design System; não há animação de entrada e `prefers-reduced-motion` neutraliza qualquer transição compartilhada não essencial.

Alternativa descartada: alturas de seção e offsets copiados do PNG. O catálogo possui títulos, quantidades e proporções diferentes, portanto valores fixos causariam corte ou espaços artificiais.

### 9. Testes separam conteúdo, rota e apresentação

Testes puros do catálogo cobrem parsing de publicação, referências do hero, soluções, coleção publicada, lookup e href derivado. Fixtures mínimas provocam erros sem editar o catálogo real. Testes da rota cobrem params publicados, metadata, 404 e composição; testes de componentes verificam headings, breadcrumb, ausência dos blocos opcionais, ordem/alt de todas as imagens, lista de soluções, retorno e contatos.

Os testes existentes de `ProjectCard`, `ContactBanner`, Home, Sobre e `/projetos` cobrem compatibilidade das APIs e links seletivos. Testes não simulam layout visual: responsividade, recorte, contraste, foco, zoom, imagem ausente e movimento reduzido são verificados no navegador conforme as skills `frontend-design`, `design-system` e `web-design-guidelines`. Jest/Testing Library seguem a skill `javascript-typescript-jest` durante a implementação.

## Risks / Trade-offs

- [Aprovação editorial pode atrasar a primeira URL pública] → entregar o template e os testes independentemente dos dados opcionais; manter todos os registros não confirmados em `draft` e habilitar cada um por alteração explícita no catálogo.
- [Galerias de quinze imagens tornam a página longa] → preservar todas por exigência editorial, usar imagens responsivas e lazy loading nativo abaixo do hero; medir peso no build/navegador antes de considerar uma proposta separada de paginação ou lightbox.
- [A mesma mídia aparece no hero e na galeria] → tratar o hero como decorativo e manter a ocorrência informativa na posição original, evitando divergência de conteúdo e leitura duplicada por tecnologia assistiva.
- [Mudança compartilhada no banner afeta três rotas] → extensão aditiva com default atual, testes de regressão e estilo novo ativado somente pelo detalhe.
- [Despublicar uma URL já indexada produz 404] → tornar a alteração atômica entre path e card; se a remoção for substituição ou mudança de slug, exigir redirecionamento explícito em uma mudança posterior.
- [Validação síncrona lê todas as imagens durante o build] → reutilizar o parser atual e não duplicar leituras para hero; qualquer otimização futura deve preservar falha determinística de ativos inválidos.
- [Oliva pode falhar em texto pequeno sobre certas superfícies] → reservar o acento a títulos grandes, ícones/divisores aprovados e validar contraste WCAG 2.2 AA antes de concluir.

## Migration Plan

1. Acrescentar `detailPublication` a todos os registros como `draft`, estender parser/tipos e criar fixtures de validação sem alterar a experiência pública.
2. Implementar helpers publicados e href derivado; confirmar que todos os cards continuam informativos enquanto nenhum slug estiver aprovado.
3. Criar rota, componentes locais, `not-found`, metadata e estilos com testes usando fixtures `published`.
4. Evoluir `LineIcon` e `ContactBanner` de forma aditiva e executar os testes de todos os consumidores.
5. Após decisão editorial, marcar os slugs aprovados como `published` e adicionar somente `statement`, `heroFile` e `solutions` reais disponíveis; validar cada página visualmente.
6. Executar TypeScript, Jest, ESLint, build, `openspec validate --strict` e inspeção manual nos viewports e estados definidos.

Rollback de conteúdo: retornar o registro a `draft`, o que remove href e path no próximo build sem apagar mídias. Rollback técnico: reverter a rota e as extensões aditivas; os campos novos do JSON podem permanecer ignorados apenas durante a reversão coordenada do parser, nunca em versão incompatível isolada.

## Open Questions

- Quais slugs receberão aprovação editorial inicial. A resposta altera somente valores `draft`/`published`, não o contrato, a arquitetura ou as tarefas.
- Quais projetos terão frase, hero específico e soluções reais na primeira publicação. Todos esses campos têm fallback ou omissão definidos, portanto podem ser preenchidos depois sem mudar a implementação.
