# fachina-site

Site do [Fachina](https://fachina.com.br): página inicial, política de privacidade, termos de uso e suporte.
As três últimas são os links exigidos pela App Store.

Vite + React + GSAP. Sem fontes web, analytics ou qualquer recurso de terceiros: a página segue a mesma
promessa do app.

## Rodar

```bash
npm install
npm run dev
```

## Configurar

`src/config.ts`: link da App Store (`appStoreUrl`), e-mail de suporte (`supportEmail`) e data das páginas legais.

## Publicar

Todo push na `main` publica no GitHub Pages (`.github/workflows/deploy.yml`).
Sem `public/CNAME`, o site sai em `/fachina-site/`. Para usar o domínio próprio, crie `public/CNAME`
com `fachina.com.br` e aponte o DNS no registro.br para o GitHub Pages.
