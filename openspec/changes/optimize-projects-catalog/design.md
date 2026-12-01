## Context

O catálogo é estático e atende Home, Projetos e os detalhes publicados. `portfolioCatalog.ts` abre os arquivos de mídia na inicialização do módulo. A rota `/projetos` lê a categoria no servidor. O domínio oficial e a conta Cloudflare ainda estão pendentes, e o site local obtém a origem da requisição.

## Goals / Non-Goals

**Goals**

- Executar a validação física da mídia antes da compilação e entregar dimensões prontas à aplicação.
- Tornar locais os cliques comuns dos filtros, com HTML inicial correto e links reais.

**Non-Goals**

- Exportação estática integral, mudanças no SEO de origem, configuração de hospedagem e conversão das imagens ficam fora do escopo.

## Decisions

1. **Gerar um manifesto de dimensões derivado do catálogo.** A etapa Node 24 percorre os caminhos editoriais e produz um índice determinístico por caminho relativo normalizado. Reutilizar a validação dos caminhos e a leitura de dimensões existente onde fizer sentido. O adaptador em execução consome o índice e valida o vínculo entre dados editoriais e metadados como dados, sem depender de `node:fs`. Gerar novamente no build captura a substituição de um arquivo no mesmo caminho e evita manter dimensões à mão. A geração deve preceder os comandos locais que importem o manifesto em um checkout limpo. Documentar como regenerá-lo após editar mídia em uma sessão de desenvolvimento.
2. **Manter a primeira seleção no servidor.** O servidor aplica a normalização atual e entrega ao componente interativo a categoria inicial e uma projeção dos cards com ID de categoria. A projeção exclui galerias e narrativas de detalhe. Hero, rodapé e metadados permanecem em Server Components. A rota continua apta a responder a acessos diretos enquanto o fallback de origem consulta a requisição.
3. **Sincronizar o filtro com o histórico nativo.** Fornecer âncoras com destinos reais e interceptar somente a ativação comum para a mesma página. Deixar passar cliques modificados, nova aba e navegação documental. Usar `history.pushState` e sincronizar a seleção com a query usando a integração do App Router documentada na versão instalada, com limite de Suspense se aplicável. Derivar os destinos da URL atual para preservar valores repetidos. Evitar prefetch dos destinos de filtro e manter o anúncio de resultados montado. Validar o caminho de Voltar e Avançar e a convivência com a transição global de rotas.

## Risks / Trade-offs

- Manifesto obsoleto no desenvolvimento → regenerar antes de iniciar o servidor e documentar a atualização após mudanças no acervo. O build sempre gera seu próprio manifesto.
- Dados extras enviados à grade → limitar o payload aos campos dos cards e à taxonomia. Os detalhes continuam sob demanda pelos links.
- Ainda há custo de renderização no primeiro GET → medir separadamente a abertura inicial e as trocas interativas quando houver uma prévia Cloudflare.

## Migration Plan

Entregar a preparação do catálogo primeiro e a filtragem local depois, em alterações que possam ser revertidas separadamente. Confirmar o funcionamento em um build local com Node 24 e npm 11 sem exigir `NEXT_PUBLIC_SITE_URL`.
