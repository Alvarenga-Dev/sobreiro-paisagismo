## Purpose

Permitir explorar o catálogo por categoria com URLs compartilháveis e resultados acessíveis, mantendo consistência entre navegação, histórico e conteúdo inicial da página.

## ADDED Requirements

### Requirement: Categorias e seleção única
O catálogo SHALL oferecer, nesta ordem, Todos, Residenciais, Áreas Externas, Áreas Gourmet, Piscinas, Varandas e Comerciais. Os IDs correspondentes SHALL ser `todos`, `residencial`, `areas-externas`, `area-gourmet`, `piscinas`, `varandas` e `comerciais`. Exatamente uma opção SHALL estar selecionada, com diferenciação visual além da cor e `aria-current="true"` no link do filtro, dentro de navegação nomeada “Categorias de projetos”. Filtros não SHALL usar semântica de abas.

#### Scenario: Estado inicial padrão
- **WHEN** a pessoa abre `/projetos` sem categoria
- **THEN** Todos é a única opção selecionada e os seis projetos aparecem na ordem editorial

### Requirement: Leitura e normalização do parâmetro
O parâmetro `categoria` SHALL determinar a seleção e a coleção desde o HTML inicial. Um valor válido SHALL selecionar sua categoria; valor ausente, vazio, desconhecido ou repetido SHALL ser interpretado como Todos, sem erro e sem exigir redirecionamento. `categoria=todos` SHALL equivaler à ausência do parâmetro.

#### Scenario: Acesso direto a categoria válida
- **WHEN** uma pessoa solicita `/projetos?categoria=piscinas`
- **THEN** o HTML inicial já apresenta Piscinas selecionado e somente Oásis Particular, sem aguardar JavaScript para corrigir a coleção

#### Scenario: Categoria inválida ou ambígua
- **WHEN** a pessoa abre `?categoria=desconhecida`, `?categoria=` ou `?categoria=piscinas&categoria=varandas`
- **THEN** o catálogo apresenta Todos selecionado e a coleção completa

### Requirement: Navegação compartilhável e preservação de parâmetros
A ativação de um filtro SHALL atualizar apenas `categoria`, preservando os demais parâmetros e sua multiplicidade. Categorias específicas SHALL produzir um único valor de `categoria`; Todos SHALL remover todas as ocorrências desse parâmetro. Cada opção SHALL possuir href funcional, permitir navegação por teclado e nova aba, e produzir uma entrada de histórico ao mudar de seleção.

#### Scenario: Seleção preserva outros parâmetros
- **WHEN** a pessoa seleciona Piscinas a partir de `/projetos?origem=home&tag=a&tag=b&categoria=varandas`
- **THEN** o destino preserva `origem=home`, ambas as ocorrências de `tag` e contém somente `categoria=piscinas`

#### Scenario: Pessoa limpa o filtro
- **WHEN** seleciona Todos a partir de uma URL filtrada
- **THEN** o destino remove `categoria`, preserva os demais parâmetros e apresenta todos os projetos

#### Scenario: Histórico e recarregamento
- **WHEN** a pessoa alterna categorias, usa voltar/avançar ou recarrega a página
- **THEN** seleção e resultados correspondem à categoria presente na URL, sem estado residual da navegação anterior

### Requirement: Correspondência e ordem dos resultados
O resultado SHALL conter exclusivamente projetos cujo ID de categoria corresponde ao filtro escolhido, mantendo a ordem editorial relativa. Todos SHALL exibir toda a coleção. Rótulos visíveis SHALL poder ser revisados sem alterar a associação dos projetos às categorias.

#### Scenario: Categoria possui vários projetos
- **WHEN** a coleção contém mais de um projeto da categoria selecionada
- **THEN** todos os projetos correspondentes aparecem na mesma ordem relativa da coleção completa, sem projetos de outras categorias

### Requirement: Atualização acessível sem perda de contexto
Na navegação aprimorada, a troca de filtro SHALL preservar foco no controle acionado e posição de rolagem, sem mover foco para a lista ou seu título. A contagem atualizada SHALL ser anunciada em região persistente `aria-live="polite"`, sem atrasar a atualização com animação. O texto SHALL usar “1 projeto encontrado” para singular e “N projetos encontrados” nos demais casos.

#### Scenario: Filtragem pelo teclado
- **WHEN** a pessoa aciona Piscinas por Enter com JavaScript disponível
- **THEN** o foco permanece no filtro acionado, a página não retorna ao topo e a atualização anuncia “1 projeto encontrado”

#### Scenario: Categorias possuem a mesma contagem
- **WHEN** a pessoa troca Piscinas por Varandas e ambas possuem um projeto
- **THEN** a região anuncia a categoria atual junto de “1 projeto encontrado”, permitindo perceber a atualização mesmo sem mudança na quantidade

### Requirement: Estado vazio recuperável
Quando a coleção não possuir resultados para uma categoria válida, o catálogo SHALL manter o filtro selecionado, mostrar “Nenhum projeto encontrado nesta categoria.” e oferecer “Ver todos”, além de anunciar a contagem zero. O estado vazio SHALL ser visível, não apenas anunciado por tecnologia assistiva.

#### Scenario: Categoria válida sem projetos
- **WHEN** uma categoria selecionada não possui projetos na coleção fornecida
- **THEN** a página mostra a mensagem de vazio, anuncia “0 projetos encontrados” e oferece um link que remove `categoria` preservando os demais parâmetros

#### Scenario: Coleção inteira está vazia
- **WHEN** Todos é selecionado em uma coleção vazia
- **THEN** a página permanece utilizável, mostra o estado vazio e mantém filtros e banner disponíveis

### Requirement: Funcionamento sem JavaScript
A leitura e a filtragem do catálogo SHALL continuar disponíveis por navegação documental quando JavaScript estiver desativado. Foco preservado e anúncio incremental SHALL ser melhorias da navegação interativa, sem serem necessários para acessar o conteúdo.

#### Scenario: Filtro sem JavaScript
- **WHEN** a pessoa ativa o link Varandas sem executar JavaScript
- **THEN** o navegador solicita a URL correspondente e recebe HTML com Varandas selecionado e somente Varanda Verde
