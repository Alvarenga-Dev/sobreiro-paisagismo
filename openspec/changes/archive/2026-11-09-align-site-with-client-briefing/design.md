## Context

O documento principal é o [TDD de alinhamento ao briefing](../../../../docs/TDD-ALINHAMENTO-BRIEFING-CLIENTE.md), com origem dos requisitos e mockups desktop e mobile. A proposta atualiza a ordem definida em `build-home-component-design-system`, os destaques de `integrate-portfolio-catalogs` e a composição de `align-about-page-with-desktop-ui-map`.

## Goals / Non-Goals

Concentrar as alterações na composição editorial, no catálogo estático e em um componente local de vídeo. O TDD detalha a fronteira entre a parte estática da rota Sobre e a ativação no navegador.

## Decisions

- Usar variações de marca e card nos componentes compartilhados, com dados editoriais próximos das rotas.
- Permitir título e capa próprios nos destaques e validar que a capa pertence ao projeto correto. Usar o filtro de categoria como destino quando o detalhe estiver pendente.
- Compor Sobre com hero, perfil, essência, vídeo e contato. Reusar as seções existentes e adaptar a apresentação e o processo das pp. 2–4 do portfólio. O hero aponta para `#perfil` e a seção de abordagem mantém `#essencia`.
- Carregar iframe do YouTube em modo de privacidade avançada sob demanda, com link externo e área de mídia reservada.

## Risks / Trade-offs

- As capas das pranchas vêm do Drive. Cadastrar a residência e a suíte como novos projetos. Para Coffee Comfort, vincular a nova capa ao projeto já publicado.
- A disponibilidade do iframe depende do vídeo e do domínio. Validar playback, referenciador e legendas em prévia.

## Migration Plan

Adicionar arquivos e dados numa mesma alteração, validar a aplicação completa, publicar uma prévia e aprovar a navegação e o player. Para reversão, republicar a versão anterior.
