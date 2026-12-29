---
title: OpenPanel
description: Guía y prompt en dos pasos para migrar de OpenPanel a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde OpenPanel y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

OpenPanel loads `op1.js` from `openpanel.dev` (`3.58 KB` gzip measured) or `@openpanel/web` and tracks events via `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | `a7s-privacy.js` (`data-site`) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs OpenPanel](/es/vs/openpanel).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from OpenPanel to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `op.track(name, props)` or `window.op('track', name, props)` call to `window.a7s?.(name, props)` (omit any PII fields).
- Skip `op.screenView()` (A7s tracks SPA routes automatically) and skip `op.identify()` / `op.setGlobalProperties()` containing personal data.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs` packages, all `op.*()` calls, and OpenPanel client IDs.
```
