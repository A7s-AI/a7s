---
title: Single-Page-Apps
description: Routenwechsel werden von selbst gezählt. Wohin das Tag in gängigen Frameworks gehört.
---

Das Skript zählt das erste Laden der Seite und jeden späteren Pfadwechsel über die History API: die Navigation eines Routers (`history.pushState`) sowie die Vor- und Zurück-Schaltflächen des Browsers. Sie müssen beim Routenwechsel nichts aufrufen, und Sie sollten es auch nicht: Ein von Hand gesendeter Seitenaufruf würde doppelt gezählt.

Eine Änderung nur der Abfrageparameter zählt nicht. Ergänzen Sie für Hash-Routen wie `/#/settings` das Attribut `data-hash-routing`. Ein neuer Pfad zählt auch bei `history.replaceState`.

Mit URL-Datenschutz erkennt `data-hash-routing` weiterhin Routenwechsel. Die URL wird ohne Fragment gesendet. Routen, die sich nur im Fragment unterscheiden, können unter einem Pfad erscheinen. [URL-Datenschutz](/de/docs/privacy-options)

## Wohin das Tag gehört

Fügen Sie im gemeinsamen `<head>` zuerst den Warteschlangen-Platzhalter und dann das Skript mit `defer` jeweils einmal ein. Verschieben Sie in Next.js keinen der beiden Teile separat in `next/script` mit `afterInteractive`. Behalten Sie Einwilligungsprüfung, Lint-Regeln und CSP bei. Erlauben Sie den statischen Platzhalter bei strenger CSP per Nonce oder Hash des Projekts.

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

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

**Next.js, Pages Router**, in `pages/_document.tsx`, innerhalb von `<Head>` aus `next/document`.

**Vite und andere Single-Page-Setups**, in `index.html`:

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

**SvelteKit**, in `src/app.html`, innerhalb von `<head>`.

**Remix und React Router**, in der Root-Route, innerhalb von `<head>`.

**Astro**, im Layout, das den `<head>` rendert. `is:inline` sagt Astro, dass es das Tag unverändert lassen soll:

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## Prüfen

Öffnen Sie die App, wechseln Sie zwischen ein paar Seiten und sehen Sie dann im Dashboard der Website nach: Jede Seite, die Sie geöffnet haben, ist einmal gezählt.
