---
title: Vercel Web Analytics
description: Unas instrucciones que pasan un sitio de Vercel Web Analytics a A7s.
---

Vercel Web Analytics viene del paquete `@vercel/analytics`: un componente `<Analytics />` en el layout raíz, y `track(name, properties)` para los eventos personalizados, en el navegador o en el servidor.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` de `@vercel/analytics` | la etiqueta de script de A7s en el layout raíz |
| `track('Signup', { plan: 'pro' })` en el navegador | `a7s('Signup', { plan: 'pro' })` |
| `track()` de `@vercel/analytics/server` | no hay equivalente en el servidor: envía el evento desde la página que la persona ve después |
| `beforeSend` para ocultar páginas | la etiqueta solo en las páginas que quieras contar |

Speed Insights (`@vercel/speed-insights`) mide el rendimiento, algo que A7s no hace; consérvalo si lo usas.

Vercel Web Analytics no guarda nada en el navegador. A7s guarda un ID aleatorio de forma predeterminada; si quieres mantener esa característica, usa el [modo sin cookies](/es/docs/privacy-options).

Si el sitio está en Vercel, el ejemplo de Next.js de [Recopilación en el servidor](/es/docs/server-side) envía a A7s los rastreadores de IA que nunca ejecutan JavaScript.

## Las instrucciones

```text
La clave de mi sitio en A7s es SITE_KEY. Pasa la analítica de este proyecto de Vercel Web Analytics a A7s en dos pasos. Haz ahora el paso 1 y luego detente.

Paso 1, en paralelo:
- Agrega estas dos líneas, en este orden, dentro del <head> del layout raíz, una sola vez, junto a <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  No añadas el atributo integrity a esta etiqueta. El script se actualiza y los navegadores se negarían a cargarlo.
  El script cuenta las páginas vistas por sí solo, incluidos los cambios de ruta. No agregues llamadas de páginas vistas.
- Junto a cada llamada track(name, properties) de @vercel/analytics en el navegador, agrega window.a7s?.(name, properties) con las mismas propiedades. Deja las llamadas donde están.
- Para las llamadas a track() de @vercel/analytics/server, busca la página que la persona ve después de esa acción y propón ahí una llamada a a7s(). No agregues llamadas en el servidor.
- No envíes a A7s direcciones de correo electrónico, nombres ni ID de usuario.
- No toques @vercel/speed-insights.
- Al final, haz una lista de todos los eventos que trasladaste y de todos los que no pudiste trasladar.

Paso 2, solo cuando te lo pida: quita <Analytics />, todas las llamadas a track() y el paquete @vercel/analytics.
```
