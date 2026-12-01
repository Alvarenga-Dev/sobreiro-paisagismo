## Context

O catálogo deriva de JSON local validado. A apresentação atual mantém uma matriz por ID e os detalhes já aceitam narrativa, galeria e publicação por slug.

## Goals / Non-Goals

Aplicar um formato de card comum na listagem e completar as duas fichas com o acervo fornecido. O mesmo modelo continua alimentando a Home e as páginas estáticas de detalhe.

## Decisions

- Usar cards empilhados com capa 16:10, alturas equalizadas e ação no rodapé. Usar uma, duas ou três colunas conforme a largura e alternar verde escuro e creme pela ordem dos resultados.
- Renderizar a lista no servidor. Um componente cliente local observa os itens abaixo da dobra e inicia uma transição breve, uma vez por item. Sem suporte à observação, sem JavaScript e em movimento reduzido, o conteúdo é exibido diretamente.
- Usar a mídia do hero do novo residencial também no hero do catálogo, com o título institucional de Projetos.
- Remover a entrada antiga do catálogo público. O slug removido segue a rota 404 existente. Publicar os dois slugs novos com suas galerias e usar descrições de elementos visíveis, sem classificar as imagens como fotos ou renders.
- Usar o mesmo carrossel da Home. O adaptador já aponta destaques publicados para o detalhe.

## Risks / Trade-offs

- Capas recortadas podem perder informação. As galerias mostram os enquadramentos disponíveis em ângulos complementares.
- A narrativa descreve o que as imagens mostram. Informações como local, espécies e execução dependem de confirmação editorial.
