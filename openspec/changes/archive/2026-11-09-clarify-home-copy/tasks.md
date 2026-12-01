## 1. Conteúdo e composição

- [x] 1.1 Aplicar a copy de `design.md` ao hero e ao perfil. Separar a assinatura manuscrita do H1 e manter a apresentação da rota `/sobre` independente.
- [x] 1.2 Adicionar a seção estática de serviços em `#servicos` após o perfil e ligar a ação secundária do hero a ela. Dispor os serviços em colunas no desktop e na vertical em telas estreitas.
- [x] 1.3 Atualizar o título e o link da vitrine, preservando capas, ordem e destinos dos três destaques. Atualizar benefícios com os três exemplos de planejamento em uma lista que caiba no fluxo mobile.
- [x] 1.4 Atualizar o fechamento com o convite e a orientação para a primeira conversa. Usar o mesmo link de WhatsApp no hero e no fechamento. Aplicar título e descrição estáticos à rota da Home.

## 2. Validação

- [x] 2.1 Atualizar as verificações existentes em `HomePage.test.tsx` para cobrir H1, ordem das seções, serviços, âncora do hero, CTA de contato e destinos dos projetos. Preservar a cobertura do carrossel.
- [x] 2.2 Executar `npx tsc --noEmit`, `npm run lint`, `npm test -- --runInBand` e `npm run build` com a versão de Node declarada em `package.json`.
- [x] 2.3 Conferir o HTML dos metadados e comparar a Home renderizada com a prévia. Validar no desktop e no celular a leitura sobre a foto, as quebras de texto, o fluxo por teclado e as âncoras sem rolagem horizontal da página.
