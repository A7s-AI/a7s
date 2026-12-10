---
title: Applications monopages
description: Les changements de route sont comptés automatiquement. Où placer la balise dans les frameworks courants.
---

Le script compte le premier chargement de page et chaque changement de chemin ultérieur effectué via l’API History : la navigation d’un routeur (`history.pushState`) et les boutons Précédent et Suivant du navigateur. Vous n’avez rien à appeler quand la route change, et vous ne devez pas le faire : une page vue envoyée à la main serait comptée deux fois.

Un changement limité à la chaîne de requête, ou à la partie après `#`, sur le même chemin ne constitue pas une nouvelle page. Une application dont les adresses ressemblent à `/#/settings` apparaît donc comme une seule page. Une navigation qui remplace l’entrée courante de l’historique (`history.replaceState`) ne compte pas non plus comme une nouvelle page.

## Où placer la balise

Ajoutez la balise une seule fois, dans la partie de l’application qui produit le `<head>` de chaque page.

**Next.js, App Router**, dans `app/layout.tsx` :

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

**Next.js, Pages Router**, dans `pages/_document.tsx`, à l’intérieur du `<Head>` de `next/document`.

**Vite et autres configurations monopages**, dans `index.html` :

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, dans `nuxt.config.ts` :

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

**SvelteKit**, dans `src/app.html`, à l’intérieur du `<head>`.

**Remix et React Router**, dans la route racine, à l’intérieur du `<head>`.

**Astro**, dans la mise en page qui produit le `<head>`. `is:inline` indique à Astro de laisser la balise telle quelle :

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Vérifier

Ouvrez l’application, parcourez quelques pages, puis regardez le tableau de bord du site : chaque page ouverte est comptée une fois.
