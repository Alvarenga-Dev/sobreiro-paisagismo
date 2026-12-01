# Estado atual do projeto

**Atualizado em 9 de novembro de 2026.** Este documento resume o código e os
dados presentes no repositório; decisões editoriais ainda dependem de aprovação
da responsável pela marca.

## Produto e arquitetura

Site institucional e portfólio da paisagista Jéssica Sobreiro, com localização
pública confirmada em Saudades, Santa Catarina. O domínio oficial de produção,
endereço de rua, telefone convencional e horário não estão definidos neste
repositório.

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, serviços, benefícios, projetos em destaque e contato |
| `/sobre` | Abordagem, perfil, vídeo e formas de contato |
| `/projetos` | Catálogo com filtro por categoria na query string |
| `/projetos/[slug]` | Detalhe de projeto com `detailPublication: "published"` |
| 404 global e de projeto | Página não encontrada; rascunhos não são publicados |
| `/robots.txt` | Política de rastreamento e endereço do sitemap |
| `/sitemap.xml` | URLs principais e projetos publicados |

O projeto usa Next.js 16.3.4 App Router, React 19.2.7, TypeScript 6.0.3 e CSS
nativo. A renderização segue Server Components por padrão. No build atual, o
layout obtém a origem da requisição para compor metadataBase, então as páginas
são renderizadas sob demanda. O estado exato pode mudar se a estratégia de
origem/caching for alterada.

## Conteúdo e mídia

- `images/portfolio/catalog.json`: nove projetos em sete categorias, resumos,
  status editorial, metadados e galeria. O catálogo informa 55 imagens.
- `images/portfolio/home-catalog.json`: ordem dos três destaques da Home.
- `app/_content/portfolioCatalog.ts`: valida os catálogos, resolve ativos,
  dimensões e parâmetros de publicação.
- `public/images/portfolio/`: imagens servidas publicamente.
- `app/_home/homeContent.ts` e `app/sobre/aboutContent.ts`: conteúdo editorial
  das páginas iniciais e Sobre.

Projetos de conceito/renderização são identificados como tal. A publicação de
novos projetos exige autorização de uso e confirmação dos dados editoriais.

## SEO técnico implementado

- Título e descrição específicos nas rotas principais e nos detalhes publicados.
- Canonical por rota; `/projetos?categoria=...` canoniza para `/projetos`.
- Open Graph e Twitter Cards com imagem geral ou mídia do próprio projeto.
- `app/robots.ts` permite rastreamento e aponta para `/sitemap.xml`.
- `app/sitemap.ts` inclui `/`, `/sobre`, `/projetos` e cada projeto publicado.
  Não inclui rascunhos nem variantes dos filtros por query string.
- `app/_seo/siteOrigin.ts` resolve a origem na seguinte ordem:
  `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, host da requisição.

Defina `NEXT_PUBLIC_SITE_URL` no ambiente de produção com a URL completa do
domínio canônico. Isso consolida versões com e sem `www` e evita canonical ou
sitemap apontarem para um host de preview. O valor não deve conter caminho de
rota. Não há configuração de Google Search Console, analytics, Perfil da
Empresa no Google nem dados estruturados no repositório.

## Configuração e validação

```bash
npm ci
npm run dev
npx tsc --noEmit
npm run lint
npm test -- --runInBand
npm run build
```

Engines declarados em `package.json`: Node `>=24.0.0 <25` e npm
`>=11.0.0 <12`. O lint usa ESLint CLI. Testes Jest e Testing Library estão
configurados.

## Documentos de referência

- [`CODING-PATTERNS.md`](CODING-PATTERNS.md): arquitetura e convenções de código.
- [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md): UI compartilhada, tokens e interações.
- [`PROJECTS-CONTENT.md`](PROJECTS-CONTENT.md): catálogo e publicação editorial.
- `UI-MAP-*.md`: registros de referências visuais; consulte o status de cada
  arquivo e verifique o código antes de usar como descrição da interface atual.
- `openspec/changes/archive/`: histórico dos planos e especificações arquivados.
