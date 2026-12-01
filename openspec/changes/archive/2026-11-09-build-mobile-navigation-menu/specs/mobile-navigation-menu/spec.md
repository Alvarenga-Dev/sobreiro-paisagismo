## Purpose

Disponibilizar navegação principal mobile acessível e coerente com a identidade da Sobreiro, permitindo alcançar o conteúdo do site e os contatos configurados sem perder contexto, foco ou controle da página atual.

## ADDED Requirements

### Requirement: Disponibilidade exclusiva no mobile
O site SHALL oferecer um gatilho habilitado para a navegação principal em viewports abaixo de `40rem`. No breakpoint de `40rem` ou acima, o gatilho, o painel e o backdrop mobile SHALL permanecer ocultos e fora da ordem de foco, sem introduzir uma navegação desktop nesta capacidade.

#### Scenario: Pessoa acessa o site em viewport mobile
- **WHEN** o viewport possui largura inferior a `40rem` e o menu está fechado
- **THEN** o cabeçalho apresenta o botão “Abrir menu” com `aria-expanded="false"` e uma relação acessível com o painel que ele controla

#### Scenario: Pessoa acessa o site fora do breakpoint mobile
- **WHEN** o viewport possui largura igual ou superior a `40rem`
- **THEN** nenhum controle ou conteúdo do menu mobile fica visível ou alcançável por teclado

### Requirement: Conteúdo principal navegável e configurável
O menu SHALL apresentar, nesta ordem, os destinos “Início”, “Sobre”, “Projetos”, “Por que um projeto?” e “Contato” como uma lista dentro de uma navegação chamada “Navegação principal”. Cada linha SHALL ser um único link nativo com toda a área clicável, rótulo textual, ícone decorativo e indicação visual de continuidade.

#### Scenario: Menu é aberto na Home
- **WHEN** a pessoa abre o menu na rota inicial
- **THEN** os cinco destinos aparecem na ordem definida e apontam somente para a rota inicial ou para as seções existentes `inicio`, `sobre`, `projetos`, `beneficios` e `contato`

#### Scenario: Destino representa a página atual
- **WHEN** um item corresponde à página atual
- **THEN** o link expõe `aria-current="page"` e diferencia rótulo e ícone sem depender somente da cor

#### Scenario: Pessoa escolhe um destino interno
- **WHEN** a pessoa ativa um link da navegação principal
- **THEN** o menu inicia seu fechamento e o navegador segue para o destino configurado sem atraso artificial

### Requirement: Ações de contato verdadeiras
O menu SHALL aceitar ações independentes e configuráveis de WhatsApp e telefone. Uma ação SHALL ser renderizada como link nativo somente quando possuir um destino validado compatível com sua finalidade, e o site SHALL NOT fabricar números, URLs ou links operacionais para preencher conteúdo ainda não aprovado.

#### Scenario: WhatsApp e telefone estão configurados
- **WHEN** o menu recebe uma URL de WhatsApp e um destino `tel:` válidos
- **THEN** apresenta “Fale no WhatsApp” como ação primária e “Ligar para nós” como ação secundária, ambas com área de toque de pelo menos 44 por 44 pixels

#### Scenario: Uma ação de contato não está configurada
- **WHEN** WhatsApp ou telefone não possui destino validado
- **THEN** a ação correspondente não é anunciada nem apresentada como link operacional e a navegação principal continua utilizável

### Requirement: Apresentação de painel lateral contextual
Quando aberto, o menu SHALL apresentar um backdrop sobre toda a página e um painel de altura útil completa ancorado à direita. O painel SHALL usar a linguagem visual forest, ivory e olive existente, organizar marca, navegação, contatos e conteúdo editorial em ordem linear e permitir rolagem interna quando sua altura exceder o viewport.

#### Scenario: Menu aberto em altura suficiente
- **WHEN** todo o conteúdo cabe na altura útil disponível
- **THEN** o painel mostra controle de fechar, marca empilhada, navegação, ações configuradas e rodapé editorial, enquanto a página permanece reconhecível apenas como contexto escurecido

#### Scenario: Menu aberto em viewport baixo ou paisagem
- **WHEN** a altura útil não comporta todos os grupos do painel
- **THEN** o painel rola internamente, o controle de fechar continua alcançável e nenhum destino ou ação é cortado de forma irrecuperável

#### Scenario: Conteúdo editorial é anunciado
- **WHEN** uma tecnologia assistiva percorre o painel
- **THEN** o convite e as declarações de marca preservam ordem de leitura, enquanto a ilustração botânica permanece decorativa e não é anunciada

