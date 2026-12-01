## Context

Veja `proposal.md` para a motivação e as specs desta mudança para os contratos observáveis. Hoje `app/projetos/projectsContent.ts` e `app/_home/homeContent.ts` mantêm dados duplicados com URLs do Unsplash, enquanto o catálogo editorial real está em `images/portfolio/catalog.json`.

O catálogo atual organiza 59 imagens em oito projetos. Seus caminhos são relativos ao diretório do catálogo, mas a pasta `images/` não é um diretório público do Next.js. A implementação precisa, portanto, separar fonte editorial e URL pública dos ativos sem perder a organização criada.

## Goals / Non-Goals

**Goals:**

- Ter uma única fonte de verdade para projetos, capas, resumos, categorias e galerias.
- Expor uma seleção independente de exatamente três destaques para a Home, referenciada por IDs do catálogo completo.
- Manter a página de projetos como Server Component, com filtros por URL e fallback acessível do carrossel da Home.
- Validar referências, capas, textos alternativos e ativos locais antes de publicar a mudança.
- Preparar o modelo para uma futura rota de detalhe sem criar essa rota agora.

**Non-Goals:**

- Criar a página individual de projeto, lightbox, CMS, upload ou API.
- Reescrever a identidade visual, o layout do carrossel ou a mecânica existente de filtros além do necessário para o novo catálogo.
- Exibir automaticamente o status editorial como texto público; `status` continua sendo metadado de curadoria até decisão de conteúdo.
- Resolver autoria, licenciamento ou confirmação de obra dos arquivos sinalizados no README do catálogo.

## Decisions

### 1. Manter o JSON editorial como fonte e criar um adaptador tipado

Adicionar um módulo de conteúdo próximo às rotas, como `app/_content/portfolioCatalog.ts`, que importe os dois JSONs, valide sua forma e exponha:

- categorias ordenadas;
- projetos achatados em uma lista para `/projetos`;
- resolução por `projectId` para a Home;
- conversão de caminhos relativos em URLs públicas e `ProjectCardData`.

O adaptador será o único ponto que conhece o formato bruto do JSON. `projectsContent.ts` continuará responsável por conteúdo específico da página, como hero e banner, e deixará de repetir os projetos. `homeContent.ts` continuará reunindo hero, benefícios e demais regiões, mas receberá seus três projetos do adaptador da Home.

Alternativa considerada: importar os JSONs diretamente em cada rota. Rejeitada porque duplicaria validação e permitiria que `/projetos` e a Home interpretassem categorias, caminhos ou overrides de forma diferente.

### 2. Usar referências por ID no catálogo da Home

Criar `images/portfolio/home-catalog.json` com uma lista ordenada de três entradas, cada uma contendo ao menos `projectId` e `order`. O arquivo não repetirá `cover`, `images` ou `alt`; o resolvedor buscará esses dados no catálogo completo.

A seleção inicial será:

1. `residencia-piscina-area-gourmet`;
2. `coffee-comfort`;
3. `jardim-vertical-residencial`.

Alternativa considerada: copiar três registros completos para o catálogo da Home. Rejeitada porque uma troca de capa ou texto exigiria duas edições e poderia criar divergência editorial.

### 3. Publicar os ativos em `public/images/portfolio`

Os arquivos visuais organizados em `images/portfolio` serão disponibilizados em `public/images/portfolio`, preservando os mesmos caminhos relativos usados pelo catálogo. O JSON editorial continua versionado em `images/portfolio`; o adaptador monta URLs no formato `/images/portfolio/<arquivo>` para o navegador.

O conteúdo visual será mantido em uma estrutura equivalente no diretório público para que `next/image` possa resolver as URLs em desenvolvimento e produção. A tarefa de implementação deve escolher uma estratégia de sincronização/movimentação que não deixe duas versões editáveis do mesmo arquivo sem documentação; a opção preferida é mover os ativos para o diretório público e manter no diretório editorial somente os catálogos e a documentação, ajustando os caminhos conforme necessário.

Alternativa considerada: usar imports estáticos individuais para 59 arquivos. Rejeitada porque aumenta o acoplamento, dificulta a leitura do catálogo e torna a futura galeria mais trabalhosa.

### 4. Derivar filtros da taxonomia do catálogo

