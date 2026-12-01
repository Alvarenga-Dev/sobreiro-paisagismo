## Why

A Sobreiro Paisagismo precisa de uma rota institucional dedicada que aprofunde a história, os valores e a autoria profissional da marca, transformando o contrato visual de `docs/UI-MAP-SOBRE.md` em uma experiência navegável e coerente com a Home existente. A nova página também cria um destino real para quem procura conhecer a empresa antes de iniciar um contato, sem antecipar o fluxo do menu global.

## What Changes

- Criar a rota estática `/sobre` com metadados próprios e composição full-bleed na sequência: hero, essência e valores, perfil profissional, métodos de contato e rodapé.
- Implementar componentes e conteúdo tipado exclusivos da página próximos ao segmento `app/sobre/`, mantendo a rota como Server Component.
- Reutilizar as primitivas e os componentes globais existentes e evoluir apenas contratos pequenos de `SiteFrame`, `SiteHeader`, `LineIcon` e, se necessário, `SiteFooter`, preservando a aparência e o comportamento atuais da Home como padrão.
- Extrair da Home somente os dados realmente globais de cabeçalho, rodapé e contato para um módulo neutro, evitando que `/sobre` dependa de `app/_home/`.
- Reproduzir a direção visual “jardim noturno editorial” do UI MAP com alternância de superfícies, hierarquia tipográfica, fotografia, cards e ornamentos, de forma responsiva e acessível.
- Tratar textos biográficos, credenciais, mídias, assinatura e destinos de contato ainda não confirmados como conteúdo provisório e substituível, sem apresentá-los como dados validados.
- Adicionar testes de composição e semântica para a nova rota e testes de regressão para as extensões compartilhadas.
- Manter explicitamente fora do escopo o menu funcional: esta mudança exibe apenas o gatilho fechado/desabilitado já existente e não cria drawer, painel, navegação expandida, foco preso ou animações de menu.
- Manter fora do escopo integrações com WhatsApp, agenda, formulário, CMS, analytics e qualquer serviço externo; destinos só serão ativados quando estiverem confirmados.

## Capabilities

### New Capabilities

- `about-page-experience`: Define a rota `/sobre`, sua narrativa visual e editorial, o reuso do shell do site, o comportamento responsivo, os estados de conteúdo/contato e os requisitos de acessibilidade da página.

### Modified Capabilities

- Nenhuma. Não há specs principais em `openspec/specs/`; as pequenas extensões do design system são meios de implementação da nova experiência e devem preservar os contratos observáveis da Home.

## Impact

- Novos arquivos em `app/sobre/` para página, componentes locais, conteúdo tipado e testes.
- Extensões compatíveis em `app/_components/`, principalmente no shell, cabeçalho, ícones e possivelmente rodapé.
- Reorganização limitada de dados globais hoje pertencentes a `app/_home/homeContent.ts`, sem mudar o conteúdo observável da Home.
- Novos estilos no sistema CSS nativo e possível inclusão de mídias substituíveis; nenhuma nova biblioteca, API, persistência ou variável de ambiente.
- Validação por TypeScript, Jest, ESLint, build do Next.js e inspeções responsiva e de acessibilidade.
