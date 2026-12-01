## 1. Pré-requisitos pós-hospedagem

- [ ] 1.1 Confirmar que o domínio foi comprado, a hospedagem de produção está ativa e a URL canônica (`www` ou domínio raiz) foi escolhida.
- [ ] 1.2 Confirmar DNS, certificado HTTPS e redirecionamento de HTTP e aliases para o host canônico.

## 2. Configurar a origem de produção

- [ ] 2.1 Definir `NEXT_PUBLIC_SITE_URL` como `https://<host-canonico>` no ambiente usado para compilar a versão de produção, sem caminho adicional.
- [ ] 2.2 Gerar e publicar um novo build com a variável configurada.
- [ ] 2.3 Registrar o domínio confirmado e a política de host em `docs/PROJECT-CURRENT-STATE.md` e `docs/PROJECTS-CONTENT.md`.

## 3. Validar URLs públicas de busca

- [ ] 3.1 Confirmar que `/robots.txt` responde publicamente e aponta para `https://<host-canonico>/sitemap.xml`.
- [ ] 3.2 Confirmar que `/sitemap.xml` responde publicamente com URLs absolutas no domínio canônico.
- [ ] 3.3 Verificar no HTML renderizado os canonicals e URLs de Open Graph/Twitter da Home, Sobre, Projetos e de um detalhe publicado.
- [ ] 3.4 Conferir que o sitemap inclui as rotas principais e projetos publicados, sem rascunhos, filtros por query ou hosts de preview.
- [ ] 3.5 Corrigir qualquer divergência encontrada na origem configurada ou nos endpoints e repetir as verificações.
