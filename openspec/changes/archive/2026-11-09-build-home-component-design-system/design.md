## Context

A aplicação usa Next.js App Router, TypeScript estrito, Server Components por padrão e CSS nativo global. `app/page.tsx` contém apenas um hero e uma lista simples, enquanto `docs/UI-MAP-HOME.md` descreve uma Home completa com foundations, componentes e oito regiões. `app/color-tokens.css` já inicia uma paleta primitiva e semântica, mas ainda não cobre tipografia, espaçamento, geometria, camadas e movimento; as alterações existentes nesse arquivo e em `app/globals.css` devem ser preservadas e evoluídas, não substituídas em bloco.

O print de referência comprova a composição mobile, mas não a largura CSS, os ativos oficiais, o menu aberto nem o comportamento exato do carrossel. O design precisa separar o contrato comprovado das adaptações necessárias e manter essas incertezas substituíveis. Consulte `proposal.md` para a motivação e as três specs desta mudança para os comportamentos obrigatórios.

## Goals / Non-Goals

**Goals:**

- Estabelecer uma base semântica suficiente para a Home e extensível a futuras rotas.
- Dar proprietário e contrato explícitos a todos os nós nomeados no UI MAP.
- Manter a maior parte da página renderizada no servidor e isolar interatividade real.
- Entregar componentes documentados e testáveis sem adicionar uma biblioteca visual ou tecnologia de estilos.
- Permitir troca posterior de conteúdo, fontes e ativos sem redesenhar as APIs.

**Non-Goals:**

- Definir redação, fotografia, logo, ícones ou ilustrações botânicas finais.
- Inventar o conteúdo do menu expandido, integrar WhatsApp, analytics, CMS ou formulários.
- Criar uma biblioteca empacotada para consumo externo, versionamento independente ou Storybook.
- Reproduzir o print por coordenadas fixas ou declarar breakpoints como medição pixel-perfect da fonte.
- Introduzir estado global, camada de API, CSS-in-JS ou outra dependência de UI.

## Decisions

### 1. Evoluir tokens primitivos e adicionar aliases funcionais

`app/color-tokens.css` continuará como fonte dos valores primitivos e aliases de cor. Ele será estendido com aliases funcionais de superfície, texto, borda, ícone, ação e foco, reconciliando a paleta já existente com o UI MAP. `app/globals.css` continuará sendo o único ponto de estilos globais e receberá tokens de tipografia, espaçamento, largura, raio, sombra, camada e movimento, além de reset, foco e redução de movimento.

Componentes usarão aliases pela função (`--color-action-accent`, `--space-section`, `--radius-panel`) e não primitives diretamente, salvo dentro da própria declaração do token. Valores excepcionais serão admitidos somente quando forem intrínsecos a uma mídia ou composição e documentados junto do proprietário.

Alternativas consideradas:

- Substituir a paleta atual pelos nomes aproximados do UI MAP: rejeitado porque apagaria trabalho existente e confundiria tokens primitivos com papéis semânticos.
- Adicionar CSS Modules ou CSS-in-JS: rejeitado porque o escopo atual não demonstrou conflito de CSS que justifique uma segunda tecnologia.

### 2. Organizar componentes por propriedade, não por uma pasta técnica única

Os componentes compartilháveis entre rotas ficarão em `app/_components/`, com arquivos `PascalCase.tsx` e sem barrel especulativo. A Home usará uma pasta privada `app/_home/` para conteúdo e componentes exclusivos da rota raiz. Essa pasta não cria URL no App Router e mantém a composição próxima de `app/page.tsx`.

| Proprietário | Componentes |
| --- | --- |
| Foundations em CSS | tokens, reset, papéis tipográficos, foco, movimento reduzido e utilidades estritamente globais |
| `app/_components/` — primitivas | `ButtonLink`, `SectionHeading`, `DisplayHeading`, `SupportingCopy`, `LineIcon`, `CardSurface`, `PaginationDots`, `BrandLockup`, `BrandEmblem`, `BotanicalDecoration` |
| `app/_components/` — compartilhados de domínio/site | `ContactButton`, `SecondaryButton`, `MenuTrigger`, `ActionGroup`, `ProjectCard`, `SectionAction`, `FooterBrand`, `FooterNavGroup`, `SocialLinks`, `LegalBar`, `SiteFrame`, `SiteHeader`, `ContactBanner`, `SiteFooter` |
| `app/_home/` — exclusivos da Home | `HeroSection`, `HeroBackdrop`, `HeroContent`, `BenefitsPanel`, `BenefitCard`, `ProjectsSection`, `ProjectCarousel`, `AboutPanel`, `MediaFrame`, `QuoteCard`, `MediaQuoteComposite`, `BannerMessage` e dados locais |
| `app/page.tsx` | `HomePage`, responsável apenas por fornecer conteúdo e ordenar as regiões |

