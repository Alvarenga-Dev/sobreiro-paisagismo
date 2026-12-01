## Why

Rotas inexistentes fora do portfólio ainda caem na experiência padrão do framework, enquanto slugs inválidos de projeto usam uma tela textual isolada. A Sobreiro precisa de um estado 404 único, responsivo e útil, que preserve a identidade da marca e conduza a pessoa de volta a destinos válidos sem inventar canais de contato ou comportamentos ausentes.

## What Changes

- Adicionar uma página 404 global dentro do shell compartilhado, com mensagem editorial, breadcrumb e caminhos explícitos para Início e Projetos.
- Criar uma composição responsiva baseada no UI Map: grade assimétrica com ilustração dominante em telas amplas e fluxo vertical em telas estreitas.
- Incorporar uma ilustração 404 aprovada como mídia responsiva, mantendo mensagem e recuperação funcionais mesmo quando a imagem não estiver disponível.
- Exibir somente canais de contato realmente configurados, usando o e-mail atual como alternativa e nunca publicando um WhatsApp fictício.
- Reconciliar o estado de projeto inexistente com o mesmo padrão visual e comportamental, preservando copy contextual quando útil.
- Reusar header, navegação mobile, footer, tipografia, botões, ícones, conteúdo global e tokens existentes, sem criar versões exclusivas do shell para a página 404.
- Cobrir semântica, teclado, foco visível, contraste, zoom, redução de movimento e ausência de rolagem horizontal nas larguras suportadas.

## Capabilities

### New Capabilities

- `branded-not-found-experience`: Define a experiência 404 global e contextual de projetos, incluindo conteúdo de recuperação, mídia editorial, contato configurado, responsividade, reuso do shell e requisitos de acessibilidade.

### Modified Capabilities

Nenhuma.

## Impact

- Novos pontos e componentes locais de 404 em `app/not-found.tsx` e, se necessário, próximos à rota global.
- Atualização de `app/projetos/[slug]/not-found.tsx` para consumir o mesmo contrato ou uma variante contextual explícita.
- Inclusão de asset local aprovado em `public/` e estilos responsivos em `app/globals.css` ou arquivos já adotados pelo projeto.
- Reuso possível de `SiteFrame`, `SiteHeader`, `SiteFooter`, `ButtonLink`, `Typography`, `LineIcon`, `Brand` e `siteContent`, com extensões pequenas somente quando necessárias.
- Novos testes de renderização e navegação; nenhuma API, persistência, autenticação ou dependência de runtime nova.
