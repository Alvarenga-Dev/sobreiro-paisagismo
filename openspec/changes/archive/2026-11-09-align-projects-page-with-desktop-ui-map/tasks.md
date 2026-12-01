## 1. Fixar contratos e cobertura antes da apresentação

- [x] 1.1 Atualizar `ProjectsPage.test.tsx` para cobrir ordem hero → catálogo → contato, único `h1`, headings relacionados, eyebrows, frases editoriais e ausência de header local duplicado.
- [x] 1.2 Adicionar testes de `ProjectCard` para defaults compatíveis, combinações `direction`/`surface`, ordem DOM invariável e contratos de link único versus card informativo.
- [x] 1.3 Cobrir a tabela de apresentação por ID, garantindo correspondência exata com os oito projetos, padrão xadrez completo e estabilidade das variantes em resultados filtrados.
- [x] 1.4 Adicionar cobertura do banner de Projetos para mídia `approved`, estado `pendingApproval`, fallback sem imagem quebrada e destinos de contato configurados ou indisponíveis.
- [x] 1.5 Preservar os testes existentes de normalização, parâmetros repetidos, anúncio persistente, estado vazio, catálogo e páginas de detalhe como regressão funcional.

## 2. Modelar conteúdo local e apresentação estável

- [x] 2.1 Evoluir `projectsContent.ts` com eyebrow e statement do hero, introdução e nota do catálogo e eyebrow, mensagem, apoio e statement do banner, mantendo textos de projeto fora desse módulo.
- [x] 2.2 Criar o contrato discriminado da mídia do banner com estado publicado inicial `pendingApproval` e ramo `approved` completo para futura troca de conteúdo.
- [x] 2.3 Declarar a tabela readonly de `direction` e `surface` por ID segundo a matriz do UI Map, com validação que rejeite IDs ausentes, duplicados ou desconhecidos.
- [x] 2.4 Revisar `sizes` e pontos focais das capas para a grade de duas colunas sem alterar arquivos, alt texts, copy, publicação ou destinos do catálogo.

## 3. Evoluir o card compartilhado com compatibilidade

- [x] 3.1 Acrescentar a `ProjectCard` as props tipadas `direction` e `surface`, com defaults `mediaFirst` e `dark` e classes ou atributos explícitos para teste e estilo.
- [x] 3.2 Implementar superfície clara/escura e inversão desktop por áreas de grid, mantendo mídia antes do conteúdo no JSX e no empilhamento estreito.
- [x] 3.3 Preservar foco completo, hover somente acionável, contraste, crescimento de texto e affordances verdadeiras de `Ver detalhes` e `Detalhes em breve` em todas as variantes.
- [x] 3.4 Confirmar por testes que os cards da Home e demais consumidores sem novas props mantêm layout, superfície, destino e comportamento anteriores.

## 4. Reestruturar as regiões da página Projetos

- [x] 4.1 Atualizar `ProjectsHero` para compor eyebrow, heading, apoio e statement em grid sobre a mídia existente, remover o divisor de folha e manter overlay e clearance da Navbar.
- [x] 4.2 Reestruturar `ProjectsCatalog` com introdução visível, nota botânica textual/decorativa, status persistente, lista ou estado vazio e aplicação das variantes estáveis por ID.
- [x] 4.3 Ajustar `ProjectFilters` para pills textuais de largura intrínseca com `flex-wrap`, seleção única, foco visível e alvos mínimos, preservando hrefs, ordem e `scroll={false}`.
- [x] 4.4 Implementar a grade de duas colunas no desktop amplo e o fallback de uma coluna/empilhamento por falha de conteúdo, preservando ordem editorial e crescimento vertical.
- [x] 4.5 Criar `ProjectsContactBanner` local com eyebrow, `h2`, apoio, duas ações verdadeiras, statement lateral, mídia aprovada opcional e fallback sólido de alto contraste.
- [x] 4.6 Reorganizar `page.tsx` para manter catálogo em container limitado e faixa de contato full-bleed, sem mover Navbar, rodapé ou filtragem para componentes cliente.

## 5. Consolidar estilos, responsividade e documentação

- [x] 5.1 Aplicar ao hero os gradientes de contraste, tipografia editorial, zonas desktop e fallback estreito sem alturas fixas ou quebras obrigatórias de título.
- [x] 5.2 Aplicar à introdução do catálogo, pills, nota e status os tokens existentes de cor, tipografia, espaço, foco e decoração oculta de tecnologia assistiva.
- [x] 5.3 Refinar grid, metades dos cards, superfícies e recortes no breakpoint candidato de `68.75rem`, movendo para `75rem` somente se a validação de conteúdo ou zoom demonstrar colisão.
- [x] 5.4 Estilizar a faixa full-bleed para os estados com e sem fotografia, garantindo contraste independente do crop e reposicionando ou omitindo apenas o statement complementar quando necessário.
- [x] 5.5 Auditar 320 px, pontos intermediários, 200% de texto, safe areas e `prefers-reduced-motion`, corrigindo overflow, sobreposição, alvos menores que 44 px e transições não essenciais.
- [x] 5.6 Atualizar `docs/DESIGN-SYSTEM.md` com as variantes do card, composição local de Projetos, propriedade das fontes, estados do banner, responsividade, semântica e movimento.

## 6. Validar a mudança e as regressões

- [x] 6.1 Executar `npx tsc --noEmit` e corrigir erros introduzidos pela mudança.
- [x] 6.2 Executar a suíte Jest completa e corrigir regressões causadas pela implementação.
- [x] 6.3 Executar `npm run lint`, distinguindo qualquer ressalva preexistente de falhas novas, e corrigir todas as falhas causadas pela mudança.
- [x] 6.4 Executar `npm run build` e confirmar a geração de `/projetos`, filtros e detalhes sem erro.
- [x] 6.5 Inspecionar visualmente `/projetos` em 320, 640, 1024 e 1440 pixels CSS, no ponto de colisão do grid e com texto a 200%, verificando padrão xadrez, crops, contraste e ausência de overflow.
- [x] 6.6 Validar por teclado e tecnologia assistiva skip link, headings, filtro atual, anúncio de resultados, links únicos, estado vazio, contato e rodapé, incluindo movimento reduzido e funcionamento sem JavaScript.
- [x] 6.7 Revisar `/`, `/sobre`, um detalhe publicado e o histórico voltar/avançar para confirmar que Navbar, Home, `ContactBanner`, rodapé, catálogo e transição de rota não regrediram.
- [x] 6.8 Executar `openspec validate align-projects-page-with-desktop-ui-map --strict` e manter todos os artefatos e checkboxes coerentes com a implementação final.