Os IDs de categoria do catálogo serão a fonte dos filtros. A opção `todos` será sintética e não pertencerá ao JSON. Os filtros continuarão usando o parâmetro `categoria`, normalizando valores desconhecidos para `todos` e preservando parâmetros não relacionados.

As categorias exibidas inicialmente serão: Paisagismo residencial, Paisagismo comercial, Paisagismo de fachada, Rooftop e áreas de lazer elevadas, Jardins verticais, Design de interiores e Conceitos e renders. A categoria de conceitos será visualmente identificável pelo texto editorial do catálogo, mas não será escondida sem uma decisão posterior de curadoria.

Alternativa considerada: manter os filtros antigos e mapear silenciosamente os novos projetos para categorias genéricas. Rejeitada porque perderia tipos de trabalho importantes e faria a URL não representar a taxonomia que a pessoa vê.

### 5. Reusar o contrato de card e preservar destinos honestos

O adaptador preencherá `ProjectCardData` com `src` local, `alt`, dimensões/proporção, `sizes`, posição de recorte, título, categoria exibida e resumo. A `cover` será usada no card; a lista completa ficará no modelo de projeto para a implementação futura da página de detalhes.

Como não há rota individual nesta mudança, os cards não receberão URLs inventadas. A seção da Home continuará tendo a ação explícita para `/projetos`; um card poderá permanecer informativo ou apontar para a listagem geral conforme o comportamento já suportado pelo `ProjectCard`.

### 6. Validar o catálogo em tempo de desenvolvimento/build

O adaptador deverá verificar IDs únicos, categorias existentes, capas presentes, imagens com `alt` não vazio e arquivos/URLs resolvíveis. A validação será determinística e nomeará o projeto e o campo inválido. Para dimensões, a implementação deve enriquecer os metadados dos cards com valores derivados dos arquivos ou usar uma proporção explicitamente definida, sem mascarar arquivo ausente como uma imagem válida.

Alternativa considerada: deixar erros de caminho aparecerem somente no navegador. Rejeitada porque falhas de portfólio são editoriais e devem ser descobertas antes do deploy.

## Risks / Trade-offs

- [A duplicação temporária entre `images/portfolio` e `public/images/portfolio` pode gerar divergência] → executar a migração como uma operação única, documentar a fonte editável e validar que cada caminho do JSON resolve para um único arquivo público.
- [Algumas imagens têm origem ou autoria pendente] → manter os alertas existentes, não transformar `status` em prova de autoria e deixar a publicação final sujeita à revisão editorial.
- [A nova taxonomia altera URLs de filtro existentes] → manter `todos` e documentar os novos slugs; se links antigos forem públicos, adicionar redirecionamento/mapeamento somente quando houver evidência de uso.
- [O catálogo completo inclui conceitos e renders junto de obras fotografadas] → manter a categoria explícita e a sinalização editorial; não remover registros sem autorização.
- [A Home pode mostrar textos de projeto diferentes dos textos do catálogo] → permitir overrides somente no `home-catalog.json`, com fallback para os dados do projeto e testes de precedência.
- [JSON não fornece tipos literais suficientes por inferência] → validar a entrada em um adaptador tipado e manter uniões internas derivadas do catálogo, sem espalhar casts pelos componentes.

## Migration Plan

1. Definir e validar o schema dos dois catálogos, criando o catálogo da Home com os três IDs iniciais.
2. Reorganizar os ativos para uma única localização pública resolvível e atualizar a documentação dos caminhos.
3. Implementar o adaptador tipado, a validação e os testes de integridade dos catálogos.
4. Substituir os dados provisórios de `/projetos`, atualizar filtros e preservar o comportamento de URL/estado vazio.
5. Substituir os três projetos provisórios da Home pela seleção do catálogo da Home, mantendo carrossel, acessibilidade e ação “Ver todos”.
6. Rodar TypeScript, testes, lint funcional e build; revisar visualmente cards, recortes, alt texts e a ordem dos destaques.

O rollback consiste em restaurar os módulos de conteúdo anteriores e remover o adaptador das duas rotas. A migração dos ativos deve ser feita com `git mv` ou operação equivalente rastreável, evitando apagar a única cópia antes de verificar os destinos.

## Open Questions

- Nenhuma questão bloqueante. A revisão de autoria, licenciamento e status editorial dos ativos permanece uma decisão de publicação, não uma mudança na arquitetura proposta.
