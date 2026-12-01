## Purpose

Alinhar a apresentação editorial e os destaques do site ao briefing da Sobreiro e permitir que visitantes assistam ao vídeo na página Sobre.

## ADDED Requirements

### Requirement: Home apresenta a proposta e a autora antes do portfólio

A Home MUST mostrar o hero com o texto do briefing e um trecho manuscrito legível, seguido de Sobre mim, projetos, benefícios, contato e rodapé. O cabeçalho MUST usar a marca branca em desktop e mobile.

#### Scenario: Visitante percorre a Home

- **WHEN** a pessoa abre a Home e avança pelo conteúdo
- **THEN** lê “Projetando pra você um espaço que respira” em um único título e o apoio “Projetos de paisagismo e design que transformam experiências”
- **AND** encontra a apresentação de Jéssica em primeira pessoa com o retrato enviado antes dos projetos, e os benefícios antes do contato
- **AND** o botão de projetos no hero leva à seção de projetos e o link do perfil leva a `/sobre`

### Requirement: Vitrine mostra a seleção indicada no briefing

A Home MUST mostrar três destaques com imagem e título em uma superfície cinza quase preta. O catálogo MUST manter Jardins verticais com o slug publicado.

#### Scenario: Visitante percorre os destaques

- **WHEN** a pessoa percorre o carrossel da Home
- **THEN** encontra, na ordem, Paisagismo residencial com vista aérea, Coffee Comfort com fachada frontal e Projetos de interiores com a suíte
- **AND** cada card tem capa e título, com um destino válido para o detalhe publicado ou para o catálogo filtrado da categoria
- **AND** os destaques podem ser percorridos por toque e teclado

#### Scenario: Visitante procura jardins verticais

- **WHEN** a pessoa explora Jardins verticais no catálogo ou abre `/projetos/jardim-vertical-residencial`
- **THEN** encontra o projeto com o título “Jardins verticais”
- **AND** o projeto fica fora dos três destaques da Home

### Requirement: Página Sobre apresenta Jéssica e sua abordagem

A página Sobre MUST apresentar a abertura, o perfil de Jéssica, sua abordagem, o vídeo e o contato nessa ordem. O perfil e a abordagem MUST usar a narrativa em primeira pessoa do portfólio e ficar disponíveis independentemente do player.

#### Scenario: Visitante conhece Jéssica e seu processo

- **WHEN** a pessoa abre `/sobre` e ativa “Conheça a Jéssica” no hero
- **THEN** chega ao perfil, com retrato e apresentação em paisagismo e design de interiores
- **AND** encontra a seção de abordagem com escuta, conforto e espécies nativas antes do vídeo
- **AND** pode acessar os canais de contato ao fim da página

### Requirement: Página Sobre oferece o player incorporado sob demanda

A página Sobre MUST exibir o player do vídeo `Rvv5bZX8TZs` dentro da página após ativação explícita. O link para assistir no YouTube MUST permanecer acessível antes e depois da ativação.

#### Scenario: Visitante carrega o vídeo

- **WHEN** a pessoa chega à seção de vídeo em `/sobre`
- **THEN** vê a capa local e a ação “Carregar vídeo”, sem requisição do player ao YouTube
- **WHEN** ativa a ação com toque, mouse ou teclado
- **THEN** o iframe identificado aparece no mesmo espaço e pode reproduzir o vídeo com os controles do provedor
- **AND** a página permanece em `/sobre` e a reprodução aguarda o comando do usuário

#### Scenario: Player indisponível

- **WHEN** a incorporação está bloqueada ou o JavaScript está desativado
- **THEN** a pessoa pode seguir o link “Assistir no YouTube” para o mesmo vídeo
