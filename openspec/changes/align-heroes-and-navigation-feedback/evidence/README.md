# Evidências da revisão do site

Medição realizada em 10 de novembro de 2026 com build de produção local, Node
24.22.1 e Chromium headless via Playwright. Três navegações com cache do
navegador vazio por combinação de rota e viewport, após aquecimento do
otimizador de imagens. Rede simulada de 1,6 Mb/s de download, 750 kb/s de upload
e 100 ms de latência. CPU com desaceleração de 4×, escala de dispositivo de 1×.
Os resultados são de laboratório em localhost. A latência do servidor de
produção e as métricas de visitantes reais dependem do ambiente publicado.

## Alturas verificadas

| Viewport | Home antes → depois | Sobre antes → depois | Projetos antes → depois |
| --- | ---: | ---: | ---: |
| 1.440 × 900 | 749 → 749 px | 605 → 749 px | 720 → 749 px |
| 390 × 844 | 544 → 544 px | 448 → 544 px | 720 → 544 px |

Os três heros tiveram a mesma altura nas larguras verificadas de 320, 360, 390,
540, 768, 850, 895, 1.024, 1.100, 1.440 e 1.920 px. O teste verificou ausência
de rolagem horizontal e de recorte no texto e nos links dos heros. O mínimo
compartilhado continua permitindo que o conteúdo cresça com zoom ou fonte maior.

## Navegação e carregamento

A solicitação da próxima rota começa no clique, em paralelo com a saída visual.
Antes, o roteador esperava os 260 ms da animação de saída para iniciar a
solicitação com movimento padrão. O primeiro acesso também deixa de iniciar
com o conteúdo transparente por causa da animação de entrada de 720 ms.

Com a resposta de Sobre retida no navegador, o indicador apareceu durante a
espera e saiu ao liberar a resposta. O teste confirmou que o cabeçalho continuou
interativo, a navegação rápida passou sem indicador e o foco retornou ao
conteúdo principal. Em movimento reduzido, o indicador ficou estático e foi
possível mudar para Projetos enquanto a resposta de Sobre estava retida. Um
detalhe inexistente respondeu com HTTP 404. O foco voltou ao conteúdo após
oito navegações consecutivas pelo menu mobile.

![Tela de carregamento durante navegação lenta, com Sobre focado no cabeçalho](carregamento.png)

## Desempenho do primeiro acesso

Medianas em milissegundos. FCP mede o primeiro conteúdo pintado. LCP mede
quando o maior elemento visível, a imagem do hero nestas amostras, foi pintado.

| Viewport | Rota | FCP antes → depois | LCP antes → depois | Imagem do hero |
| --- | --- | ---: | ---: | ---: |
| Desktop | Home | 720 → 784 | 1.888 → 1.920 | 86 kB |
| Desktop | Sobre | 648 → 708 | 2.068 → 2.096 | 86 kB |
| Desktop | Projetos | 648 → 720 | 4.976 → 5.000 | 447 kB |
| Mobile | Home | 684 → 732 | 912 → 920 | 25 kB |
| Mobile | Sobre | 620 → 660 | 896 → 900 | 25 kB |
| Mobile | Projetos | 652 → 680 | 1.532 → 1.564 | 61 kB |

O FCP aumentou entre 28 e 72 ms nas amostras e o LCP, entre 4 e 32 ms.
O maior deslocamento visual acumulado (CLS) depois do ajuste foi 0,00023 na
Home desktop. As imagens transferiram o mesmo número de bytes antes e depois.
A imagem do hero de Projetos é o maior custo observado no desktop simulado,
com 447 kB e LCP próximo de 5 s. A melhora observada no fluxo está no início
imediato da navegação interna e no feedback visual enquanto o destino responde.

## Verificações do projeto

- Build de produção e TypeScript concluídos.
- ESLint sem erros.
- Jest com 140 testes aprovados em 17 suítes.
- OpenSpec validado no modo estrito.
