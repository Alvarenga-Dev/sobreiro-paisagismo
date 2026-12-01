## 1. Foundations e estrutura

- [x] 1.1 Auditar os tokens e estilos atuais, registrar os aliases que já possuem consumidores e definir a matriz de papéis semânticos exigida pelas três specs.
- [x] 1.2 Evoluir `app/color-tokens.css` com aliases funcionais para superfícies, textos, bordas, ícones, ações e foco, preservando a paleta e as alterações existentes.
- [x] 1.3 Evoluir `app/globals.css` com tokens de tipografia, espaçamento, largura, tamanho, raio, sombra, camada e movimento, além de reset, foco global e `prefers-reduced-motion`.
- [x] 1.4 Criar `app/_components/` e `app/_home/` conforme a propriedade definida no design, sem barrels ou pastas vazias.
- [x] 1.5 Corrigir o script de lint para ESLint CLI com configuração flat compatível com as versões já instaladas, sem atualizar dependências incidentalmente.

## 2. Infraestrutura de testes

- [x] 2.1 Adicionar Jest, React Testing Library, `userEvent` e ambiente DOM em versões compatíveis, preservando o `package-lock.json`.
- [x] 2.2 Configurar Jest, setup de testes e scripts npm mínimos para TypeScript/React sem afrouxar o modo estrito.
- [x] 2.3 Criar helpers de teste somente para renderização ou interação realmente repetidas e confirmar um teste básico no pipeline local.

## 3. Primitivas do design system

- [x] 3.1 Implementar `ButtonLink` com variantes `accent`, `outlineInverse` e `outlineNeutral`, tamanhos `md` e `lg`, slots de ícone e todos os estados acessíveis.
- [x] 3.2 Implementar `ContactButton`, `SecondaryButton`, `SectionAction` e `ActionGroup` como composições tipadas de ação sem duplicar estilos ou misturar semântica de link e botão.
- [x] 3.3 Implementar `SectionHeading`, `DisplayHeading` e `SupportingCopy` com fragmentos tipados, papéis editoriais e contextos claro/escuro.
- [x] 3.4 Implementar `LineIcon`, `BrandLockup`, `BrandEmblem`, `FooterBrand` e `BotanicalDecoration` com caixas estáveis, `currentColor`, fallbacks substituíveis e tratamento acessível de marca versus decoração.
- [x] 3.5 Implementar `CardSurface` e `PaginationDots` com superfícies, tamanhos, estados e informação de página ativa sem depender somente de cor.
- [x] 3.6 Testar APIs, variantes, semântica, foco observável e fallbacks das primitivas sem acoplar os testes a classes internas.

## 4. Shell e componentes globais

- [x] 4.1 Implementar `SiteFrame` com canvas externo, borda, raio, overflow e slots necessários para a sequência de regiões.
- [x] 4.2 Implementar `SiteHeader` e `MenuTrigger`, incluindo layout compacto, estados do gatilho, contrato controlado e estado não expansível para a Home enquanto não houver painel definido.
- [x] 4.3 Implementar `FooterNavGroup`, `SocialLinks`, `LegalBar` e `SiteFooter` com listas, landmarks, nomes acessíveis e grade responsiva.
- [x] 4.4 Implementar `ContactBanner` e seu `BannerMessage`, compondo `BrandEmblem` e `ContactButton` sem fixar ativo ou destino definitivo.
- [x] 4.5 Testar a ordem, os landmarks, os rótulos, a navegação por teclado e os estados acessíveis dos componentes globais.

## 5. Componentes exclusivos e conteúdo da Home

- [x] 5.1 Criar contratos tipados e `app/_home/homeContent.ts` para benefícios, projetos, citação, CTAs, navegação, redes sociais e conteúdo legal em português do Brasil.
- [x] 5.2 Implementar `HeroSection`, `HeroBackdrop` e `HeroContent` com mídia substituível, overlay de contraste, `DisplayHeading`, `SupportingCopy` e `ActionGroup`.
- [x] 5.3 Implementar `BenefitCard` e `BenefitsPanel` para cinco itens alimentados por dados, com ícone, título, descrição e fallback rolável em larguras estreitas.
- [x] 5.4 Implementar `ProjectCard` com mídia, título, categoria e metadado em um único destino navegável, sem controles aninhados.
- [x] 5.5 Implementar `ProjectsSection` e a base progressiva de `ProjectCarousel`, mantendo todos os projetos disponíveis no HTML e por rolagem horizontal.
- [x] 5.6 Adicionar a melhoria cliente do `ProjectCarousel` com anterior/próximo, paginação navegável, estado ativo, início/fim, teclado, anúncio acessível e ausência de autoplay.
- [x] 5.7 Implementar `MediaFrame`, `QuoteCard`, `MediaQuoteComposite` e `AboutPanel` com sobreposição adaptável, ordem de leitura estável, `SecondaryButton` e `BotanicalDecoration`.
- [x] 5.8 Testar renderização por dados, destinos únicos de cards, fallback do carrossel, paginação interativa e adaptação semântica da composição de citação.

## 6. Composição e responsividade da Home

- [x] 6.1 Substituir a composição mínima de `app/page.tsx` por `HomePage` dentro de `SiteFrame`, ordenando cabeçalho, hero, benefícios, projetos, Sobre, banner e rodapé.
- [x] 6.2 Relacionar todas as seções aplicáveis a títulos por `aria-labelledby`, manter um único `h1` e verificar que a ordem do DOM acompanha a narrativa visual.
- [x] 6.3 Implementar a sequência de superfícies e a composição mobile de referência com cinco benefícios, três projetos visíveis, Sobre em duas colunas, banner horizontal e rodapé compacto.
- [x] 6.4 Implementar os fallbacks de mobile estreito e as expansões de tablet/desktop por pontos de quebra do conteúdo, sem alturas fixas ou redução de alvos de toque.
- [x] 6.5 Integrar mídias com proporções estáveis, `sizes`, recortes por componente, alternativas textuais e fallbacks que preservem layout e contraste durante falha ou carregamento.
- [x] 6.6 Atualizar metadados e configuração tipográfica global somente com conteúdo e fallbacks aprovados, preservando `lang="pt-BR"`.
- [x] 6.7 Adicionar testes da composição completa, ordem das oito regiões, conteúdo configurável e semântica principal da Home.

## 7. Documentação e validação final

- [x] 7.1 Criar `docs/DESIGN-SYSTEM.md` com foundations, catálogo completo, propriedade, APIs, variantes, tamanhos, estados, tokens, responsividade, teclado, leitores de tela, recomendações e exemplos.
- [x] 7.2 Conferir `docs/DESIGN-SYSTEM.md` e a implementação contra cada nó nomeado em `docs/UI-MAP-HOME.md`, justificando slots privados e garantindo que nenhum componente ficou órfão.
- [x] 7.3 Executar `npx tsc --noEmit`, a suíte Jest e o lint funcional; corrigir todas as falhas causadas pela mudança.
- [x] 7.4 Executar `npm run build` e corrigir erros de renderização, tipos, imagens ou fronteiras cliente/servidor.
- [x] 7.5 Validar visualmente a Home em mobile estreito, mobile de referência, tablet e desktop, registrando as larguras usadas e corrigindo overflow, recorte e hierarquia.
- [x] 7.6 Auditar teclado, foco, contraste WCAG 2.2 AA, alvos de 44 por 44 pixels, ordem de leitura e movimento reduzido; corrigir as divergências encontradas.
- [x] 7.7 Registrar na documentação os ativos, fontes, destinos e conteúdos ainda provisórios, com pontos claros de substituição que não exijam mudar as APIs.