Um item da árvore pode ser um subcomponente nomeado e privado no arquivo do proprietário quando não possuir API ou consumidor independente, como `HeroBackdrop`, `HeroContent` e `BannerMessage`. Ele continuará documentado no catálogo; criar um arquivo ou export separado não será requisito por si só. Componentes pequenos com papel de domínio estável, como `ContactButton`, podem compor uma primitiva e fixar presets sem duplicar CSS.

Alternativas consideradas:

- Exportar todo nó da árvore em um arquivo próprio: rejeitado porque cria APIs públicas sem consumidores e dificulta mudanças internas.
- Manter toda a Home em `page.tsx`: rejeitado porque impede documentação, testes focados e reutilização dos componentes globais.

### 3. Usar APIs pequenas, tipadas e sem HTML arbitrário

Props públicas terão tipos explícitos e nomes de domínio. Variantes finitas usarão uniões literais. Conteúdo estruturado, como títulos com destaque, grupos de links e metadados de projeto, será representado por objetos tipados em vez de `dangerouslySetInnerHTML` ou fragmentos HTML livres. Ações preservarão semântica: navegação por `a`/`Link`, mudança de interface por `button`.

`ButtonLink` será a primitiva visual para destinos; `ContactButton`, `SecondaryButton` e `SectionAction` serão composições/presets documentados. `CardSurface` fornecerá somente superfície e geometria, sem decidir marcação interna. `LineIcon` padronizará caixa, tamanho e `currentColor`, mas cada desenho continuará um SVG explícito e auditável.

Alternativa considerada: um componente polimórfico genérico com prop `as`. Rejeitado porque aumenta estados inválidos e pode misturar semântica de links e botões no estágio atual.

### 4. Manter Server Components e limitar duas ilhas de cliente

Todos os componentes serão Server Components por padrão. `MenuTrigger` será uma pequena fronteira cliente capaz de representar o contrato controlado quando existir um painel associado; enquanto o painel real estiver fora do escopo, a Home o exibirá em um estado não expansível documentado, sem prometer uma ação inexistente. `ProjectCarousel` será a outra fronteira cliente somente se a paginação navegável for habilitada na Home.

O carrossel terá base progressiva com track horizontal, scroll snap e todos os projetos no HTML. A melhoria cliente coordenará anterior/próximo, indicador ativo e estados de início/fim; não haverá autoplay. Se a melhoria falhar, a coleção continuará rolável e seus links continuarão alcançáveis.

Alternativas consideradas:

- Marcar toda a Home como cliente: rejeitado por enviar JavaScript para seções estáticas e contrariar a arquitetura.
- Implementar autoplay ou dependência de carrossel: rejeitado por ausência de evidência e custo de acessibilidade/desempenho.
- Inventar um drawer de navegação: rejeitado porque o conteúdo e o comportamento do menu não estão definidos no UI MAP.

### 5. Centralizar conteúdo local tipado na rota

`app/_home/homeContent.ts` será a fonte inicial de benefícios, projetos, citação, navegação, redes sociais, links legais e destinos de CTA. Tipos permanecerão junto do componente proprietário e só serão promovidos quando houver mais de um consumidor. `page.tsx` importará o conteúdo e comporá as seções sem acessar infraestrutura.

Mídias receberão origem, dimensões/proporção, `sizes`, posição de recorte e alternativa textual. Ativos temporários serão marcados como substituíveis; o layout usará proporções e fallbacks de superfície para não depender do carregamento ou de uma fotografia específica.

Alternativa considerada: criar um CMS ou repositório genérico desde já. Rejeitado porque o conteúdo é estático e não há integração aprovada.

### 6. Derivar responsividade de regras de conteúdo

O mobile de referência preservará a densidade documentada. Benefícios e projetos usarão colunas dimensionadas e overflow horizontal quando a largura real não comportar a composição com legibilidade. Cabeçalho, Sobre, banner e rodapé usarão container queries ou media queries orientadas pelo ponto em que o conteúdo deixa de caber, não por uma largura inferida do arquivo do print. Tablet e desktop ampliarão gutters e limites máximos, mantendo a ordem e a alternância de superfícies.

