## Purpose

Permitir que visitantes explorem o portfólio por categoria com resposta local, mantendo os links compartilháveis e o catálogo acessível em navegação documental.

## ADDED Requirements

### Requirement: Categoria resolvida na primeira resposta
O HTML inicial de `/projetos` SHALL refletir a categoria indicada na URL. Categoria ausente, vazia, desconhecida ou repetida SHALL selecionar Todos. Um único valor `todos` SHALL equivaler à ausência do parâmetro. Os resultados SHALL manter a ordem editorial e o canonical SHALL apontar para `/projetos`.

#### Scenario: Acesso direto ou recarga
- **WHEN** a pessoa abre ou recarrega um link válido com `?categoria=paisagismo-comercial`
- **THEN** o HTML inicial contém somente os cards correspondentes e indica a categoria ativa

#### Scenario: Navegação documental
- **WHEN** a pessoa ativa um filtro com JavaScript desativado ou abre seu link em nova aba
- **THEN** o endereço funciona por navegação documental e o HTML inicial corresponde à categoria solicitada

### Requirement: Troca local com histórico e parâmetros preservados
Com JavaScript disponível, a ativação normal de uma categoria na página aberta SHALL atualizar os resultados e a URL sem nova requisição para renderizar a rota nem recarregar o documento. Uma mudança efetiva de categoria SHALL criar uma entrada de histórico. A URL SHALL preservar parâmetros alheios ao filtro, inclusive valores repetidos. Selecionar Todos SHALL remover o parâmetro `categoria`. Voltar e Avançar SHALL restaurar seleção e resultados conforme a URL.

#### Scenario: Troca de categoria
- **WHEN** a pessoa ativa uma categoria diferente em `/projetos?tag=a&tag=b` após a página se tornar interativa
- **THEN** os resultados são atualizados localmente e a URL conserva os dois valores de `tag` e contém um único valor de `categoria`

#### Scenario: Histórico e remoção do filtro
- **WHEN** a pessoa escolhe Todos após filtrar e usa Voltar e Avançar dentro do catálogo
- **THEN** a URL e os resultados restauram os respectivos estados filtrado e completo sem buscar outra renderização da rota

### Requirement: Contexto e feedback acessíveis
A troca local SHALL preservar o foco no filtro acionado e manter a posição de rolagem dentro dos limites da nova página. A categoria ativa SHALL ter indicação visual além da cor e `aria-current="true"`. Uma região persistente SHALL anunciar a categoria e a contagem atualizadas. Uma categoria sem resultados SHALL mostrar mensagem visível e um link Ver todos funcional.

#### Scenario: Categorias com a mesma contagem
- **WHEN** a pessoa usa o teclado para alternar entre duas categorias com a mesma quantidade de projetos
- **THEN** o foco permanece no filtro acionado e a região de status anuncia a nova categoria e a contagem

#### Scenario: Recuperação da lista vazia
- **WHEN** a pessoa seleciona uma categoria válida sem resultados
- **THEN** a categoria continua ativa, a contagem zero é anunciada e Ver todos permite recuperar a coleção sem perder os demais parâmetros
