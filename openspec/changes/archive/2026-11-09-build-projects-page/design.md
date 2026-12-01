## Context

Veja a motivação em `proposal.md`. A fonte consultada de composição e conteúdo é `docs/UI-MAP-PROJETOS.md`; esta proposta parte do mapa, sem alegar comparação pixel a pixel com o print original.

O mapa antecede mudanças já implementadas:

| Tema | Base real a aproveitar |
| --- | --- |
| Shell | Home e Sobre usam `SiteFrame variant="fullBleed"`; a API ainda preserva `inset` como default |
| Header | `presentation="floating"` e `showContact={false}` já existem |
| Menu | Funcional abaixo de `40rem`; oculto em larguras maiores; `activeId` hoje reconhece somente Sobre ou Home |
| Dados globais | `app/_content/siteContent.ts` já contém contato, menu e rodapés |
| Projetos | `ProjectCard` tem link obrigatório e layout empilhado; carrossel exclusivo da Home |
| Contato | E-mail global configurado; WhatsApp e telefone indisponíveis |
| Validação | Jest/Testing Library e `npm run lint` via ESLint CLI já existem |

As specs anteriores estão em mudanças concluídas ainda não arquivadas. Consultar principalmente `build-home-component-design-system`, `build-about-page`, `remove-site-frame-and-float-header` e `build-mobile-navigation-menu`; preservar o código mais recente quando seus textos retratarem estados superados.

## Goals / Non-Goals

**Goals:** URL como fonte única do filtro; HTML inicial útil sem JavaScript; fronteira cliente pequena; evolução compatível das primitivas; correspondência rastreável com regiões R01–R12 do mapa.

**Non-Goals:** abstração geral de catálogos, mudança no carrossel, novos serviços ou dependências, redesenho das demais rotas, navegação desktop e implementação de destinos de detalhe/agendamento. Esta mudança planeja a implementação; não publica o site.

## Decisions

### 1. Composição e propriedade

`app/projetos/page.tsx` permanece Server Component e exporta metadados em pt-BR. Compõe shell existente, `ProjectsHero`, `ProjectsCatalog`, `ContactBanner` e `SiteFooter`. A rota não importa componentes nem conteúdo de `app/_home` ou `app/sobre`.

```text
app/projetos/
  page.tsx
  projectsContent.ts
  projectFilters.ts
  _components/
    ProjectsHero.tsx
    ProjectsCatalog.tsx
    ProjectFilters.tsx
    ResultsAnnouncement.tsx
```

Lista e estado vazio podem ser funções locais de `ProjectsCatalog`; o fundo do hero também é privado. Extrair arquivos adicionais somente quando melhorarem legibilidade. `projectFilters.ts` contém normalização e geração de URLs puras, separadas da apresentação. Não promover filtros ao DS com apenas um consumidor.

Alternativa descartada: adaptar `ProjectCarousel` ou `ProjectsSection` da Home. Eles representam descoberta resumida, não filtragem de uma coleção.

### 2. Direção visual fiel ao mapa e ao sistema existente

A assinatura da página é a sequência compacta de fotografias e painéis verde profundo, com proporção aproximada 42/58. O hero abre com caminho ajardinado, título à esquerda, divisor e folha discreta; o catálogo claro cria contraste com a sequência de cards. Não acrescentar ornamentos, números, badges ou movimento sem função editorial.

| Papel | Token existente | Valor de referência |
| --- | --- | --- |
| Profundidade | `--color-surface-deep` | `#080b04` |
| Cards escuros | `--color-surface-dark-primary` | `#0f180e` |
| Catálogo marfim | `--color-surface-light-secondary` | `#f5f1ec` |
| Texto sobre escuro | `--color-text-on-dark` | `#f9f7f4` |
| Acento sobre escuro/ações | `--color-text-accent-on-dark` / `--color-action-accent` | `#a5aa6c` |
| Acento sobre claro | `--color-text-accent-on-light` | `#5c632e` |

