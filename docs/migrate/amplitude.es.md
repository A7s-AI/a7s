---
title: Amplitude
description: Guía y prompt en dos pasos para migrar de Amplitude a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Amplitude y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Amplitude loads a `34.69 KB` gzip (`129.2 KB` raw) browser SDK using `amplitude.track(name, props)` and `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` or native Stripe/Creem/Waffo webhook |
| `amplitude.setUserId()` / `amplitude.identify()` | Skip PII — keep public pages cookieless |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Amplitude](/es/vs/amplitude).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Amplitude to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror conversion/marketing `amplitude.track(name, props)` calls to `window.a7s?.(name, cleanProps)` (remove any PII).
- Skip `amplitude.setUserId()` and `amplitude.identify()`.
- Keep Amplitude untouched on Stage 1 so we can compare numbers cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `@amplitude/analytics-browser` / CDN tags, `amplitude.init()`, and public-site `amplitude.*()` calls.
```
