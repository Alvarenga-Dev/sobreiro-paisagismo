## Purpose

Preparar as dimensões da mídia editorial antes da compilação para que o site consiga renderizar o portfólio sem consultar os arquivos de imagem durante a execução.

## ADDED Requirements

### Requirement: Preparação das dimensões no build
O build SHALL gerar dimensões positivas para todas as imagens referenciadas no catálogo editorial a partir dos arquivos reais e SHALL falhar com o campo e o caminho afetados quando uma referência estiver ausente, for inválida ou não tiver dimensões legíveis.

#### Scenario: Build a partir de checkout limpo
- **WHEN** o build é executado em um checkout limpo com mídia válida
- **THEN** as dimensões são geradas sem preparação manual nem configuração de um domínio

#### Scenario: Imagem substituída no mesmo caminho
- **WHEN** um arquivo referenciado é substituído por outro com dimensões diferentes e o build é executado novamente
- **THEN** o resultado contém as dimensões do novo arquivo

#### Scenario: Referência inválida
- **WHEN** o catálogo referencia um arquivo ausente ou com dimensões ilegíveis
- **THEN** o build falha e identifica a referência afetada

### Requirement: Catálogo utilizável sem acesso aos arquivos de mídia
A aplicação SHALL carregar o catálogo e seus metadados sem abrir arquivos de imagem nem verificar sua existência no sistema de arquivos em execução. Os dados preparados SHALL preservar as URLs da mídia, as alternativas textuais, os recortes, a ordem editorial e os critérios de publicação.

#### Scenario: Catálogo carregado em produção
- **WHEN** Home, Projetos ou um detalhe publicado monta seu conteúdo
- **THEN** a página usa as dimensões preparadas no build e mantém a mídia e as regras editoriais previstas pelo catálogo
