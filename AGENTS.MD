# Sobreiro Paisagismo — Instruções para agentes

> Mantenha este arquivo conciso, com no máximo 200 linhas. Para detalhes,
> consulte a documentação indicada abaixo.

## Produto e stack

- Site institucional e portfólio da paisagista Jéssica Sobreiro, em Saudades, SC.
- Next.js `16.3.4` App Router, React `19.2.7`, TypeScript `6.0.3`, CSS nativo.
- Node `>=24.0.0 <25`; npm `>=11.0.0 <12`; lockfile versionado.
- Server Components por padrão. Conteúdo editorial e catálogo são estáticos;
  rotas que usam APIs de requisição podem ser renderizadas sob demanda.
- Jest, React Testing Library, `userEvent` e ESLint CLI estão configurados.
- Não há API de negócio, banco, autenticação ou estado global.

## Execução e validação

```bash
npm ci
npm run dev
npx tsc --noEmit
npm run lint
npm test -- --runInBand
npm run build
```

URL local: `http://localhost:3000`. Execute as validações relevantes à mudança.
Não use `next lint`; o script funcional é `eslint .`.

## Rotas e fontes de conteúdo

```text
app/
├── layout.tsx                 # idioma, shell e metadados globais
├── page.tsx                   # Home
├── sobre/page.tsx             # Sobre
├── projetos/page.tsx          # catálogo filtrável
├── projetos/[slug]/page.tsx   # detalhes publicados
├── robots.ts                  # robots.txt
├── sitemap.ts                 # sitemap.xml
├── _components/               # UI compartilhada entre rotas
├── _content/                  # dados compartilhados e adaptador do portfólio
└── _seo/                      # origem usada em URLs canônicas e de busca
```

- Catálogo: `images/portfolio/catalog.json` e `home-catalog.json`.
- Mídia pública: `public/images/portfolio/`.
- A localização pública confirmada é Saudades, SC. Não invente rua, telefone,
  horário, área atendida ou dados comerciais.
- Para o domínio canônico de produção, configure `NEXT_PUBLIC_SITE_URL` com
  protocolo e host. A origem da requisição é fallback para ambientes locais.
- O sitemap lista Home, Sobre, Projetos e detalhes com `detailPublication`
  igual a `published`. Filtros por query não são entradas independentes.

## Arquitetura e código

- Preserve Server Components; use `"use client"` na menor fronteira com
  interação real.
- Componentes focam apresentação e orquestração. Mantenha regras junto da
  funcionalidade proprietária; evite camadas e abstrações especulativas.
- Preserve TypeScript estrito; evite `any`, casts de silenciamento e
  non-null assertions.
- CSS nativo e custom properties em `app/globals.css`; não adicione outra
  tecnologia de estilos ou biblioteca sem justificativa concreta.
- Use HTML semântico, foco visível, teclado, textos alternativos apropriados e
  suporte a `prefers-reduced-motion`. Meta de acessibilidade: WCAG 2.2 AA.
- Preserve conteúdo visível em português do Brasil e `lang="pt-BR"`.

## Documentação de leitura progressiva

Leia somente os documentos necessários à tarefa:

| Tarefa | Referência |
| --- | --- |
| Estado atual, rotas, SEO e fontes de dados | `docs/PROJECT-CURRENT-STATE.md` |
| UI, componentes e tokens | `docs/DESIGN-SYSTEM.md` |
| Catálogo, mídia e publicação | `docs/PROJECTS-CONTENT.md` |
| Padrões de código | `docs/CODING-PATTERNS.md` |
| Referência visual específica | `docs/UI-MAP-*.md` relevante |
| Mudança OpenSpec ativa | artefatos sob `openspec/changes/<nome>/` |

Os UI Maps registram screenshots e decisões de design; não são a fonte única do
estado implementado. Consulte o aviso de status de cada mapa e confira o código.
Mudanças OpenSpec históricas ficam em `openspec/changes/archive/`.

## Fluxo

1. Confira o estado do repositório e a implementação próxima.
2. Leia somente as referências relevantes.
3. Para mudanças não triviais, use OpenSpec; implemente mudança aprovada com
   `openspec-apply-change` quando aplicável.
4. Faça a menor alteração sustentável e atualize documentação/testes pertinentes.
5. Execute validações relevantes e relate resultados e limitações.

## Regras do framework

**Leia a documentação instalada em `node_modules/next/dist/docs/` antes de
escrever código que use APIs ou convenções do Next.js.** Esta versão contém
mudanças de comportamento; prefira os guias instalados à memória de versões
anteriores.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
