## Purpose

Preservar a continuidade do shell global enquanto o conteúdo de cada rota muda com movimento curto, seguro e acessível.

## ADDED Requirements

### Requirement: Somente o conteúdo da rota participa da transição
O site SHALL aplicar saída e entrada somente à região que contém o conteúdo específico da rota, incluindo seu conteúdo principal e rodapé. Navbar e link de salto SHALL permanecer opacos, estáveis e operáveis durante toda a troca.

#### Scenario: Pessoa segue um destino interno para outra página
- **WHEN** a pessoa ativa um link interno cujo pathname é diferente do atual
- **THEN** o conteúdo da rota atual sai, o novo conteúdo o substitui e entra, enquanto a Navbar não desaparece, não pisca e não reinicia sua montagem

#### Scenario: Nova rota fica disponível
- **WHEN** o pathname confirmado muda após a saída
- **THEN** existe somente um conteúdo principal e um rodapé da rota no documento, sem sobreposição acessível entre versões antiga e nova

### Requirement: Transição responde ao tipo de navegação
A troca entre pathnames SHALL usar uma transição curta de opacidade e deslocamento vertical discreto. Navegações externas, downloads, novas abas, modificadores de teclado, mudanças exclusivas de query string, hashes na mesma página e ativação do destino já atual SHALL preservar o comportamento nativo e SHALL NOT iniciar uma transição completa de página.

#### Scenario: Pessoa navega para outro pathname
- **WHEN** um link interno comum aponta para um pathname diferente
- **THEN** a região da rota executa uma fase de saída e uma fase de entrada de aproximadamente 220 a 320 milissegundos cada sem bloquear a Navbar

#### Scenario: Pessoa usa uma variação nativa do link
- **WHEN** o link é externo, possui download, abre em outro contexto ou é acionado com uma tecla modificadora
- **THEN** o navegador preserva o comportamento nativo sem atraso imposto pela transição interna

#### Scenario: URL muda sem trocar de página
- **WHEN** somente o hash, a query string ou o destino atual é ativado
- **THEN** nenhum ciclo completo de saída e entrada é executado e foco, filtros e rolagem preservam o comportamento esperado dessa navegação

### Requirement: Conteúdo oculto não permanece interativo
Durante as fases em que o conteúdo da rota estiver visualmente oculto, essa região SHALL ficar indisponível para foco e interação. Após a confirmação da nova rota, o foco SHALL alcançar de modo previsível o conteúdo principal atual somente quando a navegação interna controlada exigir reposicionamento, sem ocultá-lo sob a Navbar.

#### Scenario: Conteúdo anterior está saindo
- **WHEN** a fase de saída torna o conteúdo anterior imperceptível
- **THEN** seus links, controles e landmarks não podem receber foco ou interação

#### Scenario: Conteúdo novo conclui a entrada
- **WHEN** a navegação interna controlada termina de apresentar a nova rota
- **THEN** o conteúdo principal atual pode receber foco programático visível e seu contexto é anunciado sem duplicar landmarks

#### Scenario: Pessoa navega rapidamente
- **WHEN** outra navegação interna é solicitada antes de a anterior concluir
- **THEN** temporizadores e intenção pendentes são conciliados, o último destino válido prevalece e nenhuma região fica permanentemente oculta ou inerte

### Requirement: Movimento reduzido preserva estado e navegação
Quando `prefers-reduced-motion: reduce` estiver ativo, a troca de rota SHALL ocorrer sem deslocamento perceptível e sem espera artificial, preservando atualização do destino ativo, foco, semântica e limpeza de estados temporários.

#### Scenario: Pessoa navega com movimento reduzido
- **WHEN** uma navegação interna troca o pathname sob preferência de movimento reduzido
- **THEN** o novo conteúdo substitui o anterior imediatamente ou com fade praticamente instantâneo, sem deslocamento e sem atraso antes da navegação

### Requirement: Conteúdo continua disponível na renderização inicial
A capacidade de transição SHALL funcionar como melhoria progressiva. O conteúdo estático da rota, sua estrutura principal e seus links SHALL estar presentes na renderização inicial sem depender da execução do comportamento de animação.

#### Scenario: JavaScript de transição não executa
- **WHEN** a página é carregada sem a melhoria cliente disponível
- **THEN** Navbar, conteúdo principal, rodapé e links continuam legíveis e navegáveis, sem estado oculto ou bloqueio persistente

