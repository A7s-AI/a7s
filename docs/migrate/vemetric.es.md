---
title: Vemetric
description: Guía y prompt en dos pasos para migrar de Vemetric a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Vemetric y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Vemetric loads `main.js` from `cdn.vemetric.com` (`2.57 KB` gzip measured) and tracks events via `vmtr.trackEvent(name, { eventData })` or `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| Vemetric script (`cdn.vemetric.com/main.js`, `data-token`) | `a7s-privacy.js` (`data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Skip PII — attribute payments natively via Stripe/Creem/Waffo |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Vemetric](/es/vs/vemetric).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Vemetric to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `vmtr.trackEvent(name, opts)` or `window.vmtr?.('trackEvent', ...)` call to `window.a7s?.(name, opts?.eventData)`.
- Beside `data-vmtrc` attributes, add `data-a7s-event`.
- Do NOT forward `vmtr.identify()` user emails/names.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `cdn.vemetric.com/main.js`, `@vemetric/*` SDK packages, `vmtr.*()` calls, and `data-vmtrc*` attributes.
```
