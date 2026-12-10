---
title: Aplicaciones de una sola página
description: Los cambios de ruta se cuentan solos. Dónde va la etiqueta en los frameworks más comunes.
---

El script cuenta la primera carga de la página y cada cambio de ruta posterior hecho con la History API: la navegación de un router (`history.pushState`) y los botones Atrás y Adelante del navegador. No necesitas llamar a nada cuando cambia la ruta, y no deberías hacerlo: una página vista enviada a mano se contaría dos veces.

Un cambio solo de la cadena de consulta, o de la parte que va después de `#`, en la misma ruta no es una página nueva. Por eso, una aplicación que navega con direcciones como `/#/settings` se registra como una sola página. La navegación que reemplaza la entrada actual del historial (`history.replaceState`) tampoco cuenta como página nueva.

## Dónde va la etiqueta

Agrega la etiqueta una vez, en la parte de la aplicación que genera el `<head>` de todas las páginas.

**Next.js, App Router**, en `app/layout.tsx`:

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

**Next.js, Pages Router**, en `pages/_document.tsx`, dentro de `<Head>` de `next/document`.

**Vite y otras configuraciones de una sola página**, en `index.html`:

```html
<head>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
</head>
```

**Nuxt**, en `nuxt.config.ts`:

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

**SvelteKit**, en `src/app.html`, dentro de `<head>`.

**Remix y React Router**, en la ruta raíz, dentro de `<head>`.

**Astro**, en el layout que genera `<head>`. `is:inline` le indica a Astro que deje la etiqueta tal como está:

```astro
<script is:inline defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## Compruébalo

Abre la aplicación, pasa por varias páginas y luego mira el panel del sitio: cada página que abriste se cuenta una vez.
