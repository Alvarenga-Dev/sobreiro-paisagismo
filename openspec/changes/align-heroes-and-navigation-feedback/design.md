## Context

O shell persistente já delega links internos e controla as fases de saída e entrada. Os heros definem seus mínimos de altura em CSS.

## Goals / Non-Goals

A mudança usa os tokens e componentes existentes. Conteúdo editorial, mídia, catálogo, rotas e configuração de renderização ficam fora do escopo.

## Decisions

- Compartilhar o mínimo responsivo da Home via custom property. Usar a folga existente sob o cabeçalho e reduzir a distância entre blocos do hero de Projetos na coluna única para igualar as alturas em telas menores.
- Acompanhar a espera do roteador no shell com uma transição React. O indicador discreto usa CSS, texto em português e uma região de status. A solicitação começa no clique, em paralelo com a saída visual. Após 120 ms de espera o indicador aparece abaixo do cabeçalho. Os códigos HTTP das rotas são preservados.
- Renderizar o conteúdo inicial visível desde o primeiro quadro. As transições de navegação continuam no viewport existente.

## Risks / Trade-offs

- Mudanças de largura e zoom podem aumentar a altura natural. Validar o conteúdo em desktop e mobile.
- O feedback acompanha a navegação interna após a hidratação. No acesso direto, a primeira resposta HTML determina quando o site pode aparecer.
