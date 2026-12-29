---
title: OpenPanel
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von OpenPanel zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus OpenPanel und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

OpenPanel loads `op1.js` from `openpanel.dev` (`3.58 KB` gzip measured) or `@openpanel/web` and tracks events via `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | `a7s-privacy.js` (`data-site`) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs OpenPanel](/de/vs/openpanel).

## Der Prompt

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
