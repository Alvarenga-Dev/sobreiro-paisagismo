## Purpose

Transformar o contrato visual do UI MAP em uma Home completa, responsiva e acessível que apresente a marca, projetos e serviços e conduza a pessoa visitante ao contato.

## ADDED Requirements

### Requirement: Composição completa e ordenada da Home
`HomePage` SHALL renderizar, dentro de `SiteFrame`, cabeçalho, hero, benefícios, projetos, bloco Sobre, banner de contato e rodapé nessa ordem. A sequência cromática SHALL preservar `escuro → imagem escurecida → claro → escuro → claro → escuro`, com os painéis claros tocando as laterais internas do frame e usando cantos generosos.

#### Scenario: Pessoa acessa a rota inicial
- **WHEN** a Home termina de renderizar
- **THEN** as oito regiões do UI MAP estão presentes na ordem definida e apresentam títulos ou nomes acessíveis adequados a seus papéis

### Requirement: Conteúdo desacoplado da estrutura
A Home SHALL obter benefícios, projetos, citação, grupos do rodapé, links e textos repetidos de objetos ou listas locais tipados. A estrutura dos componentes SHALL NOT depender de uma fotografia, quantidade fixa de caracteres ou redação específica para preservar dimensões e contraste.

#### Scenario: Conteúdo editorial é substituído
- **WHEN** textos, links ou imagens locais são trocados por outros valores válidos
- **THEN** a página mantém a mesma estrutura, hierarquia semântica e composição responsiva sem alteração da marcação dos componentes

### Requirement: Composição mobile de referência
Na faixa mobile de referência, a Home SHALL preservar o cabeçalho em uma linha, o conteúdo do hero alinhado à esquerda, cinco benefícios e três projetos visíveis na região correspondente, o bloco Sobre em duas colunas, o banner horizontal e o rodapé em grade compacta, sem reduzir alvos de toque ou legibilidade.

#### Scenario: Home é exibida no mobile de referência
- **WHEN** a largura corresponde à composição comprovada pelo UI MAP
- **THEN** a densidade horizontal, a alternância de superfícies e as relações entre mídia e texto permanecem equivalentes ao contrato visual

### Requirement: Adaptação para outras larguras
Em celulares mais estreitos, a Home SHALL priorizar overflow horizontal para coleções e quebra controlada para cabeçalho, Sobre, banner e rodapé. Em tablet e desktop, a Home SHALL ampliar gutters, limites de largura e respiro, preservando a ordem e as famílias de superfície em vez de escalar a tela como uma imagem fixa.

#### Scenario: Viewport é mais estreito que a referência
- **WHEN** a composição horizontal deixaria texto ilegível, alvos menores que 44 pixels ou conteúdo sobreposto
- **THEN** coleções permitem rolagem e os demais blocos quebram de forma controlada sem perda ou corte de conteúdo

#### Scenario: Viewport é tablet ou desktop
- **WHEN** há espaço adicional disponível
- **THEN** o conteúdo ganha respiro e limites de largura adequados sem alterar a sequência narrativa ou produzir áreas desproporcionalmente ampliadas

### Requirement: Mídia responsiva e estável
Fotografias da Home SHALL reservar proporção antes do carregamento, declarar texto alternativo conforme sua função e aplicar recorte apropriado ao componente e ao viewport. O hero SHALL usar overlay que preserve contraste do conteúdo à esquerda, e ornamentos botânicos SHALL permanecer decorativos.

#### Scenario: Imagem carrega lentamente ou falha
- **WHEN** uma mídia ainda não terminou de carregar ou não está disponível
- **THEN** seu espaço permanece estável e o conteúdo textual e os controles continuam legíveis e utilizáveis

#### Scenario: Hero usa fotografia clara
- **WHEN** o backdrop possui áreas luminosas atrás do conteúdo
- **THEN** o overlay mantém contraste AA para título, texto e ações sem ocultar completamente a fotografia

### Requirement: Navegação e conversão configuráveis
Todos os CTAs e links da Home SHALL receber destinos válidos por conteúdo configurável e comunicar seu propósito em português do Brasil. A composição SHALL permitir substituir destinos provisórios por WhatsApp ou páginas internas sem alterar os componentes, mas não SHALL incluir analytics, formulário, CMS ou integração externa nesta mudança.

#### Scenario: Destino definitivo de contato é definido depois
- **WHEN** o endereço de contato muda de um valor provisório para WhatsApp ou outra URL válida
- **THEN** todos os `ContactButton` podem usar o novo destino por configuração de conteúdo sem mudança estrutural

### Requirement: Semântica e leitura da página
A Home SHALL usar marcos e elementos HTML semânticos, um único título principal e seções relacionadas a títulos por `aria-labelledby` quando aplicável. A ordem do DOM SHALL acompanhar a ordem visual e SHALL manter todo conteúdo essencial acessível sem depender de decoração ou interação por apontador.

#### Scenario: Pessoa percorre a Home com tecnologia assistiva
- **WHEN** a página é navegada por marcos, títulos, listas e links
- **THEN** regiões, hierarquia de títulos, coleções e destinos são anunciados em uma ordem coerente com a narrativa visual

