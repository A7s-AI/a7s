---
title: Vemetric
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Vemetric zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Vemetric und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Vemetric loads `main.js` from `cdn.vemetric.com` (`2.57 KB` gzip measured) and tracks events via `vmtr.trackEvent(name, { eventData })` or `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| Vemetric script (`cdn.vemetric.com/main.js`, `data-token`) | `a7s-privacy.js` (`data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Skip PII — attribute payments natively via Stripe/Creem/Waffo |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Vemetric](/de/vs/vemetric).

## Der Prompt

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
