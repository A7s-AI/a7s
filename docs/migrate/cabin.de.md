---
title: Cabin Analytics
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Cabin Analytics zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Cabin Analytics und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Cabin loads `hello.js` from `scripts.withcabin.com` (`1.93 KB` gzip measured) and tracks events via `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | `a7s-privacy.js` (`data-site`) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Basic hits only | A7s adds 25+ AI crawlers, Stripe/Creem/Waffo revenue & 46 MCP tools |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Cabin Analytics](/de/vs/cabin).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Cabin Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `window.cabin?.event(name)` call to `window.a7s?.(name)`.
- No manual pageview calls needed — A7s tracks SPA transitions automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `scripts.withcabin.com/hello.js` and all `cabin.event()` calls.
```
