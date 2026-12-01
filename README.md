# Sobreiro Paisagismo

Site institucional e portfólio digital de Jéssica Sobreiro, paisagista em
Saudades, Santa Catarina. O site apresenta a marca, serviços, projetos e canais
de contato.

## Estado atual

- Home com apresentação, serviços, projetos em destaque, benefícios e contato.
- Páginas `/sobre` e `/projetos`.
- Detalhes em `/projetos/[slug]` para projetos publicados no catálogo.
- Página 404 global e 404 para detalhes inexistentes ou em rascunho.
- Metadados por página, canonical, Open Graph e Twitter Cards.
- `robots.txt` e sitemap gerados pelo App Router; o sitemap acompanha os projetos
  publicados no catálogo.

O panorama da arquitetura, dos dados editoriais, das URLs e da configuração de
SEO está em [`docs/PROJECT-CURRENT-STATE.md`](docs/PROJECT-CURRENT-STATE.md).

## Stack

| Tecnologia | Versão/configuração |
| --- | --- |
| Node.js | `>=24.0.0 <25` |
| npm | `>=11.0.0 <12` |
| Next.js | `16.3.4`, App Router |
| React / React DOM | `19.2.7` |
| TypeScript | `6.0.3`, modo estrito |
| Estilos | CSS nativo e custom properties |
| Testes | Jest 30, React Testing Library e `userEvent` |
| Lint | ESLint 9 com configuração flat |

## Configuração e execução

```bash
npm ci
npm run dev
```

O servidor local fica em `http://localhost:3000`.

Para executar a versão de produção localmente:

```bash
npm run build
npm run start
```

### Validação

```bash
npx tsc --noEmit
npm run lint
npm test -- --runInBand
npm run build
```

`npm run lint` usa ESLint CLI; `next lint` não é usado pelo Next.js 16.

## Estrutura principal

```text
app/
├── _components/       # componentes compartilhados entre rotas
├── _content/          # dados editoriais e adaptador do portfólio
├── _home/             # conteúdo e seções da Home
├── _seo/              # resolução da origem canônica
├── projetos/          # catálogo e detalhes dos projetos
├── sobre/             # página Sobre
├── robots.ts          # geração de robots.txt
└── sitemap.ts         # geração de sitemap.xml
images/portfolio/      # catálogos-fonte dos projetos
public/images/         # imagens servidas pelo site
docs/                  # documentação de produto e desenvolvimento
```

## URL canônica em produção

Defina `NEXT_PUBLIC_SITE_URL` no ambiente de produção, incluindo protocolo e
domínio canônico, por exemplo `https://www.exemplo.com.br`. Em Vercel, o código
também reconhece `VERCEL_PROJECT_PRODUCTION_URL`. Sem essas configurações, os
metadados, o robots e o sitemap usam a origem da requisição atual; essa opção é
útil em desenvolvimento, mas a produção deve fixar o domínio oficial para
consolidar aliases e evitar URLs de preview.

Não há endereço de rua ou horário de atendimento configurados. Não os invente
em metadados ou dados estruturados.

## Catálogo e mídia

- [`images/portfolio/catalog.json`](images/portfolio/catalog.json) é a fonte dos
  projetos, categorias, resumos, publicação e imagens.
- [`images/portfolio/home-catalog.json`](images/portfolio/home-catalog.json)
  seleciona os destaques da Home.
- `app/_content/portfolioCatalog.ts` valida os catálogos e deriva os dados
  usados pelas rotas.
- As mídias públicas ficam em `public/images/portfolio/`.

Consulte [`docs/PROJECTS-CONTENT.md`](docs/PROJECTS-CONTENT.md) para regras de
publicação e pendências editoriais.

## Documentação

- [`AGENTS.MD`](AGENTS.MD): contexto e regras compactas para agentes.
- [`docs/CODING-PATTERNS.md`](docs/CODING-PATTERNS.md): convenções de código.
- [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md): componentes, tokens e
  comportamento de interface.
- [`docs/PROJECT-CURRENT-STATE.md`](docs/PROJECT-CURRENT-STATE.md): fonte de
  verdade do estado implementado.
- `docs/UI-MAP-*.md`: registros de referências visuais e decisões de interface;
  consulte o aviso de estado em cada mapa antes de tratá-lo como contrato atual.
- `openspec/changes/archive/`: histórico das mudanças OpenSpec concluídas ou
  arquivadas com pendências preservadas.

## Desenvolvimento

Projeto desenvolvido por [Lucas Alvarenga](https://alvarenga.dev/).
