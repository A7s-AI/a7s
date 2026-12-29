---
title: Aplicaciones de una sola página
description: Los cambios de ruta se cuentan solos. Dónde va la etiqueta en los frameworks más comunes.
---

El script cuenta la primera carga de la página y cada cambio de ruta posterior hecho con la History API: la navegación de un router (`history.pushState`) y los botones Atrás y Adelante del navegador. No necesitas llamar a nada cuando cambia la ruta, y no deberías hacerlo: una página vista enviada a mano se contaría dos veces.

Cambiar solo los parámetros de consulta no cuenta. Para rutas como `/#/settings`, añade `data-hash-routing`. Si cambia la ruta, la visita se registra incluso con `history.replaceState`.

Con privacidad de URL, `data-hash-routing` sigue detectando cambios de ruta. La URL enviada omite el fragmento. Las rutas que solo difieren en el fragmento pueden aparecer bajo la misma ruta. [Privacidad de las URL](/es/docs/privacy-options)

## Dónde va la etiqueta

Añade una sola vez en el `<head>` compartido la cola provisional y después el script con `defer`. En Next.js no muevas solo uno de los dos a `next/script` con `afterInteractive`. Conserva los controles de consentimiento, las reglas de lint y la CSP. Si la CSP es estricta, autoriza el código provisional con el nonce o el hash del proyecto.

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

**Next.js, App Router**, en `app/layout.tsx`:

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

**Next.js, Pages Router**, en `pages/_document.tsx`, dentro de `<Head>` de `next/document`.

**Vite y otras configuraciones de una sola página**, en `index.html`:

```html
<head>
  <script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
</head>
```

**Nuxt**, en `nuxt.config.ts`:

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

**SvelteKit**, en `src/app.html`, dentro de `<head>`.

**Remix y React Router**, en la ruta raíz, dentro de `<head>`.

**Astro**, en el layout que genera `<head>`. `is:inline` le indica a Astro que deje la etiqueta tal como está:

```astro
<script is:inline>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script>
<script is:inline defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## Compruébalo

Abre la aplicación, pasa por varias páginas y luego mira el panel del sitio: cada página que abriste se cuenta una vez.
