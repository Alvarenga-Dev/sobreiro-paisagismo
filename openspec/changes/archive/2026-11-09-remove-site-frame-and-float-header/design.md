## Context

Veja `proposal.md` para a motivação e `specs/viewport-shell-layout/spec.md` para o contrato observável. Atualmente `.siteFrame` cria a moldura por meio de `--gutter-page`, largura máxima de `94rem`, margem automática, borda, raio e sombra. `.siteHeader` fica no fluxo normal, ocupa toda a largura interna desse frame e possui apenas borda inferior. O hero vem logo depois e já controla mídia, overlay e conteúdo por camadas.

A implementação deve continuar em CSS nativo global, preservar Server Components e reutilizar tokens funcionais. Não há necessidade de dependência, estado de cliente ou mudança na API de conteúdo.

## Goals / Non-Goals

**Goals:**

- Separar o papel estrutural de `SiteFrame` do antigo tratamento visual de moldura.
- Fazer o cabeçalho flutuar sobre o hero sem perder semântica, contraste ou previsibilidade responsiva.
- Criar uma regra de clearance que resista a mudanças de largura e conteúdo, sem depender de coordenadas copiadas do print.
- Manter a alteração pequena e reversível, concentrada nos estilos do shell, cabeçalho e hero.

**Non-Goals:**

- Tornar a navbar fixa ou sticky durante a rolagem.
- Alterar logo, tipografia, fotografia, textos, CTAs, menu ou sequência das seções.
- Remover bordas e raios que pertencem a cards, controles ou painéis internos.
- Redesenhar as demais composições responsivas da Home.

## Decisions

### 1. Preservar `SiteFrame` como proprietário semântico e remover apenas sua moldura visual

`SiteFrame` continuará envolvendo skip link, header, main e footer, mas sua caixa será full-bleed: largura de 100%, altura mínima do viewport e margem, borda, raio e sombra externos zerados. O `overflow: clip` e a superfície escura podem permanecer para conter decoração e fornecer fallback entre seções.

Isso mantém a API e a ordem semântica existentes, além de evitar uma refatoração estrutural sem benefício. Remover o componente ou mover o header para `page.tsx` foi rejeitado porque o problema é visual, não de responsabilidade React.

### 2. Posicionar a navbar de forma absoluta dentro do shell

O shell continuará `position: relative`; a navbar passará a `position: absolute`, com `inset-block-start` e `inset-inline` definidos por tokens responsivos próprios. A caixa receberá borda em todos os lados, raio de painel, fundo escuro suficientemente opaco e o z-index já reservado para decoração/interface.

O posicionamento absoluto produz a sobreposição demonstrada pela referência sem fazê-la acompanhar a rolagem. `fixed` e `sticky` foram rejeitados porque acrescentariam persistência não solicitada, poderiam cobrir seções posteriores e exigiriam novos contratos de rolagem e foco.

### 3. Dar ao header um sistema de inset independente dos gutters de conteúdo

Um token funcional específico, como `--inset-floating-header`, controlará os recuos laterais e superior com `clamp()`, incluindo um valor compacto para 320 pixels CSS. `--gutter-page` deixará de representar margem externa e deverá ser removido se ficar sem consumidores; `--gutter-section` continuará controlando o conteúdo interno das seções.

Separar esses papéis impede que uma futura alteração de espaçamento editorial reintroduza a moldura global ou desalinhe a navbar. Reutilizar `--gutter-section` para ambos foi rejeitado porque o inset flutuante e o gutter editorial possuem responsabilidades diferentes.

### 4. Reservar clearance no hero em vez de inserir um spacer no DOM

O hero receberá padding superior mínimo calculado a partir do inset superior, da altura mínima do cabeçalho e de um espaço de segurança. A mídia absoluta e seu overlay continuarão preenchendo toda a área do hero, enquanto a área de layout disponível para `heroContent` começa abaixo da navbar. A altura mínima do header será expressa por token ou custom property compartilhada com esse cálculo.

Essa abordagem preserva a ordem DOM `header → main` e não adiciona marcação sem significado. Confiar apenas na altura atual do hero ou em offsets fixos no texto foi rejeitado porque quebras de linha e ampliação de fonte poderiam gerar sobreposição.

### 5. Manter a adaptação interna existente e validar o breakpoint pelo conteúdo

O comportamento atual que oculta `.siteHeader__contact` abaixo da largura em que as ações deixam de caber será preservado. Marca e menu continuam em uma linha, com seus tamanhos mínimos de toque; o inset e os tamanhos compactos serão calibrados em 320, 375/390, tablet e desktop. Nenhum elemento será reduzido abaixo do mínimo acessível para reproduzir o print.

A referência visual orienta relações — header destacado, inset e hero visível ao redor —, não medidas pixel-perfect, pois a largura CSS e a escala do arquivo não são conhecidas.

### 6. Verificar o contrato visual no navegador e manter testes focados em comportamento

Testes React existentes continuarão verificando landmarks, ordem, CTAs e controle de menu. Só será adicionado ou alterado teste automatizado se houver um comportamento semântico observável; classes e coordenadas CSS não serão tratadas como API. O contrato full-bleed e a ausência de obstrução serão validados em navegador por inspeção responsiva e screenshots nas larguras definidas.

## Risks / Trade-offs

- [O header absoluto pode cobrir o hero quando texto ou fonte crescer] → usar clearance calculado no próprio hero e testar quebra de texto e zoom.
- [Painéis claros com raios próprios podem revelar o fundo escuro nos cantos] → preservar esse tratamento apenas onde já pertence à seção e confirmar que não recria uma moldura contínua.
- [O fundo translúcido pode perder contraste sobre uma fotografia clara] → manter a variante escura forte e validar contraste; aumentar opacidade antes de alterar cores da marca.
- [Remover a largura máxima aumenta muito as áreas de mídia em monitores largos] → permitir full-bleed nas superfícies, mas preservar limites de leitura e gutters internos já existentes.
- [A borda arredondada da navbar pode ser recortada] → manter o inset maior que a espessura da borda e testar o viewport mínimo sem overflow.

## Migration Plan

1. Introduzir os tokens de inset e altura do cabeçalho e remover o token de gutter externo quando não tiver mais consumidores.
2. Simplificar a caixa de `SiteFrame` para full-bleed sem alterar sua marcação ou props.
3. Aplicar o posicionamento flutuante e a superfície completa à navbar.
4. Adicionar o clearance do hero e ajustar apenas os breakpoints necessários para 320 pixels CSS e para a exibição do CTA.
5. Executar verificações automatizadas e inspeção visual responsiva, comparando o desktop sem moldura e o mobile com navbar flutuante.

O rollback consiste em restaurar os estilos anteriores de `.siteFrame`, `.siteHeader` e `.homeHero`; não há migração de dados, API ou conteúdo.
