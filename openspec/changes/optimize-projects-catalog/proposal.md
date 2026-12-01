## Why

A inicialização do catálogo abre os arquivos das galerias para obter dimensões e o filtro de Projetos depende do servidor a cada troca. Antecipar a preparação da mídia e tratar as trocas no navegador reduz trabalho antes da futura publicação.

## What Changes

- Gerar no build os metadados de dimensão do catálogo, com erro acionável se uma imagem referenciada estiver ausente ou inválida.
- Renderizar a categoria correta no primeiro acesso e aplicar as trocas seguintes no navegador, mantendo links compartilháveis, histórico e fallback por navegação documental.
- Preservar as regras editoriais e de publicação, os metadados de SEO e o funcionamento local com a origem da requisição.

## Capabilities

### New Capabilities

- `portfolio-media-preparation`: preparo e validação dos metadados de largura e altura antes do build.
- `projects-local-filtering`: troca local de categoria com URLs compartilháveis e primeira resposta renderizada no servidor.

### Modified Capabilities

## Impact

O fluxo de build, o adaptador do catálogo compartilhado por Home e Projetos e os componentes da grade e dos filtros serão afetados. O preparo e a validação local podem ser feitos antes de confirmar domínio e hospedagem.
