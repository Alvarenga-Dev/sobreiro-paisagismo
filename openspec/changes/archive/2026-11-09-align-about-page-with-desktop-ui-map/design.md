## Context

Veja `proposal.md` para a motivação e `specs/about-page-desktop-alignment/spec.md` para o contrato observável. Hoje `/sobre` já é uma rota estática composta por Server Components locais e conteúdo readonly em `aboutContent.ts`, mas o hero ainda contém breadcrumb, a Essência não possui callout nem indicadores, o perfil usa nomes de domínio pessoais (`Founder`/`Portrait`) e o contato não possui introdução editorial.

O CSS nativo já entrega as superfícies, tokens, grids básicos, estados de contato e breakpoints em 40, 56, 68,75 e 80 rem. A Navbar, porém, ainda é fornecida por cada página; a mudança paralela `build-persistent-desktop-navbar` está planejando transferi-la ao layout global. Este desenho deve preservar a rota como Server Component, evitar dependências novas e lidar explicitamente com mídias e afirmações ainda não aprovadas.

## Goals / Non-Goals

**Goals:**

- Reorganizar a implementação local de `/sobre` segundo o UI Map sem duplicar responsabilidades do shell global.
- Tornar callouts, indicadores, mídia institucional, credenciais e introdução de contato conteúdo tipado e substituível.
- Preservar uma ordem DOM linear que produza as grades desktop e também funcione empilhada em larguras menores.
- Manter a página estática, sem JavaScript cliente adicional, e cobrir o novo contrato com testes semânticos e inspeção visual.
- Permitir que ativos e fatos sejam aprovados posteriormente por troca de dados, sem reescrever componentes.

**Non-Goals:**

- Implementar a Navbar persistente, seu indicador ativo, transição de rota ou política de CTA; isso pertence a `build-persistent-desktop-navbar`.
- Definir uma composição mobile específica além do fallback responsivo necessário para não perder ou colidir conteúdo.
- Criar CMS, API, formulário, agendamento, analytics, contador animado, parallax ou animações de entrada.
- Escolher ou licenciar novas fotografias, validar números profissionais/comerciais ou publicar destinos ainda ausentes.
- Extrair componentes locais de `/sobre` para um sistema global sem um segundo consumidor real.

## Decisions

### 1. A integração com o shell será uma dependência ordenada, não uma duplicação local

A implementação de `build-persistent-desktop-navbar` deve ser aplicada antes da etapa final desta mudança. A página será então reduzida ao conteúdo de rota dentro do shell global, sem prop `header`, banner duplicado ou lógica de navegação. O hero apenas reserva o clearance visual previsto pelos tokens do shell; ele não conhece estado ativo, breakpoint ou movimento da Navbar.

Essa ordem evita manter duas versões transitórias da navegação e impede que um componente local passe a depender de detalhes do header. A alternativa de implementar outra Navbar dentro de `/sobre` foi rejeitada porque duplicaria landmarks, fontes de destinos, regras de foco e manutenção.

### 2. O conteúdo continuará readonly e próximo da rota, com estados discriminados para verdade editorial

`aboutContent.ts` permanece a fonte local. Seu contrato será evoluído de forma direta:

- hero: adiciona `eyebrow`, `historyLink` e `statement`;
- Essência: adiciona `mediaCallout` e `metrics`;
- `founder`/`AboutFounderContent`/`PortraitContent`: migram para `team`/`AboutTeamContent`/`TeamMediaContent`;
- contato: adiciona `introduction`;
- indicadores e detalhes sensíveis usam estados explícitos `approved` ou `pendingApproval`/`unavailable`.

Somente itens `approved` podem publicar afirmações factuais. Itens pendentes podem fornecer copy neutra já aprovada ou ser omitidos; componentes não inferem números, pessoa, registro, URL ou biografia. Os três métodos de contato preservam a união discriminada existente, pois ela já impede que o estado indisponível carregue `href`.

A alternativa de deixar strings novas diretamente no JSX foi rejeitada por dificultar aprovação editorial e teste. Uma camada genérica de CMS ou schema externo também foi rejeitada por não existir fonte externa nem segundo consumidor.

### 3. Callouts e frase do hero serão texto HTML real

`Paisagens que inspiram vidas melhores.`, `Natureza que faz sentido` e `Beleza, equilíbrio e propósito em cada detalhe.` serão conteúdo textual no DOM. A aparência manuscrita do hero será aproximada com a tipografia editorial disponível e estilo próprio; não será incorporada a uma fotografia nem dependerá de SVG textual, fonte remota nova ou imagem sem alternativa.

Isso mantém zoom, responsividade, seleção e leitores de tela funcionais. A alternativa de tratar os textos como decoração foi rejeitada porque a referência os apresenta como mensagens legíveis e eles agregam conteúdo editorial.

### 4. A âncora de história usará navegação nativa e destino estável

O link será um único `<a href="#essencia">` com ícone decorativo, e a seção Essência receberá `id="essencia"` e `scroll-margin-top` compatível com o clearance global. Não haverá handler, atraso ou animação própria. A política global de `scroll-behavior` e movimento reduzido continuará valendo.

A alternativa de rolagem imperativa exigiria um Client Component sem benefício funcional e poderia conflitar com foco, histórico e preferências de movimento.

### 5. Cada região terá uma grade própria, mas a ordem do DOM será invariável

O hero continua full-bleed. A Essência será composta por uma primeira grade `mídia → narrativa → indicadores`, seguida pela lista de quatro valores. O perfil institucional será `introdução/identidade → mídia/callout → credenciais`. O contato será `título → bloco de introdução e métodos`. CSS Grid definirá áreas apenas em larguras que comportem o conteúdo; não haverá `order` visual.

