## 1. Preparação do catálogo

- [ ] 1.1 Criar a geração determinística do manifesto de dimensões a partir do catálogo editorial. Reportar o campo e o caminho para referências ausentes ou inválidas.
- [ ] 1.2 Integrar a geração aos fluxos de build e desenvolvimento. Garantir que as validações locais que importam o manifesto possam rodar em um checkout limpo e documentar sua regeneração após trocar mídia.
- [ ] 1.3 Fazer o catálogo em execução consumir o manifesto. Retirar a verificação de existência e a leitura dos arquivos de imagem desse módulo, preservando capas, galerias, enquadramentos e publicação.

## 2. Filtros da página Projetos

- [ ] 2.1 Manter a resolução da seleção inicial no servidor e passar à grade interativa apenas a taxonomia e os dados necessários aos cards.
- [ ] 2.2 Implementar a troca local com links reais, histórico nativo e sincronização com a query. Preservar parâmetros repetidos, suportar Voltar e Avançar e evitar requisições de prefetch para os destinos dos filtros.
- [ ] 2.3 Preservar foco, rolagem, indicação de categoria ativa e anúncio persistente de resultados. Conferir o link Ver todos e a convivência com a transição global.

## 3. Validação e documentação

- [ ] 3.1 Com Node 24 e npm 11, validar o build em checkout limpo com `NEXT_PUBLIC_SITE_URL` ausente. Conferir a regeneração das dimensões após substituir uma imagem e o diagnóstico de referência inválida.
- [ ] 3.2 Executar as validações relevantes do repositório. Conferir a mídia da Home, da listagem e dos detalhes e o canonical da listagem com e sem filtro.
- [ ] 3.3 Em navegador, conferir acesso direto, recarga, parâmetros repetidos, categoria inválida, cliques e teclado, nova aba, JavaScript desativado e Voltar e Avançar. Registrar na aba Rede se as trocas locais e seu histórico dispensam documento novo e requisição de renderização da rota.
- [ ] 3.4 Atualizar a documentação do catálogo com o fluxo de preparação de mídia e a descrição do filtro. Registrar um procedimento separado para medir CPU da primeira abertura na futura prévia Cloudflare.
