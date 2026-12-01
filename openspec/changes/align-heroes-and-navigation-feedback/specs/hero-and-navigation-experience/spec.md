## Purpose

Mantém consistência visual nos heros principais e torna perceptível a espera pela próxima página.

## ADDED Requirements

### Requirement: Altura mínima compartilhada nos heros

A Home, Sobre e Projetos MUST compartilhar a altura mínima responsiva da Home e permitir que o conteúdo amplie a seção quando necessário.

#### Scenario: Comparação entre as páginas

- **WHEN** as três páginas são abertas no mesmo tamanho de viewport
- **THEN** os heros compartilham a mesma altura mínima e o texto e as ações cabem nas respectivas seções

### Requirement: Feedback de espera na navegação

A navegação interna entre páginas MUST exibir um estado de carregamento acessível quando o destino demora a responder e removê-lo ao terminar a espera.

#### Scenario: Destino lento

- **WHEN** o visitante aciona um link interno e o destino demora a responder
- **THEN** o estado de carregamento aparece, o cabeçalho continua utilizável e a navegação concluída restaura o foco ao conteúdo principal

#### Scenario: Destino rápido ou movimento reduzido

- **WHEN** o destino responde rapidamente
- **THEN** a navegação conclui sem exibir o indicador
- **AND** quando o visitante prefere movimento reduzido, o indicador de uma navegação lenta é estático
