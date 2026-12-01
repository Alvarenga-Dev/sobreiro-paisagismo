## Why

A Home possui um UI MAP detalhado, mas a implementação atual ainda é uma página inicial mínima, sem os tokens e componentes necessários para reproduzir essa direção visual de forma consistente. Precisamos transformar o mapa em um design system implementável e documentado antes de expandir o site, evitando estilos duplicados, contratos incompletos e componentes exclusivos demais para serem reutilizados.

## What Changes

- Consolidar foundations de cor, tipografia, espaçamento, dimensões, raios, bordas, sombras, camadas e movimento em tokens semânticos no CSS nativo do projeto.
- Implementar e documentar todas as primitivas identificadas no UI MAP Home: `ButtonLink`, `SectionHeading`, `DisplayHeading`, `SupportingCopy`, `LineIcon`, `CardSurface`, `PaginationDots`, `BrandLockup`, `BrandEmblem` e `BotanicalDecoration`.
- Implementar e documentar todos os componentes compostos: `ContactButton`, `SecondaryButton`, `MenuTrigger`, `ActionGroup`, `BenefitCard`, `ProjectCard`, `SectionAction`, `MediaFrame`, `QuoteCard`, `MediaQuoteComposite`, `BannerMessage`, `FooterBrand`, `FooterNavGroup`, `SocialLinks` e `LegalBar`.
- Implementar todos os componentes estruturais e de seção: `SiteFrame`, `SiteHeader`, `HeroSection`, `HeroBackdrop`, `HeroContent`, `BenefitsPanel`, `ProjectsSection`, `ProjectCarousel`, `AboutPanel`, `ContactBanner` e `SiteFooter`, além da composição `HomePage`.
- Compor a Home com as oito regiões e a sequência visual definidas no UI MAP, usando dados locais tipados e preservando Server Components, exceto nas menores fronteiras que exigirem interação.
- Definir variantes, tamanhos, estados, comportamento responsivo, foco, teclado, semântica e redução de movimento para cada componente aplicável.
- Criar documentação do design system com catálogo, propriedade dos componentes, APIs, exemplos, recomendações de uso e lacunas de ativos ou decisões de marca.
- Adicionar testes para os contratos reutilizáveis e validar TypeScript, build, acessibilidade essencial e comportamento nas faixas responsivas definidas.

## Capabilities

### New Capabilities

- `design-system-foundations`: Define os tokens semânticos e as regras visuais, responsivas, de foco e de movimento que sustentam todos os componentes.
- `home-ui-components`: Define o catálogo completo de primitivas, componentes compostos e seções do UI MAP Home, incluindo APIs, variantes, estados, semântica e documentação.
- `home-page-composition`: Define a composição da Home com todas as regiões, conteúdo local tipado, responsividade, mídia e limites de interatividade observados ou inferidos do UI MAP.

### Modified Capabilities

- Nenhuma. O repositório ainda não possui especificações principais para essas capacidades.

## Impact

- Afeta `app/globals.css`, `app/color-tokens.css`, `app/layout.tsx`, `app/page.tsx` e novos componentes compartilhados ou colocalizados com a Home.
- Adiciona documentação do design system e testes/configuração de testes conforme o primeiro conjunto de componentes reutilizáveis for criado.
- Não requer API, CMS, persistência, estado global ou nova tecnologia de estilos; eventuais integrações de WhatsApp, analytics e conteúdo de menu permanecem fora do escopo.
- Depende da resolução progressiva das lacunas do UI MAP (ativos oficiais, tipografia licenciada, destinos de CTA e confirmação do comportamento do carrossel) sem bloquear a construção dos contratos que aceitam conteúdo e mídia substituíveis.
