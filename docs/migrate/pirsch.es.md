---
title: Pirsch Analytics
description: Guía y prompt en dos pasos para migrar de Pirsch Analytics a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Pirsch Analytics y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Pirsch loads `pa.js` from `api.pirsch.io` (`3.37 KB` gzip measured) and tracks custom events via `pirsch(name, { meta })` or `data-pirsch-event` attributes.

| Pirsch Analytics | A7s |
| --- | --- |
| Pirsch script (`api.pirsch.io/pa.js`, `data-code`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Server-side `pirsch-sdk` middleware hits | Optional A7s Server-Side API (`/docs/server-side`) + frontend tag |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Pirsch Analytics](/es/vs/pirsch).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Pirsch Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `pirsch(name, { meta })` call to `window.a7s?.(name, meta)` inside a try/catch (skip duration/non_interactive noise unless meaningful).
- Beside any `data-pirsch-event` DOM attribute, add `data-a7s-event` with the same event name.
- Leave server-side Pirsch SDK calls untouched during Stage 1, and list any server-only routes.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `api.pirsch.io/pa.js`, `pirsch-sdk` imports, all `pirsch()` calls, `data-pirsch-*` attributes, and Pirsch env vars.
```
