---
title: Amplitude
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Amplitude zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Amplitude und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Amplitude loads a `34.69 KB` gzip (`129.2 KB` raw) browser SDK using `amplitude.track(name, props)` and `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` or native Stripe/Creem/Waffo webhook |
| `amplitude.setUserId()` / `amplitude.identify()` | Skip PII — keep public pages cookieless |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Amplitude](/de/vs/amplitude).

## Der Prompt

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