Callouts usam posicionamento sobreposto somente quando a área reservada e o recorte suportarem a composição. Antes de qualquer colisão eles voltam ao fluxo. Imagens continuam com dimensões intrínsecas, `aspect-ratio`, `object-fit` e `object-position`; se um ativo falhar, a superfície de fallback conserva contraste e estrutura. Nenhuma seção recebe altura fixa.

A alternativa de reproduzir coordenadas do screenshot foi rejeitada porque o arquivo de 907 × 1735 px não comprova densidade, viewport CSS ou crescimento de conteúdo.

### 6. O perfil será renomeado integralmente para o domínio institucional

`FounderSection`, classes `founder*`, atributos `data-region="founder"` e rótulos acessíveis pessoais serão substituídos por nomes `TeamProfileSection`/`teamProfile*` e `data-region="team-profile"`. A mídia será botânica configurável e não receberá semântica de retrato quando não identifica uma pessoa. Credenciais continuam uma lista textual com ícones decorativos e detalhes pendentes claramente modelados.

Manter aliases pessoais temporários foi rejeitado porque perpetuaria uma interpretação incorreta do conteúdo e tornaria testes e documentação ambíguos. Como os componentes são locais à rota, a renomeação pode ser atômica sem API pública de compatibilidade.

### 7. A mudança estenderá tokens somente por função e manterá o CSS no sistema atual

Serão reutilizados os tokens forest/ivory/olive, largura de conteúdo, gutters, hairlines, raios, foco, camadas e movimento já definidos. Novos aliases só serão criados quando houver um papel recorrente — por exemplo, largura da coluna de indicadores ou superfície de callout — e serão nomeados semanticamente. Os seletores continuarão no `globals.css`, próximos ao bloco de `/sobre`, sem introduzir CSS Modules ou biblioteca de estilos.

Breakpoints serão escolhidos por testes de colisão sobre os pontos existentes sempre que possível: base empilhada, composição intermediária a partir de 40 rem, perfil e valores amplos a partir de 56 rem e contato assimétrico quando houver largura útil. A mudança não assume que 907 pixels do screenshot equivalem a 907 CSS pixels.

### 8. Testes separarão contrato semântico de validação visual

Jest/Testing Library verificará ordem das regiões, único `h1`, ausência do breadcrumb, eyebrow, destino da âncora, listas e quantidades, nomenclatura institucional, estados editoriais e de contato e ausência de um header local duplicado após a integração do shell. Testes de componentes cobrirão indicador aprovado versus pendente e mídia configurada versus fallback.

A inspeção visual verificará desktop de referência disponível, 1440 px, largura de colisão e 320/640 px como salvaguarda. Também serão conferidos overflow, recortes, sobreposições, foco, contraste e movimento reduzido. Snapshot amplo foi rejeitado porque seria frágil para ajustes editoriais e não comprovaria acessibilidade ou comportamento.

## Risks / Trade-offs

- [A Navbar ainda está em outra mudança incompleta] → aplicar `build-persistent-desktop-navbar` primeiro e limitar esta mudança a remover o header local e consumir o shell resultante.
- [O contrato antigo exige breadcrumb e perfil pessoal] → tratar esta mudança como reconciliação sucessora, atualizar testes/documentação e registrar a divergência enquanto `about-page-experience` não estiver sincronizada em `openspec/specs/`.
- [Fotografias finais e pontos focais não estão aprovados] → preservar contratos de mídia e fallbacks, não introduzir novos ativos remotos e validar novamente quando arquivos finais forem fornecidos.
- [`+100` e `100%` podem ser afirmações não comprovadas] → modelar aprovação por item e não renderizar valores pendentes como fatos.
- [Callouts sobrepostos podem cortar em traduções ou larguras limite] → reservar espaço e movê-los ao fluxo antes da colisão, sem truncar conteúdo.
- [Alterações em `globals.css` podem afetar outras rotas] → manter seletores sob classes locais, reutilizar tokens e executar a suíte completa, build e inspeção das rotas existentes.
- [Omitir indicadores pendentes altera o equilíbrio visual] → a grade aceita quantidade variável e mantém a coluna somente quando houver itens publicáveis.

## Migration Plan

1. Concluir e validar `build-persistent-desktop-navbar`, estabelecendo o shell global e removendo a API de header por página.
2. Atualizar testes de `/sobre` para o novo contrato semântico e criar casos unitários para estados editoriais antes de alterar a apresentação.
3. Migrar `aboutContent.ts` e renomear atomicamente o domínio de perfil pessoal para institucional.
4. Evoluir hero, Essência, perfil e contato, mantendo Server Components e navegação nativa.
5. Ajustar CSS e tokens locais, depois atualizar `docs/DESIGN-SYSTEM.md` com composição, estados e acessibilidade.
6. Executar TypeScript, Jest, ESLint e build; inspecionar visualmente as larguras definidas e auditar teclado/contraste.

Rollback: reverter os commits locais desta mudança restaura os componentes e o conteúdo anterior de `/sobre`; a Navbar global pode permanecer porque é uma capacidade independente. Se a integração do shell ainda não estiver disponível, não remover o header local até que a etapa 1 tenha sido concluída.

## Open Questions

- Quais arquivos finais, licenças, dimensões, crops e pontos focais serão aprovados para hero, processo e perfil botânico?
- `+100` e `100%` possuem fonte e autorização editorial para publicação?
- Qual rótulo e destino globais serão aprovados para o CTA da Navbar? A decisão permanece em `build-persistent-desktop-navbar` e não altera os componentes locais desta mudança.