Usar aliases, não esses hex diretamente. Preservar Georgia em display/títulos, a pilha Inter/sistema no corpo e `--font-utility` em filtros/tags. Reusar escala fluida, `--width-content`, `--gutter-section`, `--radius-card`, `--radius-pill`, `--size-touch` e a área de segurança do header. A seleção combina preenchimento com borda/ênfase tipográfica e semântica.

```text
Mobile estreito              Tablet / referência
[marca          menu]        [marca             header]
[hero: título + apoio]       [hero: título + apoio]
[filtros em 1–2 colunas]      [filtros em 3 colunas]
[foto                 ]      [foto 42% | conteúdo 58%]
[categoria/título/copy] ×6    [foto 42% | conteúdo 58%] ×6
[banner empilhado      ]      [mensagem | ações       ]
[rodapé empilhado      ]      [marca | nav | contatos ]
```

O desenho do header acima é esquemático: preservar o menu somente abaixo de `40rem`, mesmo que o print mostre um gatilho em outra largura. Filtros usam quebra integral, sem trilho horizontal: 1–2 colunas em estreito, três na referência e mais quando couberem no desktop. Cards passam de empilhados para split quando houver leitura confortável; começar pela faixa de `48rem` e ajustar com conteúdo e zoom. Não fixar alturas nem usar os percentuais verticais do print como medidas CSS. Reservar a proporção das mídias e manter ordem DOM imagem → categoria → título → resumo → ação/estado.

Alternativa descartada: novo tema, fontes externas ou grade de cards em várias colunas. O mapa já define o caráter visual; a precisão de proporções e ritmo é a decisão de design principal.

### 3. Conteúdo tipado e inventário editorial

`projectsContent.ts` contém hero, filtros, seis projetos e banner, com campos imutáveis, IDs estáveis, `categoryId` separado do rótulo e mídia com src, alt, dimensões, sizes e recorte. Reusar `ProjectCardData` e acrescentar `categoryId` no contrato local. Marcar mídia provisória no conteúdo/documentação, sem afirmar que imagens de referência registram trabalhos reais da Sobreiro.

| Ordem do catálogo | categoryId | Tag | Título |
| --- | --- | --- | --- |
| 1 | `residencial` | RESIDENCIAL | Jardim Contemporâneo |
| 2 | `area-gourmet` | ÁREA GOURMET | Espaço Gourmet Natural |
| 3 | `piscinas` | PISCINAS | Oásis Particular |
| 4 | `varandas` | VARANDAS | Varanda Verde |
| 5 | `areas-externas` | ÁREAS EXTERNAS | Circulação Verde |
| 6 | `comerciais` | COMERCIAIS | Projeto Corporativo |

Filtros na ordem independente da lista: Todos, Residenciais, Áreas Externas, Áreas Gourmet, Piscinas, Varandas, Comerciais. Copiar hero e resumos do mapa; normalizar a tag VARANDAS. Para revisão editorial, propor “Caminhos que conectam os espaços exteriores com harmonia e leveza.” em Circulação Verde e “atenda às suas necessidades” no banner. Registrar essas duas revisões como propostas até confirmação, sem alterar o UI map fonte.

Hero: “Projetos que” em marfim e “transformam espaços” em oliva; apoio literal do mapa. Banner: “Seu projeto pode ser o próximo.” e apoio do mapa com a revisão verbal indicada. Fotografias podem usar referências provisórias compatíveis com a configuração atual de imagem, documentando origem e status; sua seleção definitiva não bloqueia a estrutura. Priorizar apenas a imagem inicial do hero; imagens da lista carregam progressivamente pelo comportamento de `next/image`, sem adicionar lazy loading de conteúdo.

### 4. Filtragem pela URL com melhoria progressiva

