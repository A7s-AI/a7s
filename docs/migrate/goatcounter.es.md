---
title: GoatCounter
description: Guía y prompt en dos pasos para migrar de GoatCounter a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde GoatCounter y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

GoatCounter loads `count.js` from `gc.zgo.at` (`3.25 KB` gzip measured) and tracks custom events via `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | `a7s-privacy.js` (`data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (pageview) | Automatic on page load & History API route changes |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs GoatCounter](/es/vs/goatcounter).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from GoatCounter to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `goatcounter.count({ path, title, event: true })` event call to `window.a7s?.(path || title)`.
- Skip plain pageview `goatcounter.count()` calls — A7s tracks SPA routes automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `gc.zgo.at/count.js`, `data-goatcounter`, and all `window.goatcounter.*` calls.
```