### Requirement: Ciclo completo de abertura e fechamento
O menu SHALL suportar os estados fechado, abrindo, aberto e fechando sem deixar controles invisíveis focáveis. A pessoa SHALL poder fechá-lo pelo controle “Fechar menu”, pela tecla `Escape`, pelo backdrop ou pela escolha de um destino interno.

#### Scenario: Pessoa abre o menu
- **WHEN** ativa o botão “Abrir menu”
- **THEN** backdrop e painel tornam-se presentes, o gatilho comunica `aria-expanded="true"` e o painel recebe o nome acessível “Menu principal”

#### Scenario: Pessoa fecha pelo controle explícito
- **WHEN** ativa o botão “Fechar menu” dentro do painel
- **THEN** o menu conclui o fechamento, remove painel e backdrop da interação e o gatilho volta a comunicar `aria-expanded="false"`

#### Scenario: Pessoa fecha por teclado
- **WHEN** pressiona `Escape` enquanto o menu está aberto
- **THEN** o menu executa o mesmo ciclo de fechamento sem acionar conteúdo ao fundo

#### Scenario: Pessoa fecha pelo backdrop
- **WHEN** ativa a área do backdrop fora do painel
- **THEN** o menu fecha sem que o gesto alcance controles da página subjacente

### Requirement: Modalidade, foco e scroll seguros
Enquanto aberto, o menu SHALL ser a única camada interativa: o fundo SHALL permanecer inerte, o scroll da página SHALL ficar bloqueado e o foco por teclado SHALL permanecer dentro do painel. O foco inicial SHALL alcançar o controle “Fechar menu”, e um fechamento que não navega SHALL devolver o foco ao gatilho quando ele ainda estiver disponível.

#### Scenario: Menu termina de abrir
- **WHEN** o painel modal se torna interativo
- **THEN** o foco visível está no botão “Fechar menu” e a sequência de Tab percorre somente marca navegável, destinos e ações configuradas antes de retornar ao início do painel

#### Scenario: Pessoa tenta interagir com a página ao fundo
- **WHEN** o menu está aberto
- **THEN** conteúdo e controles externos ao painel não recebem foco, clique ou rolagem

#### Scenario: Menu fecha sem navegação
- **WHEN** a pessoa fecha o menu por controle, `Escape` ou backdrop
- **THEN** o bloqueio de scroll é removido e o foco retorna ao gatilho sem deslocamento inesperado da página

#### Scenario: Menu é desmontado durante uma navegação
- **WHEN** a interface muda de rota enquanto o menu ainda está aberto ou fechando
- **THEN** qualquer bloqueio aplicado à página é removido e nenhum estado global de interação permanece preso

### Requirement: Movimento responsivo e reduzível
O painel SHALL usar uma transição curta de deslocamento horizontal e o backdrop uma transição curta de opacidade, ambas baseadas nos papéis de movimento existentes. A largura do painel e seus espaçamentos SHALL se adaptar ao conteúdo e ao viewport sem overflow horizontal, preservando rótulos legíveis e alvos mínimos.

#### Scenario: Movimento padrão está ativo
- **WHEN** o menu abre ou fecha sem preferência de movimento reduzido
- **THEN** painel e backdrop executam uma única transição coordenada entre aproximadamente 200 e 300 milissegundos, sem animação escalonada dos itens

#### Scenario: Pessoa prefere movimento reduzido
- **WHEN** `prefers-reduced-motion: reduce` está ativo
- **THEN** painel e backdrop aparecem e desaparecem sem deslocamento perceptível, mantendo os mesmos estados e possibilidades de interação

#### Scenario: Viewport mobile é estreito
- **WHEN** o painel é aberto na largura mínima suportada de 320 pixels CSS
- **THEN** rótulos, controles e conteúdo continuam legíveis e operáveis sem rolagem horizontal da página

### Requirement: Compatibilidade com o shell existente
A introdução do menu SHALL preservar o conteúdo, a hierarquia semântica, o skip link, os destinos e o comportamento observável das páginas existentes. O conteúdo estático das páginas SHALL continuar disponível no HTML sem depender da execução do menu.

#### Scenario: Página é renderizada com o menu fechado
- **WHEN** uma rota existente é carregada antes de qualquer interação
- **THEN** sua marca, landmarks, conteúdo principal, rodapé e links permanecem presentes e o menu não altera a ordem de leitura fora do cabeçalho

#### Scenario: JavaScript do menu não fica disponível
- **WHEN** a melhoria interativa não é executada
- **THEN** o conteúdo principal e os links já existentes da página continuam legíveis e navegáveis, sem painel aberto bloqueando a interface
