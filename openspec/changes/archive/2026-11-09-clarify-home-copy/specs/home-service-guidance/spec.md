## Purpose

Ajudar o visitante da Home a entender o trabalho de Jéssica, identificar o tipo de ajuda de que precisa e iniciar uma conversa sobre o seu espaço.

## ADDED Requirements

### Requirement: Abertura identifica o serviço e a profissional

A Home MUST identificar Jéssica Sobreiro e apresentar projetos de paisagismo e design de interiores em um único H1 descritivo. A assinatura “Um espaço que respira” MUST aparecer abaixo do título como texto separado.

#### Scenario: Visitante chega pela busca ou por um link direto

- **WHEN** a pessoa abre a Home
- **THEN** encontra na abertura a oferta, o nome da profissional e as ações “Conversar com Jéssica” e “Ver serviços”
- **AND** o HTML da rota inclui título e descrição coerentes com a oferta

### Requirement: Serviços ajudam a distinguir as necessidades

A Home MUST apresentar o perfil de Jéssica em primeira pessoa antes dos serviços e relacionar as três frentes do portfólio a situações que o visitante reconheça.

#### Scenario: Visitante procura orientação ou um projeto

- **WHEN** a pessoa aciona “Ver serviços”
- **THEN** chega à seção `#servicos` e pode distinguir consultoria em paisagismo, projeto de áreas externas e interiores e indicação de fornecedores e profissionais
- **AND** o texto da terceira opção descreve em primeira pessoa a indicação de fornecedores e profissionais para viabilizar a execução do projeto
- **AND** as descrições são legíveis no fluxo da página em desktop e em telas estreitas

### Requirement: Projetos e benefícios fundamentam a contratação

A Home MUST apresentar os exemplos do portfólio depois dos serviços e explicar o valor do planejamento antes do contato, com exemplos de uso do espaço, escolha das plantas e integração de materiais e iluminação.

#### Scenario: Visitante busca exemplos e entende o valor do projeto

- **WHEN** a pessoa percorre a Home após os serviços
- **THEN** encontra os destaques Paisagismo residencial, Coffee Comfort e Projetos de interiores nessa ordem, cada um com sua capa e destino existentes
- **AND** pode abrir `/projetos` pelo link “Ver todos os projetos”
- **AND** chega aos benefícios pela âncora `#beneficios` e consegue ler os exemplos sem rolagem horizontal da página

### Requirement: Contato informa como começar

A Home MUST oferecer o mesmo WhatsApp configurado no hero e no fechamento, com o rótulo “Conversar com Jéssica”. O fechamento MUST orientar a pessoa a informar onde fica o imóvel e o que gostaria de criar ou renovar.

#### Scenario: Visitante decide conversar sobre seu espaço

- **WHEN** a pessoa chega a `#contato` ou aciona o CTA no hero
- **THEN** pode abrir o canal existente pelo link de contato
- **AND** pode acionar os links da Home por teclado com foco visível
