---
title: Rybbit
description: Guía y prompt en dos pasos para migrar de Rybbit a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Rybbit y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Rybbit loads `script.js` from `app.rybbit.io/api/script.js` (`11.53 KB` gzip measured) and tracks custom events via `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | `a7s-privacy.js` (`data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Automatic on History API route changes |
| `window.rybbit.identify(userId)` | Skip PII — keep A7s cookieless & attach Stripe/Creem/Waffo webhooks |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Rybbit](/es/vs/rybbit).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Rybbit to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `window.rybbit?.event(name, props)` call to `window.a7s?.(name, props)` (strip PII).
- Skip `rybbit.pageview()` (A7s tracks SPA routes automatically) and skip `rybbit.identify()`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `app.rybbit.io/api/script.js` (or self-hosted Rybbit script), `rybbit` calls, and Rybbit site-id env vars.
```
