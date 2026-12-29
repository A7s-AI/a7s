---
title: Rybbit
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Rybbit zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Rybbit und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Rybbit loads `script.js` from `app.rybbit.io/api/script.js` (`11.53 KB` gzip measured) and tracks custom events via `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | `a7s-privacy.js` (`data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Automatic on History API route changes |
| `window.rybbit.identify(userId)` | Skip PII — keep A7s cookieless & attach Stripe/Creem/Waffo webhooks |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Rybbit](/de/vs/rybbit).

## Der Prompt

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
