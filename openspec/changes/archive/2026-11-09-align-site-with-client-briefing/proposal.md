## Why

A cliente pediu que o site apresente primeiro o trabalho e a pessoa por trás da Sobreiro, com o mesmo tom do portfólio. As capas escolhidas devem orientar a descoberta de projetos, e o vídeo deve poder ser visto na página Sobre.

## What Changes

- Atualizar o hero com a redação do briefing e um tratamento manuscrito para “Um espaço que respira”. Usar a marca branca no cabeçalho.
- Apresentar Jéssica e o retrato indicado logo abaixo do hero, seguidos dos projetos. Mover os benefícios para a última seção editorial, antes do contato e do rodapé.
- Mostrar na Home as capas pedidas para Paisagismo residencial, Coffee Comfort e Projetos de interiores sobre fundo cinza quase preto. Manter Jardins verticais no catálogo.
- Reaproveitar o hero, o perfil, a essência e o contato de `/sobre`. Apresentar Jéssica e sua abordagem com as pp. 2–4 do portfólio, seguidas do vídeo de ID `Rvv5bZX8TZs` com carregamento sob demanda e link direto para o YouTube.
- Usar o TDD e os mockups atualizados com as capas do Drive para validar composição e conteúdo. Conferir a importação das capas e o playback no domínio de prévia.

## Capabilities

### New Capabilities

- `client-briefing-site-refresh` — atualização editorial da Home e do catálogo, marca branca no cabeçalho e vídeo incorporado na página Sobre.

### Modified Capabilities

Nenhuma especificação principal publicada. Os contratos anteriores de composição estão nas mudanças de Home, integração do catálogo e página Sobre. O TDD identifica os pontos afetados.

## Impact

Home, marca compartilhada, destaques e mídia do catálogo de projetos, conteúdo local de `/sobre`, CSS global e testes de regressão. A integração externa é o iframe do YouTube. A mídia editorial continua local.
