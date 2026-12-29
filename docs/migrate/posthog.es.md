---
title: PostHog
description: Unas instrucciones que pasan la analítica web de un sitio de PostHog a A7s.
---

PostHog se carga con `posthog-js` o con su fragmento, y se inicia con `posthog.init('phc_…', { … })`. Registra las páginas vistas y, con la captura automática, los clics y los cambios en formularios; tus propios eventos pasan por `posthog.capture(name, properties)`.

PostHog también ofrece analítica de producto, reproducción de sesiones, feature flags y experimentos, que A7s no ofrece. Si usas alguna de esas funciones, conserva PostHog para eso y pasa solo la analítica web: páginas vistas, fuentes y tus eventos clave.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | la etiqueta de script de A7s |
| `$pageview`, capturado automáticamente | páginas vistas, enviadas automáticamente, incluidas las aplicaciones de una sola página |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| captura automática de clics y de campos de formulario | nada automático; agrega una llamada a `a7s()` donde la necesites |
| `posthog.identify(…)`, grupos, propiedades de persona | nada: A7s no identifica a las personas |
| `capture()` desde una biblioteca de servidor | no hay equivalente en el servidor: envía el evento desde la página que la persona ve después |
| un evento de compra con un importe | `a7s('revenue', { amount, currency, orderId })` |

## Las instrucciones

```text
La clave de mi sitio en A7s es SITE_KEY. Agrega A7s junto a PostHog en este proyecto, para la analítica web. Haz ahora el paso 1 y luego detente.

Paso 1, en paralelo:
- Agrega estas dos líneas, en este orden, dentro de <head> en todas las páginas, una sola vez:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
  El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta. No agregues llamadas de páginas vistas.
- Junto a cada llamada posthog.capture(name, properties) en el navegador que corresponda a un evento clave (registro, compra, cambio a un plan superior y similares), agrega window.a7s?.(name, props) con hasta 16 de sus propiedades (cadenas, números o booleanos). Omite los eventos que solo sirven para la analítica de producto y deja todas las llamadas a PostHog donde están.
- Para las compras, agrega window.a7s?.('revenue', { amount, currency, orderId }) con el importe real en unidades de la moneda y el ID del pedido.
- No pases a A7s datos de identify(), propiedades de persona, direcciones de correo electrónico ni nombres.
- Al final, haz una lista de todos los eventos que trasladaste y de todos los que omitiste.

Paso 2, solo cuando te lo pida: quita la captura de páginas vistas de PostHog (capture_pageview) si conservo PostHog para otras cosas, o quita PostHog por completo si no lo conservo.
```
