## Why

O projeto já gera canonical, `robots.txt` e sitemap, mas ainda não conhece o
domínio público oficial. Depois da hospedagem e da compra do domínio da Jéssica,
é necessário fixar essa origem para evitar que previews ou aliases apareçam
como URLs oficiais nos mecanismos de busca.

## What Changes

- Definir a URL canônica HTTPS após confirmar o domínio e a política de `www`.
- Configurar a origem oficial no ambiente de produção para metadados, robots e
  sitemap usarem o mesmo host.
- Verificar no domínio hospedado o canonical das páginas, o endereço publicado
  em `robots.txt` e as URLs presentes em `sitemap.xml`.
- Atualizar a documentação com o domínio confirmado e os resultados da
  verificação.

## Capabilities

### New Capabilities
- `production-domain-seo`: garante que URLs canônicas, robots e sitemap usem o
  domínio oficial depois que hospedagem e domínio estiverem disponíveis.

### Modified Capabilities
- Nenhuma.

## Impact

- Ambiente de produção da hospedagem, especialmente `NEXT_PUBLIC_SITE_URL`.
- Metadados do App Router e endpoints `app/robots.ts` e `app/sitemap.ts`, que já
  consomem a origem configurada.
- `docs/PROJECT-CURRENT-STATE.md` e `docs/PROJECTS-CONTENT.md` para registrar a
  origem publicada e o procedimento de descoberta.

Este trabalho fica como TODO pós-hospedagem. O domínio não deve ser presumido ou
publicado em configuração até que a compra e a escolha da URL canônica ocorram.
