## Purpose

Define the reconciled desktop experience for `/projetos` while preserving truthful portfolio content, accessible URL-based filtering, published detail destinations, and safe responsive fallbacks.

## ADDED Requirements

### Requirement: Composição da página integrada ao shell global
A rota `/projetos` SHALL apresentar, nesta ordem, hero, catálogo filtrável, faixa de contato e rodapé global. A Navbar persistente, o skip link, a transição de rota e o rodapé SHALL continuar pertencendo ao shell compartilhado, sem landmarks ou conteúdo global duplicados pela página.

#### Scenario: Pessoa acessa a página de projetos
- **WHEN** `/projetos` é renderizada
- **THEN** existe um único conteúdo principal com hero, catálogo e contato na ordem editorial, seguido por um único rodapé, enquanto a Navbar global permanece fora do conteúdo substituível da rota

#### Scenario: Página é acessada com filtro
- **WHEN** a URL é `/projetos?categoria=<categoria-valida>`
- **THEN** o shell global permanece inalterado e as navegações compartilhadas identificam Projetos como a página atual

### Requirement: Hero editorial sobre mídia verdadeira
O hero SHALL usar mídia informativa do portfólio com texto alternativo apropriado, overlay de contraste, eyebrow `NOSSOS PROJETOS`, um único `h1` com `Projetos que transformam espaços`, apoio editorial e a frase `Mais que espaços, paisagens para uma vida melhor.` como texto HTML. O hero SHALL respeitar a área segura da Navbar e não SHALL exibir o divisor de folha do contrato anterior.

#### Scenario: Hero é renderizado no desktop
- **WHEN** há largura para a composição editorial ampla
- **THEN** introdução e frase complementar ocupam zonas distintas sobre a fotografia, permanecem legíveis e o fragmento `transformam espaços` recebe o acento visual da marca

#### Scenario: Hero é renderizado sem espaço lateral suficiente
- **WHEN** a frase complementar colidiria com o conteúdo principal ou a área segura da mídia
- **THEN** a composição reposiciona ou omite essa frase complementar sem cortar o `h1`, o apoio ou a mídia informativa

### Requirement: Introdução e filtros do catálogo
O catálogo SHALL possuir eyebrow `EXPLORE POR CATEGORIA`, `h2` visível `Encontre o projeto que inspira você.`, navegação rotulada `Categorias de projetos`, os oito filtros na ordem da fonte do catálogo e a nota textual `Natureza, arquitetura e pessoas em harmonia.`. Os filtros SHALL ser links reais de seleção única, com largura intrínseca, quebra integral de linha, alvo mínimo de 44 por 44 pixels e estado atual distinguível semanticamente e além da cor.

#### Scenario: Todos é a seleção inicial
- **WHEN** a pessoa acessa `/projetos` sem uma categoria válida única
- **THEN** `Todos` é o único filtro atual e os oito projetos aparecem na ordem editorial do catálogo

#### Scenario: Categoria é selecionada
- **WHEN** a pessoa ativa um filtro de categoria
- **THEN** a URL passa a representar a seleção, os demais parâmetros são preservados, somente os projetos correspondentes são renderizados no servidor e a troca funciona sem JavaScript

#### Scenario: Filtros não cabem em uma linha
- **WHEN** a largura disponível é menor que a soma das pills
- **THEN** cada pill quebra como unidade para novas linhas sem cortar rótulo, reduzir alvo de interação ou provocar rolagem horizontal da página

### Requirement: Resultado filtrado anunciado e recuperável
O catálogo SHALL manter uma região de status persistente que anuncie de forma polida a categoria e a quantidade após cada filtragem, sem mover foco. Uma coleção vazia SHALL manter introdução, filtros e contato disponíveis e SHALL oferecer uma ação `Ver todos` que remove somente o parâmetro de categoria.

#### Scenario: Categoria muda com a mesma contagem
- **WHEN** a pessoa seleciona outra categoria com igual número de projetos
- **THEN** a mesma região de status atualiza categoria e quantidade e anuncia a mudança sem receber foco

#### Scenario: Categoria não possui resultados
- **WHEN** a coleção filtrada está vazia
- **THEN** a página informa a ausência de projetos e permite voltar a `Todos` preservando os outros parâmetros da URL

### Requirement: Grade xadrez de projetos
Em largura desktop suficiente, a coleção completa SHALL formar uma grade de duas colunas por quatro linhas e cada card SHALL combinar mídia e resumo em metades legíveis. A coleção SHALL aplicar superfícies clara e escura e direção de mídia em padrão xadrez equivalente ao UI Map; a variante visual atribuída a um projeto SHALL permanecer estável quando a coleção for filtrada. A ordem editorial e a associação entre mídia, categoria, título, resumo e destino SHALL permanecer invariáveis.

#### Scenario: Coleção completa é exibida em desktop amplo
- **WHEN** os oito projetos são renderizados com largura suficiente para dois cards divididos por linha
- **THEN** a grade possui duas colunas, quatro linhas e o padrão de direção e superfície corresponde à matriz editorial definida para os oito projetos