A página recebe e resolve `searchParams` no servidor, normaliza `categoria` e filtra o array estático. Aceitar somente os seis IDs e `todos`; ausência, vazio, desconhecido ou repetição de `categoria` produzem Todos. Essa normalização é de leitura, sem redirecionamento compulsório; os links gerados são canônicos: Todos remove `categoria`, demais opções definem um único valor. Preservar os outros parâmetros, inclusive repetidos, ao gerar cada destino.

`ProjectsCatalog` recebe categoria, resultados e destinos já derivados. `ProjectFilters` apresenta links nativos via `Link` com `scroll={false}`, navegação por push e chaves estáveis; ativação preserva o controle focado e a posição de rolagem. Não guardar uma segunda categoria em `useState` e não calcular filtros em efeitos. Voltar/avançar e acesso direto derivam a mesma lista da URL.

`ResultsAnnouncement` é a fronteira cliente pequena responsável pela região persistente `aria-live="polite"`, `aria-atomic="true"`, que recebe categoria e contagem do servidor. Incluir o nome da categoria no anúncio, por exemplo “Piscinas: 1 projeto encontrado”, para que uma troca entre categorias com contagens iguais também altere o texto anunciado. Não remontar o catálogo inteiro com uma key de categoria. Se a navegação causar perda de foco, corrigir na fronteira local dos filtros e verificar no navegador; não mover foco para heading/lista ou elevar `use client` à página. Sem JavaScript, cada href faz navegação documental para HTML já filtrado; manutenção de foco e anúncio incremental aplicam-se à navegação aprimorada.

Estado vazio: “Nenhum projeto encontrado nesta categoria.” e link “Ver todos”. Embora a coleção inicial cubra todas as categorias, exercitar vazio com fixture reduzida/coleção vazia, sem alterar os dados editoriais para forçar o caso. Formatar “1 projeto encontrado” e “N projetos encontrados”. Não adicionar estados de API, busca ou paginação.

Alternativas descartadas: filtro apenas em memória perde compartilhamento/histórico; filtrar somente após hidratação entrega HTML inicial incorreto para links compartilhados. Aceita-se renderização por requisição nessa rota para atender SSR por categoria; não prometer exportação estática integral.

### 5. Evoluções pequenas do Design System e estados verdadeiros

| Componente | API proposta | Defaults, estados e compatibilidade |
| --- | --- | --- |
| `ProjectCard` | `layout?: "stacked" \| "split"`; tornar `ProjectCardData.href` opcional | Default stacked; com href mantém um único link, foco e Enter. Sem href renderiza conteúdo informativo e “Detalhes em breve”, sem tab stop, affordance “Ver detalhes”, cursor ou hover de ação |
| `ContactBanner` | `description?: string` | Ausente preserva Home; presente acrescenta `SupportingCopy` associado à mensagem; ações continuam usando os contratos atuais |
| `SiteFooter` / grupo | `currentPath?: string` repassado ao grupo | Default sem destaque; comparar caminhos de página para `aria-current="page"`, independente de query |
| `FooterLink` | `icon?: LineIconName` | Preencher apenas no grupo de contato; ícone decorativo; links de navegação sem ícones |
| `LineIcon` | Adicionar `utensils`, `waves`, `plant`, `building` | Reusar `home`, `leaf`, `arrowRight`, `mail`, `pin`; manter currentColor e semântica atuais |

Não duplicar anatomia dos cards entre os ramos interativo/informativo. Na variante split, usar seta horizontal do DS; preservar apresentação padrão da Home. Usar `media.sizes` adequado ao catálogo e não substituir as medidas do carrossel. Ornamentos continuam sem interação e ocultos de leitores de tela.

Não há rotas de detalhe: iniciar os seis cards sem href. Essa é uma divergência deliberada da affordance do print até existirem destinos; não redirecionar “Ver detalhes” para contato. A extensão opcional de href é retrocompatível com os cards da Home, que continuam recebendo seus destinos.

