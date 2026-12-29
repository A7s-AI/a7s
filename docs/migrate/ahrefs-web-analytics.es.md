---
title: Ahrefs Web Analytics
description: Guía y prompt en dos pasos para migrar de Ahrefs Web Analytics a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Ahrefs Web Analytics y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Ahrefs Web Analytics loads `analytics.js` from `analytics.ahrefs.com` (`2.81 KB` gzip measured) with a `data-key` attribute and `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | `a7s-privacy.js` (`data-site`) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| No payment attribution | A7s native Stripe / Creem / Waffo revenue webhooks + 46 MCP tools |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Ahrefs Web Analytics](/es/vs/ahrefs-web-analytics).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Ahrefs Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet alongside `analytics.ahrefs.com/analytics.js` without deleting Ahrefs yet.
- Mirror every `AhrefsAnalytics.sendEvent(name, props)` call to `window.a7s?.(name, props)`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `analytics.ahrefs.com/analytics.js`, `data-key`, and any `AhrefsAnalytics.*` calls.
```
