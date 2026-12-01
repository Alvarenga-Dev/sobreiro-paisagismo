## 1. Conferência editorial e mídia

- [x] 1.1 Conferir os arquivos das três capas no Drive e identificar os projetos associados. Registrar nomes, links e dimensões no TDD.
- [x] 1.2 Preparar a mídia local, o retrato e o poster. Homologar a fonte manuscrita e conferir acentos e fallback.
- [ ] 1.3 Conferir se o vídeo permite incorporação, se possui legendas adequadas e qual alternativa textual precisa acompanhar o player.
- [ ] 1.4 Confirmar títulos de ficha, classificação de foto ou render, textos alternativos, recortes e destinos para a publicação.

## 2. Home e portfólio

- [x] 2.1 Aplicar a marca branca no cabeçalho, atualizar o hero e reordenar as seções mantendo as âncoras.
- [x] 2.2 Atualizar Sobre mim com retrato, texto do portfólio e link para Sobre.
- [x] 2.3 Registrar as capas e os projetos corretos no catálogo, preservar URLs publicadas e atualizar o nome exibido de Jardins verticais.
- [x] 2.4 Validar e projetar três destaques na ordem do briefing, com títulos, capas e destinos específicos da Home.
- [x] 2.5 Aplicar a apresentação compacta e o fundo carvão, preservando o carrossel em toque e teclado.

## 3. Perfil, abordagem e vídeo em Sobre

- [x] 3.1 Adaptar hero, perfil e essência com o retrato e o conteúdo das pp. 2–4 do portfólio. Reordenar a página, manter `#essencia` e adicionar a navegação do hero para `#perfil`.
- [x] 3.2 Compor a seção de vídeo após a abordagem e antes dos contatos existentes, com poster local, espaço reservado e link direto persistente.
- [ ] 3.3 Montar o iframe em modo de privacidade avançada após a ativação, transferir o foco e validar tela cheia, reprodução inline e fallback.

## 4. Validação e publicação

- [x] 4.1 Cobrir composição e âncoras, ordenação, associação de capas, destinos e ativação/fallback do vídeo na suíte existente.
- [x] 4.2 Executar TypeScript, ESLint, Jest e build de produção.
- [x] 4.3 Revisar 320, 390, 768 e 1440 px, teclado, foco, contraste, movimento reduzido e redução de deslocamentos de layout.
- [ ] 4.4 Testar reprodução no domínio de prévia com referenciador real, Safari/iOS e Chrome/Android. Publicar após os critérios de aceite do TDD.

## Evidências e pendências

- As três capas conferidas e o retrato indicado estão locais. Allura em WOFF2 foi validada no Chromium com os acentos do português e fallback em Georgia itálico. A imagem de abordagem veio do portfólio e o poster usa a folhagem do mockup.
- Em 320, 390, 768 e 1440 px, a revisão local verificou âncoras, foco, contraste dos heros, movimento reduzido e dimensões estáveis do player. O carrossel respondeu ao teclado e ao toque. O link externo funcionou como alternativa com a rede do player bloqueada e com JavaScript desativado.
- TypeScript, ESLint, Jest (148 testes em 18 suítes) e build de produção passaram no Node 24.22.1.
- O iframe foi montado após ativação, recebeu foco e enviou o referenciador local. O YouTube respondeu HTTP 200 e exibiu o player pausado. Os controles de reprodução ficaram indisponíveis no teste local. A prévia deve confirmar reprodução inline e em tela cheia, legendas em português e a alternativa textual aplicável.
- A aprovação editorial inclui os títulos provisórios da residência e da suíte, a classificação das novas capas, os textos alternativos e recortes, o lettering, a redação de Sobre e as imagens de abordagem e poster.
