## Context

A Home já tem hero, perfil, projetos, benefícios e contato. O briefing anterior fixou o título do hero e a seleção de imagens. Esta proposta antecipa a oferta no título e acrescenta uma seção de serviços entre o perfil e a vitrine. A [proposta](proposal.md) registra a mudança em relação ao briefing.

O portfólio é a fonte editorial. As pp. 2–4 fundamentam o perfil, a escuta e a preferência por espécies nativas, a p. 5 descreve as três frentes de trabalho e as pp. 6–8 mostram exemplos de projetos. O perfil do Instagram informado pela pessoa solicitante não carregou na consulta e permanece como canal social já presente no site.

## Goals / Non-Goals

- Ajudar quem tem um jardim, uma área externa ou um interior a distinguir orientação pontual de projeto personalizado e chegar ao contato com um pedido inicial.
- Aplicar intenção de busca, conteúdo próprio e links internos da abordagem de SEO programático à Home. Os destinos existentes são `/sobre`, `/projetos` e os detalhes e filtros do catálogo. A proposta tem uma única página de entrada.
- Manter o escopo comercial descrito no portfólio. A conexão com fornecedores é apresentada como indicação de profissionais para viabilizar a execução.

## Decisions

### Percurso de leitura e copy

**Abertura**

- Sobretítulo — “Com Jéssica Sobreiro”
- H1 — “Projetos de paisagismo e design de interiores”
- Assinatura manuscrita — “Um espaço que respira”
- Apoio — “Para casas e negócios que querem aproveitar melhor seus espaços, com conforto e escolhas pensadas para o dia a dia.”
- Ação principal — “Conversar com Jéssica”, no WhatsApp configurado.
- Ação secundária — “Ver serviços”, em `#servicos`. A vitrine continua acessível pelo menu e pela sequência da página.

**Perfil**

- Sobretítulo — “Sobre mim”
- H2 — “Prazer, sou Jéssica Sobreiro.”
- Texto — “Meu ponto de partida é ouvir como você quer usar o espaço. A partir daí, penso em soluções que tragam conforto e expressem a sua personalidade. No paisagismo, valorizo espécies nativas e o que cada região oferece.”
- Link — “Conheça minha abordagem”, em `/sobre`.

**Serviços**

- Sobretítulo — “Serviços”
- H2 — “Como posso ajudar no seu espaço?”
- Apoio — “Da escolha das plantas ao planejamento de um ambiente inteiro, o ponto de partida é o que você quer mudar.”

| Serviço | Pergunta | Descrição |
| --- | --- | --- |
| Consultoria em paisagismo | Quer criar ou renovar um jardim? | Receba orientação para escolher as espécies e encontrar soluções adequadas ao seu espaço. |
| Projeto de áreas externas e interiores | Quer planejar o espaço como um todo? | Tenha um projeto personalizado que reúne materiais, iluminação e vegetação, conforme o ambiente e o uso. |
| Indicação de fornecedores e profissionais | Precisa tirar o projeto do papel? | Tenho parceiros especializados e posso indicar fornecedores e profissionais conforme as necessidades do seu projeto. |

**Projetos**

- Sobretítulo — “Projetos em destaque”
- H2 — “Do jardim ao interior”
- Link — “Ver todos os projetos”, em `/projetos`.
- Vitrine — Paisagismo residencial, Coffee Comfort e Projetos de interiores, com as capas, a ordem e os destinos atuais.

**Benefícios**

- H2 — “O que um projeto ajuda a resolver?”
- “Espaços mais fáceis de usar” — “Planeje a circulação, as áreas de descanso e os pontos de encontro conforme a sua rotina.”
- “Plantas adequadas ao lugar” — “Escolha espécies que façam sentido para a luz, o clima e o cuidado que você pode dedicar.”
- “Escolhas que funcionam juntas” — “Pense em vegetação, materiais e iluminação em conjunto para que o espaço faça sentido no dia a dia.”

**Contato**

- H2 — “O que você quer mudar no seu espaço?”
- Apoio — “Conte onde fica o imóvel e o que você quer criar ou renovar. A partir daí, podemos conversar sobre o tipo de ajuda que faz sentido para você.”
- Ação principal — “Conversar com Jéssica”, no mesmo WhatsApp do hero.

### Hierarquia visual e implementação

Usar a fotografia botânica no hero, o retrato de Jéssica no perfil e as capas que já integram a vitrine. Manter Georgia para os títulos, a fonte de sistema para o texto e Allura apenas na assinatura do hero. A faixa de serviços em creme separa o perfil da vitrine em carvão. Três colunas com divisórias retomam a composição da p. 5 do portfólio. Em telas estreitas, os serviços e benefícios aparecem em listas verticais para que as informações de contratação possam ser lidas na sequência da página.

Manter a copy da Home em `app/_home/homeContent.ts`, com um componente estático local para a seção de serviços. Sobrescrever a apresentação do perfil localmente para preservar o conteúdo compartilhado com `/sobre`. Usar os componentes de título, link e contato já disponíveis e manter os destinos de navegação e as âncoras `#inicio`, `#sobre`, `#projetos`, `#beneficios` e `#contato`. Acrescentar `#servicos` e manter a área interativa do carrossel como já existe. O contato no cabeçalho continua compartilhado entre rotas.

### Prévia visual

- [Home completa no desktop](preview/home-desktop.jpg)
- [Home completa no celular](preview/home-mobile.jpg)

As imagens mostram a Home implementada no build de produção local.

### Metadados da Home

Exportar metadados estáticos na própria rota `/`. As frases “projetos de paisagismo”, “consultoria em paisagismo” e “design de interiores” expressam a intenção atendida pelo conteúdo. O portfólio próprio fornece exemplos para cada categoria já representada na vitrine. A definição é editorial, com base na oferta e sem estimativa de volume de busca. [Práticas de SEO do Google Search Central](https://developers.google.com/search/docs/essentials)

- Título — “Sobreiro Paisagismo | Paisagismo e design de interiores”
- Descrição — “Conheça os projetos de Jéssica Sobreiro para jardins, áreas externas e interiores. Veja quando uma consultoria em paisagismo pode ajudar e converse sobre seu espaço.”

## Risks / Trade-offs

- A troca do H1 revisa uma escolha do briefing anterior. Validar a prévia com a cliente, incluindo a posição da assinatura manuscrita.
- O H1 explícito é mais longo. Conferir quebra e contraste sobre a foto e a visibilidade do contato em telas estreitas, inclusive com zoom.
- A indicação de profissionais pode ser lida como contratação de obra. Usar “posso indicar” para delimitar o papel de Jéssica e manter a voz em primeira pessoa.
