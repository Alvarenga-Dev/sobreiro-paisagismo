## Purpose

Disponibilizar o portfólio real da Sobreiro Paisagismo como uma fonte editorial única para a página de projetos, seus filtros e as futuras galerias de detalhe.

## ADDED Requirements

### Requirement: Página de projetos usa o catálogo real

A página de projetos MUST renderizar seus cards a partir dos projetos presentes no catálogo editorial do portfólio, sem usar as referências provisórias do Unsplash ou títulos fictícios como conteúdo publicado.

#### Scenario: Catálogo completo sem filtro

- **WHEN** uma pessoa acessa `/projetos` sem categoria selecionada
- **THEN** a página exibe todos os projetos publicados no catálogo, com título, resumo, tipo de trabalho e imagem principal correspondentes ao mesmo registro

#### Scenario: Projeto do catálogo é atualizado

- **WHEN** título, resumo, categoria ou capa de um projeto é alterado no catálogo
- **THEN** o card correspondente na página de projetos reflete a alteração sem manter uma cópia editorial divergente no conteúdo da rota

### Requirement: Cada projeto possui capa e galeria preparada

Cada projeto publicado MUST usar seu campo `cover` como imagem principal do card e MUST preservar as demais entradas de `images` como imagens disponíveis para a futura página de detalhes, sem exigir que a rota de detalhes exista nesta mudança.

#### Scenario: Card usa a capa definida

- **WHEN** um projeto possui uma imagem `cover` válida
- **THEN** o card usa essa imagem, seu texto alternativo e seu caminho local, e não escolhe outra imagem por posição ou aleatoriedade

#### Scenario: Galeria é preservada

- **WHEN** um projeto possui uma ou mais imagens adicionais no catálogo
- **THEN** os dados dessas imagens permanecem acessíveis ao modelo de projeto para consumo posterior pela página de detalhes

### Requirement: Filtros representam os tipos de trabalho do catálogo

Os filtros da página MUST ser derivados da taxonomia editorial do catálogo, usar identificadores estáveis na URL e manter uma opção para exibir todos os projetos.

#### Scenario: Filtro por tipo de trabalho

- **WHEN** uma pessoa seleciona um tipo de trabalho
- **THEN** a URL contém o identificador da categoria e a lista exibe somente os projetos daquela categoria

#### Scenario: Categoria desconhecida

- **WHEN** a URL contém uma categoria inexistente ou inválida
- **THEN** a página trata o valor como "todos", exibe o catálogo completo e não quebra a renderização

### Requirement: Ativos e alternativas textuais são válidos

Cada imagem usada em um card MUST resolver para um ativo local existente, possuir texto alternativo não vazio e manter metadados suficientes para o componente de imagem preservar proporção, recorte responsivo e carregamento apropriado.

#### Scenario: Card com metadados válidos

- **WHEN** um projeto é transformado em card
- **THEN** a mídia fornece `src`, `alt`, dimensões ou proporção conhecida e `sizes` compatível com o layout do card

#### Scenario: Registro inválido

- **WHEN** uma capa ou imagem de card não existe, não possui alternativa textual ou não pode ser resolvida
- **THEN** a validação do catálogo falha de forma determinística antes da publicação, identificando o projeto e o campo inválido
