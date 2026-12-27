# Fachina

Landing page de [fachina.com.br](https://fachina.com.br/). Vite, React, TypeScript e recursos locais. A abertura e os links de download estão no HTML. A experiência com JavaScript usa rolagem nativa, um globo e um pincel em WebGL 2, transformações 3D e dois vídeos H.264 sem áudio.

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

- `index.html` e `en/index.html` contêm a primeira tela, informações de compartilhamento, dados estruturados e uma versão sem JavaScript. As páginas legais mantêm os caminhos `/privacidade/`, `/termos/` e `/suporte/` com inglês na âncora `#en`.
- `src/home/timeline.ts` define os marcos da rolagem. `useStory.ts` usa a altura estável da janela para medir a distância e a altura dinâmica para cobrir a tela. O navegador controla o scroll.
- `camera.ts` enquadra o globo conforme o espaço disponível. `orbit.ts` move o pincel para fora do quadro e posiciona seis fotos em órbitas ao redor da imagem principal. `tunnelFragment.glsl` projeta a arte da galeria ao fundo, com giro mais lento. A rolagem define os ângulos, a escala e a entrada de cada peça. A foto do centro vira de perfil antes de o telefone entrar.
- `Story.tsx`, `Gallery.tsx` e `Deck.tsx` compõem a primeira sequência. Os cartões usam somente imagens de exemplo do projeto. O arraste horizontal, os botões e as setas do teclado permitem mudar as escolhas. A rolagem vertical devolve o controle à demonstração.
- `globe.ts` desenha o pincel e as fotos em uma textura com profundidade. `globeFragment.glsl` aplica a refração e a iluminação do globo de memórias do app. A malha de `public/story/brush-mesh.bin` corresponde ao conteúdo descompactado de `completion-brush.fbrush` do Fachina. `brush.ts` usa o mesmo modelo na abertura e na passagem para Parecidas. Os arquivos `brush.webp` e `gallery.webp` são quadros da cena 3D em 0 e 1,72 telas de rolagem.
- `Film.tsx` busca o quadro solicitado e descarta posições intermediárias se o decodificador estiver ocupado. Os vídeos locais em `src/home/media/` são usados apenas no cadeado e no encerramento com Fachininho.
- `Chapters.tsx` integra Parecidas, Neste Dia, conquistas, privacidade, planos e encerramento. Os pôsteres e as fotos estão em `public/story/`. Para atualizar as prévias de compartilhamento no macOS, use `swift scripts/og-image.swift`.
- `src/storeLink.ts` aceita apenas os quatro pares de campanha publicados. Parâmetros ambíguos ou ausentes usam o endereço direto. Só os dois parâmetros válidos acompanham a navegação interna. A atribuição de downloads é da Apple.

## Validação antes de publicar

1. Abrir as duas línguas no Safari do iPhone e nos navegadores internos de Instagram e TikTok. Testar a barra dinâmica, rolagem rápida, parada e retorno.
2. Conferir a seleção das fotos, o desfazer, a Revisão e o gesto vertical sobre o aparelho. Usar Tab e as setas com movimento reduzido e com o modo normal.
3. Testar a abertura em conexão lenta, sem vídeo, sem WebGL e sem JavaScript. O download deve estar disponível desde a primeira tela.
4. Conferir os quatro destinos com `utm_source=instagram` ou `tiktok` e `utm_medium=paid_social` ou `organic`, inclusive depois de mudar o idioma.
5. Verificar links legais, preços, texto de localização e endereços dos perfis antes da publicação.
