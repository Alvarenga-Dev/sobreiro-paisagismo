## Why

A rota `/sobre` já existe, mas sua composição desktop ainda representa o contrato anterior: breadcrumb no hero, perfil modelado como fundadora, ausência de chamada de história, callouts, indicadores e introdução de contato. O novo `docs/UI-MAP-SOBRE-DESKTOP.md` define uma direção institucional mais precisa e precisa ser reconciliado com o código sem publicar fatos, mídias ou destinos ainda não aprovados.

## What Changes

- Alinhar a composição desktop de `/sobre` à sequência e à direção editorial do UI Map: hero fotográfico, essência com mídia/narrativa/indicadores, quatro valores, perfil institucional da equipe, contatos e rodapé global.
- Substituir o breadcrumb visível do hero por eyebrow, adicionar a âncora nativa `Conheça nossa história` para a seção Essência e suportar a frase editorial sobre a mídia sem introduzir animação não comprovada.
- Evoluir o conteúdo tipado da Essência com callout de mídia e três indicadores, mantendo afirmações numéricas pendentes fora da publicação até aprovação editorial.
- Migrar o domínio local de fundadora/retrato para equipe/perfil institucional, com mídia botânica configurável, callout e credenciais que possam permanecer explicitamente pendentes ou ser omitidas.
- Adicionar texto introdutório à seção de contato e preservar os estados verdadeiros dos três métodos: link único quando configurado e superfície informativa não focável quando indisponível.
- Reorganizar CSS, recortes de mídia e breakpoints para reproduzir a composição desktop sem alturas fixas, preservando ordem DOM, responsividade mínima, foco visível, contraste e movimento reduzido.
- Integrar a rota ao shell persistente definido pela mudança `build-persistent-desktop-navbar`, removendo o header local somente quando esse contrato global estiver disponível; a implementação da Navbar permanece fora deste escopo.
- Atualizar testes semânticos, de conteúdo, estados de contato e regressão da rota, além da documentação de design system afetada.

## Capabilities

### New Capabilities

- `about-page-desktop-alignment`: Define a experiência desktop reconciliada de `/sobre`, incluindo hero, âncora de história, Essência, indicadores editoriais, valores, perfil institucional, contatos e sua integração acessível com o shell global.

### Modified Capabilities

- Nenhuma. Não há especificações principais publicadas em `openspec/specs/`; o contrato anterior de `about-page-experience` permanece em uma mudança concluída ainda não sincronizada.

## Impact

- Afeta `app/sobre/page.tsx`, `app/sobre/aboutContent.ts`, os componentes locais de `/sobre`, testes da rota e os estilos/tokens relacionados em `app/globals.css` e `docs/DESIGN-SYSTEM.md`.
- Pode exigir pequenas extensões reutilizáveis em primitivas existentes, mas não transfere conteúdo local para componentes globais nem duplica navegação, rodapé ou contatos compartilhados.
- Depende da composição global planejada em `build-persistent-desktop-navbar` para retirar o header por rota; deve continuar implementável e testável sem acoplar comportamento da Navbar aos componentes da página.
- Não adiciona bibliotecas, Client Components, API, CMS, formulário, analytics, animação de contadores, URLs fictícias, fatos profissionais não validados ou novos ativos remotos sem aprovação.
