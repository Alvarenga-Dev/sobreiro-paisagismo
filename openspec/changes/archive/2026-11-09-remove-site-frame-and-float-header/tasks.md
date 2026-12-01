## 1. Preparar o contrato de layout

- [x] 1.1 Auditar os consumidores de `--gutter-page`, dos tokens de raio/sombra do frame e das regras responsivas do header para confirmar quais aliases podem ser removidos ou preservados.
- [x] 1.2 Definir em `app/globals.css` tokens funcionais responsivos para inset, altura mínima e clearance da navbar flutuante, sem duplicar o papel de `--gutter-section`.

## 2. Implementar o shell full-bleed e a navbar flutuante

- [x] 2.1 Simplificar `.siteFrame` para ocupar toda a largura e altura mínima do viewport, removendo margem externa, largura máxima, borda, raio e sombra sem alterar a estrutura semântica de `SiteFrame`.
- [x] 2.2 Posicionar `.siteHeader` sobre o topo do hero com inset próprio, borda completa, cantos arredondados, fundo escuro legível e camada acima da mídia.
- [x] 2.3 Reservar no `.homeHero` o clearance calculado para a navbar e ajustar os breakpoints compactos para impedir sobreposição, corte ou overflow a partir de 320 pixels CSS.
- [x] 2.4 Confirmar que o CTA do header continua oculto somente quando o conteúdo não cabe e que marca, menu, skip link e focos visíveis permanecem íntegros.

## 3. Atualizar cobertura e documentação

- [x] 3.1 Revisar os testes de `HomePage` e `SiteHeader`/`MenuTrigger`, adicionando cobertura apenas para contratos semânticos ou responsivos observáveis que ainda não estejam protegidos.
- [x] 3.2 Atualizar `docs/DESIGN-SYSTEM.md` para documentar `SiteFrame` como shell full-bleed e `SiteHeader` como superfície flutuante, incluindo responsividade e acessibilidade.

## 4. Validar a mudança

- [x] 4.1 Executar `npx tsc --noEmit`, `npm test`, `npm run lint` e `npm run build`, corrigindo qualquer regressão causada pela mudança.
- [x] 4.2 Inspecionar a Home em 320, 375/390, 768, 1024 e 1440 pixels CSS, verificando ausência de moldura e overflow, inset da navbar, clearance do hero, zoom de texto e foco por teclado.
- [x] 4.3 Comparar screenshots finais com as duas referências, confirmando conteúdo full-bleed no desktop e navbar flutuante no viewport compacto sem exigir correspondência pixel-perfect.
