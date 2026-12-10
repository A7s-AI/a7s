---
title: Single-Page-Apps
description: Routenwechsel werden von selbst gezählt. Wohin das Tag in gängigen Frameworks gehört.
---

Das Skript zählt das erste Laden der Seite und jeden späteren Pfadwechsel über die History API: die Navigation eines Routers (`history.pushState`) sowie die Vor- und Zurück-Schaltflächen des Browsers. Sie müssen beim Routenwechsel nichts aufrufen, und Sie sollten es auch nicht: Ein von Hand gesendeter Seitenaufruf würde doppelt gezählt.

Ändert sich auf demselben Pfad nur der Query-String oder der Teil nach `#`, ist das keine neue Seite. Eine App, die mit Adressen wie `/#/settings` routet, wird deshalb als eine einzige Seite gemeldet. Eine Navigation, die den aktuellen Verlaufseintrag ersetzt (`history.replaceState`), zählt ebenfalls nicht als neue Seite.

## Wohin das Tag gehört

Fügen Sie das Tag einmal in den Teil der App ein, der für jede Seite den `<head>` rendert.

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

**Next.js, Pages Router**, in `pages/_document.tsx`, innerhalb von `<Head>` aus `next/document`.

**Vite und andere Single-Page-Setups**, in `index.html`:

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

**SvelteKit**, in `src/app.html`, innerhalb von `<head>`.

**Remix und React Router**, in der Root-Route, innerhalb von `<head>`.

**Astro**, im Layout, das den `<head>` rendert. `is:inline` sagt Astro, dass es das Tag unverändert lassen soll:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Prüfen

Öffnen Sie die App, wechseln Sie zwischen ein paar Seiten und sehen Sie dann im Dashboard der Website nach: Jede Seite, die Sie geöffnet haben, ist einmal gezählt.
