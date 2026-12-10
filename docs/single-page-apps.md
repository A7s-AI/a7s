---
title: Single-page apps
description: Route changes are counted on their own. Where the tag goes in common frameworks.
---

The script counts the first page load and every later change of path made through the History API: a router's navigation (`history.pushState`), and the browser's Back and Forward buttons. You do not need to call anything when the route changes, and you should not: a page view sent by hand would be counted twice.

A change of only the query string, or of the part after `#`, on the same path is not a new page. An app that routes with addresses like `/#/settings` is therefore reported as one page. Navigation that replaces the current history entry (`history.replaceState`) does not count as a new page either.

## Where the tag goes

Add the tag once, in the part of the app that renders `<head>` for every page.

**Next.js, App Router**, in `app/layout.tsx`:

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

**Next.js, Pages Router**, in `pages/_document.tsx`, inside `<Head>` from `next/document`.

**Vite and other single-page setups**, in `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, in `nuxt.config.ts`:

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

**SvelteKit**, in `src/app.html`, inside `<head>`.

**Remix and React Router**, in the root route, inside `<head>`.

**Astro**, in the layout that renders `<head>`. `is:inline` tells Astro to leave the tag as it is:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Check it

Open the app, move between a few pages, then look at the site's dashboard: every page you opened is counted once.
