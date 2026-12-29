---
title: Hotjar (Contentsquare)
description: Guía y prompt en dos pasos para migrar de Hotjar (Contentsquare) a A7s sin perder datos, con eventos, crawlers de IA e ingresos.
---

## Importar datos históricos y migración

Exporta tus CSV diarios desde Hotjar (Contentsquare) y súbelos directamente en **Configuración del sitio → `#import-history`**. A7s detecta columnas automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Hotjar / Contentsquare injects heavy `~35–55 KB+` cookie-based replay tags (`static.hotjar.com` / `t.contentsquare.net`) and triggers events via `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Hotjar / Contentsquare tag (`~38 KB+` gzip, cookies) | `a7s-privacy.js` (`data-site`) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Automatic on History API route changes |
| `hj('identify', ...)` | Skip PII — zero personal data sent to A7s |

¿Prefieres cero almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options) y la comparativa completa [A7s vs Hotjar (Contentsquare)](/es/vs/hotjar).

## El prompt para tu agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Hotjar (Contentsquare) to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet alongside the existing Hotjar / Contentsquare tag without deleting Hotjar yet.
- Mirror every `hj('event', name)` call to `window.a7s?.(name)`.
- Skip `hj('stateChange')` (A7s tracks SPA routes automatically) and never mirror `hj('identify')`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `static.hotjar.com` / `t.contentsquare.net` snippets, `@hotjar/browser` packages, and all `hj()` calls.
```
