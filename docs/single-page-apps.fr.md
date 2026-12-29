---
title: Applications monopages
description: Les changements de route sont comptés automatiquement. Où placer la balise dans les frameworks courants.
---

Le script compte le premier chargement de page et chaque changement de chemin ultérieur effectué via l’API History : la navigation d’un routeur (`history.pushState`) et les boutons Précédent et Suivant du navigateur. Vous n’avez rien à appeler quand la route change, et vous ne devez pas le faire : une page vue envoyée à la main serait comptée deux fois.

Un changement limité aux paramètres de requête ne compte pas. Pour les routes comme `/#/settings`, ajoutez `data-hash-routing`. Un nouveau chemin compte même avec `history.replaceState`.

Avec la confidentialité des URL, `data-hash-routing` détecte toujours les changements de route. Le fragment est omis. Les routes qui diffèrent uniquement par leur fragment peuvent donc partager le même chemin dans les rapports. [Confidentialité des URL](/fr/docs/privacy-options)

## Où placer la balise

Dans le `<head>` commun, insérez une seule fois l’amorce de mise en file, puis le script avec `defer`. Dans Next.js, ne déplacez pas un seul des deux vers `next/script` avec `afterInteractive`. Conservez les vérifications du consentement, les règles de lint et la CSP. Si elle est stricte, autorisez l’amorce statique avec le nonce ou le hachage du projet.

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

**Next.js, App Router**, dans `app/layout.tsx` :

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

**Next.js, Pages Router**, dans `pages/_document.tsx`, à l’intérieur du `<Head>` de `next/document`.

**Vite et autres configurations monopages**, dans `index.html` :

```html
<head>
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**, dans `nuxt.config.ts` :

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

**SvelteKit**, dans `src/app.html`, à l’intérieur du `<head>`.

**Remix et React Router**, dans la route racine, à l’intérieur du `<head>`.

**Astro**, dans la mise en page qui produit le `<head>`. `is:inline` indique à Astro de laisser la balise telle quelle :

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## Vérifier

Ouvrez l’application, parcourez quelques pages, puis regardez le tableau de bord du site : chaque page ouverte est comptée une fois.
