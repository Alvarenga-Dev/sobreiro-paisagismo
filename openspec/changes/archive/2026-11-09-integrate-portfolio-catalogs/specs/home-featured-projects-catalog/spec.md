## Purpose

Selecionar e ordenar três projetos reais para a seção de destaques da Home, mantendo uma curadoria pequena, editável e vinculada ao catálogo completo sem duplicar as galerias.

## ADDED Requirements

### Requirement: Catálogo da Home contém exatamente três destaques

O catálogo editorial da Home MUST conter exatamente três referências únicas a projetos existentes no catálogo completo, cada uma com uma posição de exibição estável.

#### Scenario: Seleção inicial da Home

- **WHEN** o catálogo da Home é carregado
- **THEN** ele resolve três projetos distintos e ordenados: residência com piscina e área gourmet, Coffee Comfort e jardim vertical residencial

#### Scenario: Referência duplicada ou inexistente

- **WHEN** o catálogo da Home contém um `projectId` duplicado ou que não existe no catálogo completo
- **THEN** a validação falha antes da renderização publicada e identifica a referência inválida

### Requirement: Home usa as capas do catálogo completo

Os três cards da Home MUST usar os dados editoriais e a imagem `cover` dos projetos referenciados no catálogo completo, permitindo apenas ajustes editoriais específicos da Home quando previstos pelo contrato.

#### Scenario: Destaques renderizados

- **WHEN** a Home é renderizada
- **THEN** sua seção de projetos mostra exatamente três cards com título, categoria, resumo, texto alternativo e capa derivados dos projetos selecionados

#### Scenario: Capa alterada no portfólio

- **WHEN** a capa de um projeto destacado é alterada no catálogo completo
- **THEN** o card correspondente da Home passa a usar a nova capa sem exigir alteração duplicada no catálogo da Home

### Requirement: Ordem editorial é respeitada

A seção de projetos da Home MUST exibir os destaques na ordem definida pelo catálogo da Home em todos os tamanhos de tela e no fallback sem JavaScript.

#### Scenario: Ordem no carrossel

- **WHEN** uma pessoa acessa a Home com JavaScript habilitado ou desabilitado
- **THEN** os três projetos aparecem na mesma ordem editorial, e todos permanecem alcançáveis por rolagem ou navegação por teclado

### Requirement: Destaques não prometem detalhes inexistentes

Os cards da Home MUST manter o comportamento de destino coerente com as rotas disponíveis e não podem anunciar uma página de detalhes que ainda não foi implementada.

#### Scenario: Rota de detalhes ausente

- **WHEN** não existe rota individual para o projeto
- **THEN** o card permanece informativo ou direciona para `/projetos`, enquanto a ação "Ver todos" continua levando ao catálogo completo