Não serão usadas alturas fixas de seção. O hero e as mídias poderão usar `aspect-ratio` e limites mínimos/máximos para preservar composição sem recortar texto. O DOM seguirá a ordem de leitura; reposicionamentos não inverterão semântica.

Alternativa considerada: escalar proporcionalmente todos os elementos a partir dos 941 px do arquivo. Rejeitado porque pixels de exportação não correspondem à largura CSS comprovada.

### 7. Documentar o sistema em um catálogo versionado no repositório

`docs/DESIGN-SYSTEM.md` registrará foundations, catálogo, propriedade, APIs, variantes, estados, tamanhos, responsividade, tokens, teclado, leitores de tela, recomendações e exemplos. A Home será a composição de referência, não uma página de demonstração isolada. A documentação distinguirá componentes públicos, componentes locais e slots privados para evitar que cobertura visual seja confundida com exportação indiscriminada.

Alternativa considerada: instalar Storybook no primeiro ciclo. Rejeitado para evitar dependência e configuração antes de existir uma segunda tela ou necessidade de sandbox interativo.

### 8. Testar contratos e validar a composição em camadas

O primeiro conjunto de testes adicionará Jest, React Testing Library e `userEvent` conforme o padrão do projeto. Testes focarão semântica, variantes observáveis, estado do `MenuTrigger`, navegação do carrossel, conteúdo tipado, ordem das regiões e ausência de controles aninhados; detalhes de classe ou implementação interna não serão contratos.

A validação combinará `npx tsc --noEmit`, testes, `npm run build`, inspeção responsiva e auditoria de teclado, foco, contraste e movimento reduzido. `npm run lint` será registrado como ressalva preexistente enquanto ainda apontar para `next lint`; a mudança só deverá migrar o lint se isso for necessário para tornar a validação funcional e puder ser feito sem atualização incidental de dependências.

## Risks / Trade-offs

- [A largura CSS do print é desconhecida] → validar por relações visuais e pontos de quebra do conteúdo; registrar as larguras efetivamente testadas sem alegar equivalência pixel-perfect.
- [O catálogo completo pode gerar abstrações finas demais] → exigir papel próprio, consumidor ou benefício de teste; manter subcomponentes privados quando não houver API independente.
- [Ativos e fontes provisórios desviam da identidade final] → manter contratos substituíveis, fallbacks explícitos e lista de lacunas na documentação.
- [Carrossel adiciona complexidade e JavaScript] → manter fallback rolável, fronteira cliente mínima, sem autoplay e sem dependência externa.
- [CSS global pode acumular especificidade] → adotar prefixos/nomes semânticos por componente, baixa especificidade e revisar colisões antes de introduzir outra tecnologia.
- [O oliva pode falhar em texto pequeno sobre verde] → medir contraste antes de cada uso; reservar tons insuficientes para decoração ou superfícies e usar alias acessível para texto/controle.
- [Testes exigem novas dependências e configuração] → instalar versões compatíveis com o lockfile e manter a configuração mínima, sem atualizar pacotes não relacionados.

## Migration Plan

1. Completar e reconciliar tokens sem remover aliases atuais ainda usados.
2. Adicionar reset, tipografia, foco e movimento reduzido mantendo a Home existente funcional.
3. Implementar e testar primitivas, depois componentes globais, cards e composições locais.
4. Migrar `page.tsx` para a nova composição por regiões usando conteúdo local tipado.
5. Adicionar as duas fronteiras cliente somente após o fallback estático estar validado.
6. Documentar o catálogo final e executar validações técnicas, responsivas e de acessibilidade.

O rollback pode restaurar `page.tsx` à composição anterior e remover as importações novas; componentes e tokens não referenciados não alteram rotas por si só. Aliases antigos só poderão ser removidos depois de confirmar que não possuem consumidores.

## Open Questions

- Quais arquivos oficiais de logo, emblema, ícones e ornamentos substituirão os fallbacks?
- Quais famílias tipográficas e licenças devem substituir os fallbacks configurados?
- Qual será o destino definitivo dos CTAs de contato?
- Qual largura CSS corresponde ao print mobile de referência e quais recortes de fotografia são aprovados por faixa?
- Quantos projetos reais e grupos de navegação alimentarão a primeira versão?
