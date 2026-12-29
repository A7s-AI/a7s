---
title: Pirsch Analytics
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Pirsch Analytics zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Pirsch Analytics und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Pirsch loads `pa.js` from `api.pirsch.io` (`3.37 KB` gzip measured) and tracks custom events via `pirsch(name, { meta })` or `data-pirsch-event` attributes.

| Pirsch Analytics | A7s |
| --- | --- |
| Pirsch script (`api.pirsch.io/pa.js`, `data-code`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Server-side `pirsch-sdk` middleware hits | Optional A7s Server-Side API (`/docs/server-side`) + frontend tag |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Pirsch Analytics](/de/vs/pirsch).

## Der Prompt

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
