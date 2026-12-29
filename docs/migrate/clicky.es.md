---
title: Clicky Web Analytics
description: Guía y prompt en dos pasos para migrar de Clicky Web Analytics a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Clicky Web Analytics y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Clicky loads legacy scripts from `static.getclicky.com` and logs custom goals via `clicky.goal(id, revenue)` and `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | `a7s-privacy.js` (`data-site`) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Clicky Web Analytics](/es/vs/clicky).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Clicky Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror `clicky.log(href, title, 'click'|'download'|'outbound')` to `window.a7s?.(title || href)`.
- For `clicky.goal(name, revenue)`, mirror to `window.a7s?.('revenue', { amount: revenue, currency, orderId })` when it is a real payment (never invent an orderId).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `static.getclicky.com` scripts, `clicky_site_ids`, noscript tracking pixels, and all `clicky.*()` calls.
```
