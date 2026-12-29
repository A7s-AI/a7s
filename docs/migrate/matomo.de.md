---
title: Matomo
description: A prompt that moves a site from Matomo to A7s, mapping `_paq.push` events and ecommerce orders.
---

## Historische CSV-Daten importieren

Exportiere deine Tages-CSVs und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen, Komma/Semikolon-Trennzeichen und Ländernamen automatisch, setzt das Stichtagsdatum gegen Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Matomo queues calls through `window._paq.push([...])` for page views, link tracking, custom events (`trackEvent`), and orders (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s script tag |
| `_paq.push(['trackPageView'])` | Automatic (including SPA routes) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den Vergleich [A7s vs Matomo](/de/vs/matomo).

## Der Prompt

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
