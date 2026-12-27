# Fachina

Landing page de [fachina.com.br](https://fachina.com.br/) em português e inglês, feita com Vite, React e TypeScript. As fotos, os emojis e as malhas 3D são locais. A página usa rolagem nativa.

## Desenvolvimento

Use Node 24 e execute na pasta do site.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm test
npm run lint
npm run build
npm run preview -- --host 127.0.0.1
```

A versão de produção fica em `dist/`. O GitHub Actions publica essa pasta no GitHub Pages a cada push em `main` ou acionamento manual do workflow. O domínio vem de `public/CNAME`. Use uma branch separada para testar.

## Estrutura

- `index.html` e `en/index.html` trazem a abertura e os links da App Store, inclusive sem JavaScript. As páginas legais mantêm os caminhos `/privacidade/`, `/termos/` e `/suporte/` com inglês na âncora `#en`. Para gerar os cartões de compartilhamento no macOS, rode `swift scripts/og-image.swift`.
- Na entrada por `/`, o idioma salvo no navegador tem prioridade. Sem escolha manual, o idioma principal em português (incluindo pt-BR e pt-PT) abre a versão brasileira. Os demais levam a `/en/`, preservando a seção e os parâmetros válidos de campanha. Na ausência de informação de idioma, a página fica em português. O acesso direto a `/en/` sempre abre em inglês.
- O seletor do rodapé grava apenas `pt-BR` ou `en` no `localStorage` com a chave `fachina.language`. Se o navegador bloquear a gravação, a troca para português usa temporariamente `#pt-BR` para evitar o redirecionamento. Sem JavaScript, o idioma segue a URL e os dois rodapés oferecem a troca por link.
- Os emojis da landing vêm de `public/story/emojis.webp`, a imagem do app gerada com Apple Color Emoji. A renderização independe das fontes instaladas no dispositivo.
- `src/home/timeline.ts` e `useStory.ts` posicionam as fotos, o pincel e o telefone. A animação mede a rolagem com a altura estável da janela e enquadra o aparelho no espaço visível. Em movimento reduzido, a demonstração é manual e fica logo após a abertura.
- `brush.ts` usa a malha do pincel do app em WebGL 2. A imagem de abertura `broom.webp` permanece disponível em caso de erro ou economia de dados.
- `Story.tsx` e `Deck.tsx` compõem a demonstração de swipe com fotos de exemplo. Arrastar, clicar ou usar as setas passa o controle para a pessoa. A sequência automática volta com a rolagem.
- `Chapters.tsx` reúne a comparação de fotos, lembranças, privacidade, conquistas, planos e download. `useScenes.ts` controla as entradas das seções visíveis. Nenhum recurso pede acesso à galeria do visitante.
- `Collection.tsx` e `medals/` mostram os cinco níveis de sequência do Neste Dia. A malha FAM1 da medalha ativa é buscada quando a coleção se aproxima da janela. O verso usa apenas o pincel do app. Cada nível tem miniatura e imagem de reserva em WebP.
- Arquivos em `public/` são públicos após a implantação, inclusive os cinco arquivos `.fmedal` e o pincel em `brush-mesh.bin`. Os testes verificam o conjunto de medalhas e o formato das malhas.
- `src/storeLink.ts` limita a atribuição de downloads às quatro campanhas publicadas. Só os dois parâmetros válidos acompanham a navegação interna. Atribuição feita pela Apple.

## Validação antes de publicar

1. Abrir as duas línguas no Safari do iPhone e nos navegadores internos de Instagram e TikTok. Testar a barra dinâmica, rolagem rápida, parada e retorno.
2. Conferir o arrasto de fotos, o desfazer, a revisão e a rolagem vertical sobre o aparelho. Usar Tab, setas, Voltar e Escape.
3. Testar a comparação, a pilha de lembranças e o desfoque da grade de exemplo. Nas medalhas, conferir a troca rápida entre níveis, toque para virar, giro, inclinação, setas e Home.
4. Verificar movimento reduzido, abertura em conexão lenta, ausência de WebGL e página sem JavaScript. O download deve estar disponível desde a primeira tela.
5. Conferir os quatro destinos com `utm_source=instagram` ou `tiktok` e `utm_medium=paid_social` ou `organic`, inclusive depois de mudar o idioma. Verificar preço mensal e anual, links legais e perfis sociais.