#### Scenario: Categoria mostra um subconjunto
- **WHEN** a filtragem remove itens da coleção
- **THEN** os projetos restantes preservam ordem editorial, conteúdo, destino e variante visual atribuída na coleção completa

#### Scenario: Resumo ou título cresce
- **WHEN** o conteúdo de um card exige mais linhas ou o texto é ampliado
- **THEN** o card cresce sem truncamento, sobreposição, distorção da mídia ou perda da associação com o projeto correto

### Requirement: Cards preservam ação e ordem de leitura verdadeiras
Cada projeto SHALL ser um `article` dentro de uma lista. Um projeto publicado SHALL usar um único link envolvendo sua anatomia e comunicar `Ver detalhes`; um projeto sem destino SHALL permanecer informativo, comunicar `Detalhes em breve` e não criar tab stop, cursor ou seta que simule ação. A ordem DOM SHALL manter mídia antes de categoria, título, resumo e destino, mesmo quando a composição desktop posicionar o painel antes da mídia.

#### Scenario: Detalhe publicado está disponível
- **WHEN** um projeto possui destino de detalhe
- **THEN** o card inteiro oferece exatamente um link com foco visível para esse destino e não exibe `Detalhes em breve`

#### Scenario: Detalhe não está disponível
- **WHEN** um projeto não possui destino
- **THEN** o card permanece legível e não entra na sequência de foco nem aponta para contato, fragmento vazio ou rota fictícia

#### Scenario: Card empilha em tela estreita
- **WHEN** não há espaço para duas metades legíveis
- **THEN** a mídia aparece antes do conteúdo na apresentação e na ordem de leitura, independentemente da direção usada no desktop

### Requirement: Faixa de contato full-bleed com fallback seguro
A página SHALL encerrar o catálogo com uma faixa de contato full-bleed nomeada por um `h2`, contendo eyebrow `VAMOS CONVERSAR?`, mensagem `Seu projeto pode ser o próximo.`, apoio, ação principal, ação de conversa e a frase `Projetos que cultivam bem-estar.` como texto HTML. Quando houver mídia local aprovada, ela SHALL ser informativa ou decorativa de acordo com seu papel e receber tratamento de contraste; sem mídia aprovada, a faixa SHALL usar uma superfície verde de alto contraste sem imagem quebrada ou conteúdo ausente.

#### Scenario: Canal principal configurado é e-mail
- **WHEN** WhatsApp não está configurado e o contato global por e-mail está disponível
- **THEN** a ação principal usa o destino real com rótulo coerente e a ação de conversa não promete agendamento automático

#### Scenario: WhatsApp válido está configurado
- **WHEN** o shell fornece um destino oficial de WhatsApp validado
- **THEN** a ação principal pode comunicar `Fale no WhatsApp` e abrir somente esse destino configurado

#### Scenario: Mídia do banner está pendente
- **WHEN** não existe fotografia local aprovada para a faixa
- **THEN** mensagem, ações e frase lateral permanecem completas sobre fallback sólido com contraste AA

### Requirement: Adaptação, acessibilidade e movimento
A página SHALL permanecer utilizável a partir de 320 pixels CSS e com texto ampliado a 200%, sem rolagem horizontal, alturas rígidas ou sobreposições. Hero, catálogo e contato SHALL possuir títulos relacionados por `aria-labelledby`; projetos SHALL usar `h3`; ornamentos SHALL ficar fora da árvore de acessibilidade. Estados interativos SHALL ter foco visível e contraste WCAG 2.2 AA, e movimento reduzido SHALL remover transições não essenciais.

#### Scenario: Viewport possui 320 pixels CSS
- **WHEN** a página é exibida em viewport mobile estreito
- **THEN** introduções, filtros, nota, cards, contato e rodapé empilham sem cortar conteúdo ou exigir rolagem horizontal da página

#### Scenario: Texto é ampliado a 200 por cento
- **WHEN** a pessoa amplia o texto do navegador
- **THEN** regiões e cards crescem no fluxo, rótulos permanecem completos e nenhum conteúdo ou controle fica encoberto

#### Scenario: Movimento reduzido está ativo
- **WHEN** `prefers-reduced-motion: reduce` está habilitado
- **THEN** filtragem, hover e navegação permanecem completas sem animação de grade, parallax ou movimento necessário à compreensão

### Requirement: Compatibilidade das fontes e consumidores existentes
O alinhamento SHALL continuar usando o catálogo versionado como fonte única de categorias, ordem, textos, mídias e publicação. A Home e as páginas de detalhe SHALL preservar sua composição, seus destinos e o layout padrão dos componentes compartilhados. Dados globais de contato, rodapé e redes sociais SHALL mudar somente na respectiva fonte validada, nunca por transcrição do screenshot.

#### Scenario: Home é visitada após a extensão do card
- **WHEN** um card é renderizado sem as variantes exclusivas do catálogo
- **THEN** ele mantém o layout empilhado, a superfície e o comportamento anteriores da Home

#### Scenario: Screenshot diverge do catálogo publicado
- **WHEN** a referência mostra `Detalhes em breve`, copy, ano, crédito ou rede social diferentes das fontes atuais
- **THEN** a página preserva os destinos publicados e os dados validados em vez de substituir fatos por conteúdo do mockup
