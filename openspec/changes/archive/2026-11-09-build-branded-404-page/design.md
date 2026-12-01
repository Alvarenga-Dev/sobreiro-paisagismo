## Context

O App Router ainda não possui `app/not-found.tsx`. O único estado 404 próprio está em `app/projetos/[slug]/not-found.tsx`, onde a rota monta `SiteFrame`, `SiteHeader` e `SiteFooter` ao redor de uma mensagem simples. O shell full-bleed, os controles, a tipografia, os ícones lineares e o conteúdo institucional já são compartilhados; o asset “404 no jardim” ainda não existe no repositório. Consulte `proposal.md` para a motivação e `specs/branded-not-found-experience/spec.md` para o contrato observável.

A mudança também convive com evoluções independentes do header desktop e da página Sobre. Por isso, o 404 deve consumir as APIs públicas do shell em vez de antecipar ou duplicar essas entregas.

## Goals / Non-Goals

**Goals:**

- Fornecer uma única composição compartilhada para o 404 global e a variante de projeto, mantendo cada arquivo especial do App Router pequeno.
- Preservar Server Components e conteúdo estático, sem JavaScript de cliente específico para o erro.
- Implementar a mudança de composição desktop/mobile com CSS orientado pela capacidade do conteúdo.
- Tornar mensagem, navegação e contato independentes do asset editorial.
- Manter dados de contato e rodapé ligados a `siteContent` como fonte única.

**Non-Goals:**

- Alterar o contrato global de `SiteFrame`, redesenhar header/footer ou implementar a Navbar desktop pendente.
- Criar busca, sugestão automática de URL, telemetria, formulário ou redirecionamento.
- Transformar elementos desenhados dentro da ilustração em componentes ou controles.
- Adicionar animação própria, biblioteca de estilos ou dependência de runtime.

## Decisions

### 1. Compartilhar a vista completa do erro entre os arquivos `not-found`

Criar um componente compartilhado, por exemplo `app/_components/NotFoundView.tsx`, responsável pelo shell e pelo conteúdo 404. `app/not-found.tsx` fornece os defaults globais; `app/projetos/[slug]/not-found.tsx` fornece somente a variante editorial do portfólio. A API deve aceitar um objeto de copy tipado, sem flags booleanas que multipliquem combinações.

Isso garante que header, footer, ações, semântica e layout evoluam em um único lugar e é justificado pelos dois consumidores reais. A alternativa de duplicar a árvore em cada arquivo é simples no início, mas cria divergência imediata. A alternativa de o 404 de projeto apenas reexportar o global elimina a copy contextual permitida e torna a intenção da rota menos explícita.

### 2. Manter conteúdo editorial próximo do componente e dados institucionais em `siteContent`

Defaults globais e a variante de projeto ficam em um pequeno módulo tipado próximo ao componente compartilhado, ou no próprio componente enquanto permanecer legível. Destinos institucionais, e-mail, navegação e rodapé continuam vindo de `siteContent`. A ação terciária deriva de um canal real configurado e seu rótulo descreve esse canal; ela não reutiliza o rótulo de WhatsApp para um `mailto:`.

A alternativa de copiar strings e URLs para os dois arquivos `not-found.tsx` facilitaria inconsistências. Generalizar um CMS ou um construtor de páginas seria desproporcional ao conteúdo estático atual.

### 3. Preservar uma árvore semântica estável e usar áreas de grid para composição

Dentro da seção nomeada pelo `h1`, a ordem do conteúdo será breadcrumb, mensagem, artwork/epílogo e ações. Em telas estreitas essa é também a ordem visual. Em telas amplas, CSS Grid posiciona mensagem e ações na coluna esquerda e artwork/epílogo na direita, sem duplicar conteúdo e sem alterar a ordem dos elementos focáveis.

O breakpoint começa como hipótese próxima de `64rem`, mas deve ser movido para o ponto em que as duas colunas deixam de caber com título, botões e arte íntegros. A alternativa de detectar dispositivo no React adicionaria JavaScript e produziria decisões frágeis. A alternativa de duas árvores DOM por viewport duplicaria landmarks, copy e destinos para tecnologia assistiva.

### 4. Usar primitivas existentes, com extensões somente quando o contrato exigir

O `h1` usa `DisplayHeading`; o apoio usa `SupportingCopy`; Início e Projetos usam `ButtonLink` dentro de `ActionGroup`; ícones usam `LineIcon`. O ícone `grid` já existe, portanto nenhuma extensão é necessária para a ação de Projetos. O breadcrumb permanece local ao 404 até surgir um segundo consumidor com o mesmo contrato, porque semelhança visual isolada não justifica uma nova primitiva.

