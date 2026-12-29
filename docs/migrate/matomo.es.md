---
title: Matomo
description: A prompt that moves a site from Matomo to A7s, mapping `_paq.push` events and ecommerce orders.
---

## Importar historial en CSV

Exporta tus CSV diarios y súbelos directamente en **Ajustes del sitio → `#import-history`**. A7s detecta columnas, delimitadores `,`/`;` y nombres de países automáticamente, protege la fecha de corte y omite entradas existentes fila por fila (solo anexado).

Matomo queues calls through `window._paq.push([...])` for page views, link tracking, custom events (`trackEvent`), and orders (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s script tag |
| `_paq.push(['trackPageView'])` | Automatic (including SPA routes) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

¿Sin almacenamiento en el navegador? Consulta [opciones de privacidad](/es/docs/privacy-options). Consulta también [A7s vs Matomo](/es/vs/matomo).

## El prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Matomo to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Matomo script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every _paq.push(['trackEvent', category, action, name, value]), add window.a7s?.(action || category, { category, name, value }). Skip trackPageView.
- Next to _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), add window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) using the project's real three-letter currency code.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the Matomo/Piwik script, _paq initialization, every _paq.push() call, and any Matomo environment variables.
```
