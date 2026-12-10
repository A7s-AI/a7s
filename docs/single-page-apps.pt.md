---
title: Aplicações de página única
description: As mudanças de rota são contadas automaticamente. Onde colocar a tag nos frameworks mais comuns.
---

O script conta o primeiro carregamento da página e cada mudança de caminho feita depois pela History API: a navegação de um roteador (`history.pushState`) e os botões Voltar e Avançar do navegador. Você não precisa chamar nada quando a rota muda, e não deve: uma visualização de página enviada à mão seria contada duas vezes.

Uma mudança só na query string, ou só na parte depois do `#`, no mesmo caminho não é uma página nova. Por isso, uma aplicação que define as rotas com endereços como `/#/settings` é informada como uma página só. A navegação que substitui a entrada atual do histórico (`history.replaceState`) também não conta como página nova.

## Onde colocar a tag

Adicione a tag uma vez, na parte da aplicação que renderiza o `<head>` de todas as páginas.

**Next.js, App Router**, em `app/layout.tsx`:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Next.js, Pages Router**, em `pages/_document.tsx`, dentro do `<Head>` de `next/document`.

**Vite e outras configurações de página única**, em `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, em `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { src: 'https://a7s.ai/js/a7s.js', defer: true, 'data-site': 'SITE_KEY' },
      ],
    },
  },
});
```

**SvelteKit**, em `src/app.html`, dentro do `<head>`.

**Remix e React Router**, na rota raiz, dentro do `<head>`.

**Astro**, no layout que renderiza o `<head>`. `is:inline` diz ao Astro para deixar a tag como está:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Confira

Abra a aplicação, navegue por algumas páginas e depois veja o painel do site: cada página que você abriu foi contada uma vez.
