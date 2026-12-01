## 1. Catálogos e ativos públicos

- [x] 1.1 Criar `images/portfolio/home-catalog.json` com exatamente três referências únicas e ordenadas para `residencia-piscina-area-gourmet`, `coffee-comfort` e `jardim-vertical-residencial`.
- [x] 1.2 Definir e documentar o schema mínimo dos dois catálogos, incluindo IDs, categorias, capas, imagens, textos alternativos e status editorial.
- [x] 1.3 Disponibilizar os 59 ativos em uma única localização pública resolvível pelo Next.js, preservando os nomes e agrupamentos do portfólio e evitando duas fontes editáveis sem documentação.
- [x] 1.4 Enriquecer os metadados necessários para os cards com dimensões/proporções, `sizes` e recortes, sem alterar o conteúdo visual das imagens.
- [x] 1.5 Validar que todas as capas, imagens de galeria e referências do catálogo da Home existem e que não há IDs duplicados ou órfãos.

## 2. Adaptador tipado do portfólio

- [x] 2.1 Criar o módulo de conteúdo que importe os catálogos JSON e exponha tipos explícitos para categorias, projetos, imagens e destaques da Home.
- [x] 2.2 Implementar a resolução de caminhos relativos do catálogo para URLs públicas de imagem e a conversão de um projeto para o contrato de `ProjectCardData`.
- [x] 2.3 Implementar a lista achatada de projetos e a resolução de destaques por `projectId`, preservando a ordem editorial definida nos JSONs.
- [x] 2.4 Implementar validação determinística para categoria, ID, capa, imagem, `alt`, dimensão/proporção e referência inexistente, com mensagens que identifiquem o registro inválido.
- [x] 2.5 Adicionar testes unitários do adaptador para catálogo válido, referência duplicada, referência inexistente, capa ausente e alternativa textual vazia.

## 3. Integração da página de projetos

- [x] 3.1 Substituir os seis projetos provisórios de `app/projetos/projectsContent.ts` pela lista derivada de `images/portfolio/catalog.json`.
- [x] 3.2 Derivar os filtros exibidos e seus slugs da taxonomia do catálogo, mantendo `todos`, normalização de categoria inválida e preservação dos demais parâmetros da URL.
- [x] 3.3 Atualizar `ProjectsPage`, `ProjectsCatalog` e os tipos intermediários para consumir os projetos reais sem duplicar título, resumo, categoria ou mídia.
- [x] 3.4 Adaptar o card para usar capas locais, metadados responsivos e comportamento de destino honesto enquanto a rota individual de detalhes não existir.
- [x] 3.5 Atualizar a descrição e os textos editoriais da página para refletir os tipos de trabalho reais, incluindo a separação de conceitos e renders.
- [x] 3.6 Atualizar os testes de filtros e da página para cobrir a quantidade real de projetos, categorias derivadas, URLs, estado vazio, `alt` e ausência de URLs de detalhe inventadas.

## 4. Integração dos destaques da Home

- [x] 4.1 Substituir o array provisório `homeContent.projects` pelo resultado ordenado do catálogo da Home resolvido contra o catálogo completo.
- [x] 4.2 Garantir que a Home renderize exatamente três cards com as capas oficiais, títulos, categorias, resumos e textos alternativos dos projetos selecionados.
- [x] 4.3 Preservar o carrossel progressivo, a ordem editorial no fallback sem JavaScript, a navegação por teclado e a ação "Ver todos" para `/projetos`.
- [x] 4.4 Atualizar os testes da Home e do carrossel para verificar os três IDs selecionados, a ordem, as capas locais e a ausência de dados Unsplash nos cards.

## 5. Documentação e validação final

- [x] 5.1 Atualizar `images/portfolio/README.md` e `docs/PROJECTS-CONTENT.md` com a fonte dos catálogos, localização pública dos ativos, seleção da Home e pendências editoriais.
- [x] 5.2 Executar `npx tsc --noEmit`, `npm test`, `npm run lint` e `npm run build`, corrigindo falhas causadas pela integração.
- [x] 5.3 Validar visualmente `/projetos` e a Home em mobile, tablet e desktop, conferindo recortes, carregamento local, ordem dos cards e ausência de overflow.
- [x] 5.4 Auditar teclado, foco, nomes acessíveis, textos alternativos, proporção das imagens e comportamento com `prefers-reduced-motion`.
