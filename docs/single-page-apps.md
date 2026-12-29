---
title: Single-page apps
description: Route changes are counted on their own. Where the tag goes in common frameworks.
---

The script counts the first page load and every later change of path made through the History API: a router's navigation (`history.pushState`), and the browser's Back and Forward buttons. You do not need to call anything when the route changes, and you should not: a page view sent by hand would be counted twice.

A query-only change on the same path does not count. For hash routes such as `/#/settings`, add `data-hash-routing`. A new path counts even when the router uses `history.replaceState`.

With URL privacy, `data-hash-routing` still detects route changes. The transmitted URL omits the hash, so routes differing only in the fragment can share one reported path. [URL privacy](/docs/privacy-options)

## Where the tag goes

Place the queue stub first, then the deferred script, once in the shared `<head>`. In Next.js keep the two together. Avoid delaying just one via `next/script` with `afterInteractive`. Keep existing consent checks, lint rules and CSP. For a strict CSP, authorize the static stub with the project's nonce or hash.

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

**Next.js, App Router**, in `app/layout.tsx`:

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

**Next.js, Pages Router**, in `pages/_document.tsx`, inside `<Head>` from `next/document`.

**Vite and other single-page setups**, in `index.html`:

```html
<head>
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**, in `nuxt.config.ts`:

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

**SvelteKit**, in `src/app.html`, inside `<head>`.

**Remix and React Router**, in the root route, inside `<head>`.

**Astro**, in the layout that renders `<head>`. `is:inline` tells Astro to leave the tag as it is:

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## Check it

Open the app, move between a few pages, then look at the site's dashboard: every page you opened is counted once.
