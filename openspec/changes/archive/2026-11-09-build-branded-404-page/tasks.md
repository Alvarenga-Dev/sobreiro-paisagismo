## 1. Conteúdo e asset

- [x] 1.1 Definir os objetos tipados de copy global e de projeto com breadcrumb, código 404, título, apoio, epílogo e rótulos de recuperação em português do Brasil.
- [x] 1.2 Produzir ou selecionar a ilustração “404 no jardim”, confirmar origem/licença, registrar dimensões intrínsecas e decidir com evidência visual se uma única fonte atende desktop e mobile.
- [x] 1.3 Otimizar e adicionar o asset aprovado sob `public/images/not-found/`, sem incorporar controles ou destinos de navegação na imagem.

## 2. Experiência compartilhada

- [x] 2.1 Criar a vista 404 compartilhada como Server Component com `SiteFrame`, `SiteHeader`, `SiteFooter` e dados institucionais vindos de `siteContent`.
- [x] 2.2 Implementar breadcrumb semântico, “Erro 404” textual, único `h1`, apoio, artwork decorativo, epílogo e seção ligada ao título.
- [x] 2.3 Implementar as ações ordenadas para `/` e `/projetos` com primitivas existentes e renderizar contato somente a partir de um destino configurado com rótulo correspondente.
- [x] 2.4 Garantir que a ilustração reserve espaço, use dimensões e `sizes` adequados, permaneça não interativa e possa falhar sem comprometer mensagem ou navegação.

## 3. Integração das rotas

- [x] 3.1 Adicionar `app/not-found.tsx` com a copy global e sem redirecionamento, busca ou comportamento de cliente específico.
- [x] 3.2 Migrar `app/projetos/[slug]/not-found.tsx` para a vista compartilhada com copy contextual neutra, sem revelar se o projeto é ausente, removido ou rascunho.
- [x] 3.3 Confirmar que ambos os estados herdam navegação, menu mobile e rodapé globais sem duplicar markup ou conteúdo do shell.

## 4. Composição visual e responsiva

- [x] 4.1 Adicionar estilos locais à região 404 reutilizando tokens existentes para superfície marfim, título editorial, acento oliva, espaçamento e foco.
- [x] 4.2 Implementar o fluxo estreito mensagem → artwork/epílogo → ações, com botões na largura disponível e sem altura fixa de página.
- [x] 4.3 Implementar a grade ampla com mensagem e ações à esquerda e artwork dominante à direita, escolhendo o breakpoint pelo ponto real de falha do conteúdo.
- [x] 4.4 Verificar que números e elementos narrativos principais não são cortados, ornamentos são ignorados pela árvore acessível e não há animação própria da ilustração.

## 5. Testes automatizados

- [x] 5.1 Adicionar testes Testing Library para mensagem global, único `h1`, landmarks, seção nomeada, breadcrumb, item atual e destinos das ações em ordem.
- [x] 5.2 Cobrir contato configurado, ausência de WhatsApp fictício, imagem decorativa/não interativa e funcionamento do conteúdo sem depender do asset.
- [x] 5.3 Atualizar os testes do detalhe de projeto para a vista compartilhada, os dois caminhos de recuperação e a ausência de estado editorial interno.
- [x] 5.4 Executar a suíte Jest e corrigir qualquer regressão causada pela mudança.

## 6. Validação final

- [x] 6.1 Validar visualmente as duas variantes em 320, 390, 768, 1024 e 1440 px, incluindo recorte do asset, crescimento vertical e ausência de rolagem horizontal.
- [x] 6.2 Verificar zoom de 200%, navegação por teclado, foco visível, alvos de 44 × 44 px, contraste AA e `prefers-reduced-motion`.
- [x] 6.3 Executar `npx tsc --noEmit`, `npm run lint` e `npm run build`, distinguindo falhas preexistentes de regressões da implementação.
- [x] 6.4 Validar em build de produção uma URL global inexistente e um slug de projeto inexistente, confirmando a URL preservada e ausência de redirecionamento automático.
