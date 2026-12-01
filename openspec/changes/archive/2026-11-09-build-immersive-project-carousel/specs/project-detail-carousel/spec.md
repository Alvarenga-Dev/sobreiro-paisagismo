## Purpose

Apresentar cada projeto com uma abertura editorial e uma faixa fotográfica navegável que preserve os enquadramentos originais.

## ADDED Requirements

### Requirement: A ficha abre com texto e carrossel

A ficha SHALL mostrar breadcrumb, categoria, título e resumo antes de uma galeria horizontal de ponta a ponta. A capa da ficha SHALL iniciar a sequência, seguida pelas demais imagens distintas na ordem do catálogo.

#### Scenario: A capa também está na galeria do catálogo
- **WHEN** a ficha é renderizada
- **THEN** a capa aparece primeiro uma única vez, com sua descrição acessível

#### Scenario: A ficha só tem a capa
- **WHEN** há uma única imagem distinta
- **THEN** ela permanece disponível, centralizada e sem controles de navegação

### Requirement: O carrossel preserva imagens e formas de navegação

Cada imagem SHALL poder ser vista inteira, sem recorte nem ampliação acima de sua largura original. Quando houver conteúdo além da área visível, o carrossel SHALL oferecer setas sobrepostas e rolagem horizontal por gesto e teclado. A transição SHALL respeitar a preferência por movimento reduzido.

#### Scenario: Usuário avança pelo carrossel
- **WHEN** aciona a seta de avanço
- **THEN** o carrossel avança até a primeira imagem parcialmente visível ou fora da faixa e pode retornar ao início ao alcançar o final

#### Scenario: O carrossel é aberto em uma tela estreita
- **WHEN** a viewport fica menor que o conjunto de imagens
- **THEN** apenas o trilho rola na horizontal e cada imagem ainda cabe inteira na largura disponível
