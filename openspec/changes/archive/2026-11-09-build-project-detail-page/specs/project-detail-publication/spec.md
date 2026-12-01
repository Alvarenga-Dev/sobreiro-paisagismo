## Purpose

Controlar de forma explícita quais registros do catálogo possuem detalhe público e garantir URLs, metadados, links e falhas previsíveis sem expor conteúdo editorial pendente.

## ADDED Requirements

### Requirement: Publicação do detalhe é explícita

Cada projeto MUST declarar um estado específico de publicação do detalhe. Somente o estado `published` SHALL habilitar URL pública e link no catálogo; qualquer outro estado ou ausência inválida MUST manter o detalhe indisponível. O sistema MUST NOT inferir publicação a partir do texto livre de `status`, da quantidade de imagens ou da presença de conteúdo opcional.

#### Scenario: Projeto aprovado
- **WHEN** um registro válido declara o detalhe como `published`
- **THEN** o projeto é elegível para URL pública, geração de metadados e link “Ver detalhes” no catálogo

#### Scenario: Projeto em rascunho
- **WHEN** um registro declara o detalhe como `draft`
- **THEN** o card continua informativo com “Detalhes em breve” e nenhuma URL pública do projeto é gerada

#### Scenario: Registro sem estado válido
- **WHEN** o catálogo omite o estado de publicação ou fornece um valor desconhecido
- **THEN** a validação falha de forma determinística e identifica o projeto e o campo inválido antes da publicação do site

### Requirement: Slug deriva da identidade estável do catálogo

A URL pública MUST usar `/projetos/{id}` com o `id` único do projeto como slug. O lookup MUST realizar correspondência exata e MUST retornar somente registros publicados. Alterações futuras de um slug já publicado MUST preservar a URL anterior por redirecionamento explícito antes da remoção.

#### Scenario: Slug publicado conhecido
- **WHEN** uma pessoa solicita o `id` exato de um projeto publicado
- **THEN** a página usa título, resumo e mídias desse mesmo registro, sem procurar por título ou categoria

#### Scenario: Slug desconhecido
- **WHEN** uma pessoa solicita um slug que não corresponde a nenhum registro
- **THEN** o site responde com estado 404 coerente e oferece caminho de retorno para `/projetos`

#### Scenario: Slug de projeto em rascunho
- **WHEN** uma pessoa tenta abrir diretamente o `id` de um projeto cujo detalhe está em `draft`
- **THEN** o site responde como conteúdo não encontrado sem revelar dados editoriais adicionais nem distinguir o motivo da indisponibilidade

### Requirement: Geração de páginas inclui somente projetos publicados

Os parâmetros gerados no build MUST conter exatamente os slugs de projetos publicados e válidos. A renderização MUST consultar novamente a elegibilidade do registro, de modo que paths não aprovados não sejam materializados por entrada manual.

#### Scenario: Catálogo com estados mistos
- **WHEN** o catálogo contém projetos `published` e `draft`
- **THEN** a lista de parâmetros estáticos contém todos e somente os IDs `published`, sem duplicatas e na ordem estável do catálogo

#### Scenario: Nenhum projeto publicado
- **WHEN** todos os projetos permanecem em `draft`
- **THEN** o build conclui sem gerar páginas de detalhe e `/projetos` continua disponível com cards informativos

### Requirement: Metadados usam conteúdo aprovado do projeto

Cada detalhe publicado MUST gerar título e descrição a partir do título e do `summary` do próprio registro. Um slug inexistente ou em rascunho MUST NOT produzir metadados que afirmem a existência do projeto. Imagem Open Graph, dados estruturados, autoria, cliente, endereço ou condição de obra executada MUST NOT ser inferidos sem campos aprovados para esse uso.

#### Scenario: Metadados de projeto publicado
- **WHEN** metadados são solicitados para um slug publicado
- **THEN** o título identifica o projeto e a Sobreiro e a descrição corresponde ao seu `summary`

#### Scenario: Metadados de projeto indisponível
- **WHEN** metadados são solicitados para slug desconhecido ou em rascunho
- **THEN** a resolução segue o estado não encontrado e não expõe título, resumo ou mídia do registro

### Requirement: Conteúdo opcional é validado contra o catálogo

Uma mídia específica de hero, quando cadastrada, MUST referenciar exatamente um arquivo já pertencente a `images`; na ausência dela, `cover` MUST ser o fallback. Frase editorial, quando presente, MUST ser texto não vazio. Cada solução MUST possuir ID único no projeto, ícone suportado, título e descrição não vazios. Dados opcionais inválidos MUST falhar antes do build, enquanto a ausência desses dados MUST continuar válida para um projeto publicado.

#### Scenario: Hero editorial válido
- **WHEN** um projeto publicado referencia em seu detalhe um arquivo existente na própria galeria
- **THEN** essa mídia é usada no hero e nenhuma cópia de arquivo ou registro de imagem é criada

#### Scenario: Hero editorial ausente
- **WHEN** um projeto publicado não informa mídia específica para o hero
- **THEN** a capa validada do projeto é usada como fallback

#### Scenario: Referência de hero externa à galeria
- **WHEN** o detalhe referencia um arquivo que não pertence a `images` do projeto
- **THEN** a validação falha identificando o projeto e a referência inválida

#### Scenario: Soluções inválidas
- **WHEN** duas soluções repetem ID ou uma solução possui campo obrigatório vazio ou ícone desconhecido
- **THEN** a validação falha de forma determinística antes de gerar a página

### Requirement: Cards refletem a elegibilidade sem múltiplas ações

O card de um projeto publicado MUST possuir um único destino para sua URL de detalhe e apresentar “Ver detalhes”. Um card em rascunho MUST permanecer sem link e apresentar “Detalhes em breve”. A ativação do link MUST preservar a semântica de um único card clicável, sem aninhar controles.

#### Scenario: Card publicado
- **WHEN** `/projetos` renderiza um projeto com detalhe publicado
- **THEN** seu card possui exatamente um link acessível para `/projetos/{id}` e não mantém o texto de indisponibilidade

#### Scenario: Card em rascunho
- **WHEN** `/projetos` renderiza um projeto em rascunho
- **THEN** título, resumo e capa continuam visíveis, mas o card não possui destino e informa “Detalhes em breve”

### Requirement: Despublicação é segura e reversível

Alterar um projeto de `published` para `draft` MUST remover seu path gerado e seu link no catálogo na mesma versão. A URL anterior MUST passar a responder 404 sem afetar os demais projetos nem remover seus ativos do catálogo.

#### Scenario: Projeto é despublicado
- **WHEN** um registro anteriormente publicado passa para `draft` e o site é reconstruído
- **THEN** seu card perde o link, sua URL responde 404 e os outros projetos preservam suas páginas e ordem