O banner usa o WhatsApp global somente se configurado, com rótulo “Fale no WhatsApp”; no estado atual usa `siteContent.contact` e “Fale com a Sobreiro”. A ação “Agende uma conversa” pode solicitar conversa pelo contato existente, sem prometer calendário ou confirmação de horário. Não adicionar telefone de mockup nem substituir ano/crédito legal: reusar os dados globais atuais sem alegar nova validação editorial deles. Registrar confirmação de contatos existentes entre as pendências de conteúdo antes de publicação.

Alternativas descartadas: links `#`, slugs inexistentes e wa.me inventado; também evitar transformar ausência de destino em bloqueio da implementação do catálogo.

### 6. Integração e compatibilidade

Atualizar “Projetos” nos grupos de rodapé e menu em `siteContent`, além de “Ver todos” em `ProjectsSection`, para `/projetos`. Preservar `/#beneficios`, `/#contato` e o CTA do hero da Home que conduz à seção `#projetos`. Em `MobileNavigation`, reconhecer `/projetos` como `activeId="projects"`; query de filtro não altera essa seleção. Passar `currentPath="/projetos"` ao rodapé da nova rota. Não redesenhar nem duplicar o shell, o menu e seus mecanismos de foco.

As mudanças de links são intencionais. O restante da Home e de Sobre, inclusive carrossel, menu, defaults de componentes e contatos existentes, permanece compatível. Atualizar testes que fixavam os destinos antigos e a documentação das APIs afetadas.

### 7. Validação proporcional ao escopo

Jest/Testing Library cobre normalização, geração de URLs, filtro e ordem editorial, SSR inicial filtrado, vazio, semântica dos links, ausência de destinos e regressões dos consumidores compartilhados. Testes de navegação do framework não substituem inspeção real: verificar acesso direto, reload, voltar/avançar, foco, anúncio e fallback sem JavaScript no navegador, sem instalar um framework E2E.

Validar 320, 768, 842 e 1440 px, zoom de 200%, teclado e movimento reduzido; considerar 842 px como amostra CSS de verificação, não equivalência garantida à largura CSS do print. Conferir contraste AA de tags/filtros/links, alvos de 44 × 44 px, um h1, catálogo/banner com h2, projetos com h3, skip link e imagens sem corte de assunto. Rodar TypeScript, Jest, lint e build. Documentar propósito, props, variantes, estados, tokens, teclado e leitura assistiva em `docs/DESIGN-SYSTEM.md`.

## Risks / Trade-offs

- [Mapa e documentação defasados] → Reusar APIs observadas no código; não recriar funcionalidades concluídas nem alterar artefatos históricos.
- [Sem detalhes e fotografias finais] → Cards informativos e mídia provisória documentada; conteúdo final substituível sem reestruturar a UI.
- [SSR com query exige renderização por requisição] → Restringir à nova rota, sem backend adicional; verificar saída do build.
- [Foco/anúncio durante navegação] → Preservar identidade dos filtros/live region e validar no navegador com leitor de tela, além de testes de componente.
- [CSS compartilhado afeta o carrossel/banner da Home] → Modificadores por variante, defaults preservados, testes e inspeção das três rotas.
- [Um único frame não define todos os breakpoints] → Priorizar legibilidade e ausência de overflow, documentando diferenças intencionais como menu desktop ausente e cards sem destino.

## Migration Plan

Implementar contratos compartilhados primeiro, depois conteúdo/rota/filtros e integração de links. Concluir documentação e validações antes de disponibilizar a mudança pelo fluxo habitual do projeto. Não há migração de dados, variáveis de ambiente novas ou publicação automática. Para rollback, reverter a mudança em conjunto, restaurando links antigos e componentes consumidores; não remover a rota isoladamente deixando links quebrados.

## Open Questions

Pendências editoriais que não mudam a arquitetura: fotografias definitivas e sua autorização de uso, confirmação dos seis projetos como portfólio real, aprovação das duas revisões de texto e destinos finais de detalhe/WhatsApp/agendamento. Os estados de ausência acima permitem implementar e revisar a página enquanto essas informações não chegam.
