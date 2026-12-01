## 1. Conteúdo e propriedade dos dados

- [x] 1.1 Registrar a saída atual da Home em testes de regressão para cabeçalho, rodapé, contatos e links antes de mover qualquer conteúdo compartilhado.
- [x] 1.2 Criar `app/_content/siteContent.ts` com os dados realmente globais e atualizar a Home para consumi-los sem alterar seu conteúdo ou comportamento observável.
- [x] 1.3 Definir em `app/sobre/aboutContent.ts` contratos readonly e tipados para hero, mídias, valores, perfil, credenciais e métodos de contato, incluindo uma união discriminada entre contato configurado e indisponível.
- [x] 1.4 Preencher o conteúdo da página somente com dados aprovados; para biografia, registro, assinatura, mídia ou destino ainda pendente, configurar fallback neutro/omissão e registrar claramente o ponto de substituição.

## 2. Extensões compatíveis do sistema compartilhado

- [x] 2.1 Adicionar ao `SiteFrame` uma variante tipada full-bleed, mantendo a apresentação insetada atual como padrão e cobrindo ambas em teste.
- [x] 2.2 Adicionar ao `SiteHeader` a apresentação flutuante e a opção tipada de omitir o CTA, preservando marca e `MenuTrigger` fechado/desabilitado sem implementar painel, navegação expandida, foco preso ou animação de menu.
- [x] 2.3 Estender `LineIcon` somente com os ícones efetivamente selecionados para valores, credenciais e contatos, mantendo `currentColor`, caixa estável e contrato acessível.
- [x] 2.4 Reutilizar o contrato atual do `SiteFooter`; somente se o conteúdo aprovado não couber nele, adicionar suporte opcional e compatível a ícones ou a um grupo de contato, com testes para o padrão anterior.

## 3. Estrutura e seções da rota Sobre

- [x] 3.1 Criar `app/sobre/page.tsx` como Server Component, exportar metadados estáticos em português do Brasil e compor shell, cinco regiões na ordem especificada e rodapé global.
- [x] 3.2 Implementar `AboutHero` local com cabeçalho flutuante, breadcrumb semântico `Início > Sobre`, único `h1`, introdução, fotografia substituível, overlay robusto e ornamento decorativo.
- [x] 3.3 Implementar `EssenceSection` com mídia informativa, dois parágrafos editoriais e lista de quatro valores composta por `CardSurface`, `LineIcon` e tipografia compartilhada.
- [x] 3.4 Implementar `FounderSection` com introdução, identidade legível, registro opcional, retrato informativo e lista textual de quatro credenciais, sem depender de assinatura ou ícones para transmitir informação.
- [x] 3.5 Implementar `ContactMethodsSection` com três métodos equivalentes e cards que renderizem um único link nativo quando configurados ou uma superfície claramente informativa e não focável quando indisponíveis.
- [x] 3.6 Relacionar cada seção ao respectivo `h2` por `aria-labelledby`, preservar ordem de leitura no DOM e manter ornamentos e ícones repetitivos fora da árvore de acessibilidade.

## 4. Direção visual, mídia e responsividade

- [x] 4.1 Auditar os tokens existentes e adicionar somente aliases funcionais necessários à página, sem duplicar a paleta forest/ivory/olive nem introduzir valores arbitrários repetidos.
- [x] 4.2 Implementar em CSS nativo a sequência full-bleed hero escuro/fotográfico → essência clara → perfil escuro → contato claro → rodapé escuro, com conteúdo interno limitado e a assimetria editorial definida no design.
- [x] 4.3 Configurar imagens com dimensões estáveis, `sizes`, `aspect-ratio`, fallback de superfície, texto alternativo e posição de recorte por mídia, protegendo rosto e foco arquitetônico ou botânico.
- [x] 4.4 Implementar o layout de 320 px com regiões empilhadas, valores e contatos em uma coluna e alvos preservados; expandir por falha de conteúdo para 2 × 2 e até três colunas em tablet/referência ampla.
- [x] 4.5 Validar que desktop largo aumenta gutters dentro de `--width-content`, que nenhuma seção usa altura fixa, que não há overflow horizontal e que a regra global de movimento reduzido continua eficaz.

## 5. Testes de comportamento e regressão

- [x] 5.1 Testar a composição da página, metadados, ordem das regiões, único `h1`, títulos de seção, breadcrumb e conteúdo dos quatro valores e quatro credenciais por consultas semânticas.
- [x] 5.2 Testar os estados configurado e indisponível dos métodos de contato, garantindo um único link acessível quando houver destino e ausência de foco/URL fabricada quando não houver.
- [x] 5.3 Testar a variante flutuante do cabeçalho e comprovar que o gatilho permanece desabilitado e que nenhum conteúdo ou comportamento de menu foi adicionado.
- [x] 5.4 Executar os testes da Home e dos componentes compartilhados e corrigir qualquer regressão de conteúdo, defaults, landmarks, rodapé ou interações existentes.

## 6. Documentação e validação final

- [x] 6.1 Atualizar `docs/DESIGN-SYSTEM.md` com as variantes compartilhadas, novos ícones, propriedade dos componentes da rota, estados de contato, responsividade, teclado e leitores de tela.
- [x] 6.2 Conferir a implementação contra cada região e restrição de `docs/UI-MAP-SOBRE.md`, documentando ativos, conteúdos e destinos ainda provisórios sem apresentar o print como medida pixel-perfect.
- [x] 6.3 Executar `npx tsc --noEmit`, a suíte Jest e `npm run lint`; corrigir todas as falhas causadas pela mudança.
- [x] 6.4 Executar `npm run build` e corrigir erros de App Router, metadados, tipos, imagens ou fronteiras cliente/servidor.
- [x] 6.5 Inspecionar visualmente a página em 320, 640 e 896 CSS pixels, na largura de referência disponível e em desktop largo; corrigir hierarquia, espaçamento, recortes e overflow.
- [x] 6.6 Auditar teclado, ordem de foco, alvos mínimos de 44 × 44 pixels, contraste WCAG 2.2 AA, alternativas de imagem, semântica e `prefers-reduced-motion`, corrigindo todas as divergências do escopo.
