## 1. Contratos compartilhados e conteúdo

- [x] 1.1 Revisar `design.md`, as duas specs desta mudança e a base atual; aplicar as skills `frontend-design` e `design-system` nas extensões, sem recriar shell ou menu já existentes.
- [x] 1.2 Estender `ProjectCard` com `layout` stacked/split, href opcional, conteúdo informativo sem destino e seta horizontal na variante split; preservar defaults e um único link nos cards com destino.
- [x] 1.3 Acrescentar `description?` ao `ContactBanner` e preservar sua renderização quando a descrição estiver ausente.
- [x] 1.4 Estender rodapé/grupo com página atual e ícones opcionais nos contatos; adicionar a `LineIcon` somente os desenhos de categoria ausentes.
- [x] 1.5 Criar `projectsContent.ts` com tipos imutáveis, sete filtros, seis projetos em ordem editorial, hero e banner; registrar revisões de texto, mídia provisória, origem/alt/recorte e destinos ausentes conforme o design.

## 2. Rota e composição responsiva

- [x] 2.1 Criar `/projetos` como Server Component com metadados pt-BR, shell fullBleed, header floating sem CTA e rodapé global identificado pela rota.
- [x] 2.2 Implementar `ProjectsHero` local com título e apoio do mapa, fotografia/fallback, divisor e folha decorativos, espaço seguro sob o header e carregamento prioritário somente da imagem inicial.
- [x] 2.3 Implementar `ProjectsCatalog` com heading h2, lista semântica, cards compartilhados, eixo comum de conteúdo e layout split próximo de 42/58 que empilha em mobile.
- [x] 2.4 Implementar filtros com quebra integral de rótulos, ícones decorativos, estados selected/hover/active/focus, navegação nomeada, seleção além da cor e alvos mínimos de 44 × 44 px.
- [x] 2.5 Integrar banner com descrição, CTA de WhatsApp condicionado à configuração e fallback no contato global; manter ação de conversa coerente e dados legais atuais.
- [x] 2.6 Acrescentar CSS escopado da rota e modificadores dos componentes em `globals.css`, reutilizando tokens e respeitando contraste, tamanhos de leitura, conteúdo longo e movimento reduzido.

## 3. Filtros, URL e acessibilidade dinâmica

- [x] 3.1 Implementar normalização pura de categoria, incluindo ausente, todos, vazio, desconhecido e parâmetro repetido; filtrar por ID estável preservando ordem editorial.
- [x] 3.2 Gerar destinos que alterem somente `categoria`, preservem outros parâmetros inclusive repetidos e removam a categoria em Todos/Ver todos.
- [x] 3.3 Resolver os parâmetros da requisição na página e entregar seleção e resultados corretos no HTML inicial, inclusive sem JavaScript.
- [x] 3.4 Conectar os filtros com links de navegação por histórico e sem retorno ao topo; manter foco/identidade dos controles, sem duplicar a categoria em estado local.
- [x] 3.5 Implementar região persistente de anúncio com categoria e contagem, singular/plural e atualização mesmo entre categorias com quantidades iguais.
- [x] 3.6 Implementar estado vazio visível e recuperação “Ver todos” para coleção reduzida ou vazia, preservando filtros, heading e banner.

## 4. Navegação global e descoberta

- [x] 4.1 Atualizar “Projetos” no menu e nos rodapés e “Ver todos” em `ProjectsSection` para `/projetos`; preservar o CTA do hero que leva à seção da Home e as demais âncoras.
- [x] 4.2 Ajustar a identificação de página atual em `MobileNavigation` para `/projetos`, inclusive com query, sem alterar breakpoint, abertura, fechamento ou gerenciamento de foco.
- [x] 4.3 Exibir “Projetos” como página atual no rodapé da rota e preencher ícones somente nos contatos existentes, sem dados do mockup.

## 5. Testes de comportamento e regressão

- [x] 5.1 Consultar a seção 12 de `docs/CODING-PATTERNS.md` e a skill `javascript-typescript-jest`; usar a infraestrutura Jest/Testing Library já instalada.
- [x] 5.2 Testar normalização e URLs: valores válidos, todos, ausente, vazio, inválido, repetido, preservação de outros parâmetros e remoção de categoria.
- [x] 5.3 Testar a coleção completa e cada categoria, múltiplos resultados em ordem, vazio e recuperação com fixtures, sem modificar o catálogo editorial para provocar vazio.
- [x] 5.4 Testar composição/HTML inicial da rota filtrada, metadados, headings, landmarks, semântica de seleção, rótulos, anúncio singular/plural e troca entre contagens iguais.
- [x] 5.5 Testar cards com e sem destino, um único link, banner com/sem descrição e CTA com WhatsApp configurado ou fallback; verificar APIs anteriores dos consumidores.
- [x] 5.6 Atualizar testes de Home, Sobre e navegação afetados pelos novos destinos; cobrir página atual no menu/rodapé e preservar comportamento do carrossel e do menu existente.

## 6. Verificação integrada e documentação

- [x] 6.1 Consultar a skill `web-design-guidelines` para a revisão final de acessibilidade e registrar os resultados pertinentes ao escopo.
- [ ] 6.2 Verificar no navegador acesso direto, reload, troca de filtros, nova aba, voltar/avançar, foco, scroll, anúncio com leitor de tela e navegação sem JavaScript; não tratar mocks do roteador como prova desses comportamentos.
- [ ] 6.3 Inspecionar Projetos em 320, 768, 842 e 1440 px, zoom de 200%, imagens ausentes, teclado e movimento reduzido; revisar Home e Sobre após as extensões compartilhadas e registrar diferenças intencionais frente ao mapa.
- [x] 6.4 Executar `npx tsc --noEmit`, `npm test -- --runInBand`, `npm run lint` e `npm run build`; resolver regressões e registrar o modo de renderização de `/projetos` no build.
- [x] 6.5 Documentar em `docs/DESIGN-SYSTEM.md` props, defaults, variantes, estados, tokens e acessibilidade das APIs alteradas; registrar fontes e pendências editoriais de Projetos sem editar o UI map original.
- [x] 6.6 Conferir cobertura dos requisitos das duas specs, executar `openspec validate build-projects-page --strict` e registrar validações e limitações restantes para revisão da implementação.
