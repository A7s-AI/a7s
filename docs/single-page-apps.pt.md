---
title: Aplicações de página única
description: As mudanças de rota são contadas automaticamente. Onde colocar a tag nos frameworks mais comuns.
---

O script conta o primeiro carregamento da página e cada mudança de caminho feita depois pela History API: a navegação de um roteador (`history.pushState`) e os botões Voltar e Avançar do navegador. Você não precisa chamar nada quando a rota muda, e não deve: uma visualização de página enviada à mão seria contada duas vezes.

Alterar apenas os parâmetros de consulta não conta. Para rotas como `/#/settings`, adicione `data-hash-routing`. Uma mudança de caminho conta mesmo com `history.replaceState`.

Com a privacidade de URLs, `data-hash-routing` continua detectando mudanças de rota. O fragmento é removido antes do envio. Rotas que só diferem no fragmento podem aparecer como um único caminho no relatório. [Privacidade de URLs](/pt/docs/privacy-options)

## Onde colocar a tag

No `<head>` compartilhado, insira uma única vez o código de fila e, em seguida, o script com `defer`. No Next.js, não mova apenas um deles para `next/script` com `afterInteractive`. Mantenha as verificações de consentimento, as regras de lint e a CSP. Se a CSP for rígida, autorize o código estático com o nonce ou o hash do projeto.

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

**Next.js, App Router**, em `app/layout.tsx`:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' }} />
        <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerPolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" />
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
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**, em `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        { textContent: 'window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};' },
        { src: 'https://a7s.ai/js/a7s-privacy.js', defer: true, 'data-site': 'SITE_KEY', 'data-url-privacy': 'standard', referrerpolicy: 'no-referrer' },
      ],
    },
  },
});
```

**SvelteKit**, em `src/app.html`, dentro do `<head>`.

**Remix e React Router**, na rota raiz, dentro do `<head>`.

**Astro**, no layout que renderiza o `<head>`. `is:inline` diz ao Astro para deixar a tag como está:

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## Confira

Abra a aplicação, navegue por algumas páginas e depois veja o painel do site: cada página que você abriu foi contada uma vez.