O shell é `SiteFrame` `fullBleed`, com `SiteHeader` na apresentação global vigente e `SiteFooter` alimentado por `siteContent.internalFooter`. Não haverá cópia local de header ou footer. Criar variantes exclusivas para aproximar o mockup sacrificaria consistência do site e conflitaria com mudanças globais em andamento.

### 5. Publicar a arte como asset local responsivo e decorativo

O asset aprovado será armazenado sob `public/images/not-found/` com dimensões intrínsecas conhecidas e renderizado pela solução de imagem já usada no projeto. Por padrão, a imagem recebe alternativa vazia porque “Erro 404”, o título e a explicação já transmitem o significado. As placas permanecem pixels não interativos. `object-fit: contain`, `sizes` e uma proporção reservada evitam cortes e saltos de layout.

Se um arquivo não preservar a narrativa nos extremos de largura, serão fornecidas variantes desktop/mobile equivalentes via art direction, mantendo o mesmo texto alternativo e uma única unidade semântica. Um único arquivo é preferido primeiro por reduzir peso e complexidade; CSS que recorta números, pássaro ou ferramentas não é aceitável. A mensagem e as ações não dependem do carregamento da imagem, então um erro do asset degrada apenas a ornamentação.

### 6. Fazer a acessibilidade parte da estrutura, não uma camada posterior

O breadcrumb será um `nav` nomeado com lista ordenada; o link de casa terá nome acessível “Início” e o item atual usará `aria-current="page"`. Haverá um único `h1`, “Erro 404” textual, seção ligada ao título e ícones decorativos nos links já nomeados. Controles preservam o alvo mínimo e foco visível definido pelas primitivas. Decorações botânicas ficam fora da árvore acessível e sem eventos de ponteiro.

Nenhum foco será movido na montagem. A página herda `RouteTransition`, `MobileNavigation` e as regras globais de redução de movimento, sem animação própria. Usar ARIA para corrigir elementos genéricos foi rejeitado em favor de links, listas, navegação e títulos nativos.

### 7. Verificar comportamento com testes de contrato e inspeção visual

Os testes Jest/Testing Library renderizam a vista global e a variante de projeto para verificar um `h1`, landmarks, breadcrumb, ordem e destinos dos links, consumo do contato configurado, ausência de WhatsApp falso, imagem não interativa e não exposição de estado de publicação. Os testes existentes do detalhe de projeto serão atualizados para o novo contrato.

Responsividade, zoom, recorte do asset, foco, contraste e movimento reduzido exigem inspeção visual em 320, 390, 768, 1024 e 1440 px, além de teclado e zoom de 200%. Testes baseados apenas em snapshots foram descartados porque não validam destinos, nomes acessíveis nem falhas de composição.

## Risks / Trade-offs

- [O asset final ainda não foi aprovado] → Tratar sua produção/aprovação como tarefa anterior à integração visual e manter conteúdo e ações independentes da mídia.
- [Mudanças simultâneas no header ou na página Sobre podem tocar `globals.css`] → Isolar seletores sob a região 404, reutilizar tokens e resolver conflitos sem copiar o shell.
- [Um breakpoint fixo pode falhar com zoom ou copy maior] → Escolher o ponto pela falha real do conteúdo e validar os extremos antes de concluir.
- [Compartilhar a vista completa pode criar uma API genérica demais] → Limitar props a um objeto de copy e ao contexto atual; não expor slots ou variantes sem consumidor.
- [A ilustração pode aumentar o peso da resposta] → Preferir formato otimizado, dimensões adequadas e `sizes` corretos; evitar múltiplas fontes salvo quando o recorte exigir.
- [A transição visual entre 404 global e de projeto pode divergir por configuração de rota] → Testar ambos os arquivos especiais diretamente e manter a árvore compartilhada no mesmo componente.

## Migration Plan

1. Produzir ou aprovar o asset e registrar origem, licença, dimensões e variantes necessárias.
2. Introduzir o conteúdo tipado e a vista compartilhada sem remover ainda o 404 de projeto.
3. Adicionar `app/not-found.tsx` e validar uma URL global inexistente no ambiente de produção local.
4. Migrar `app/projetos/[slug]/not-found.tsx` para a vista compartilhada e atualizar seus testes.
5. Aplicar os estilos responsivos e concluir validações funcionais, visuais e de acessibilidade.

O rollback consiste em remover o `app/not-found.tsx` global e restaurar o conteúdo anterior do `not-found.tsx` de projetos; não há migração de dados, API nem estado persistente.

## Open Questions

- Qual será a origem aprovada, a licença, o formato e as dimensões finais da ilustração “404 no jardim”? Essa escolha deve ser fechada antes da integração do asset, mas não altera o contrato, a arquitetura ou a divisão das tarefas.
