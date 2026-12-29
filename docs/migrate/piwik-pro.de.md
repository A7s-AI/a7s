---
title: Piwik PRO
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Piwik PRO zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Exportiere deine Tages-CSVs aus Piwik PRO und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen und Datumsformate automatisch, schützt den Stichtag vor Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Piwik PRO loads Tag Manager + Consent Manager + Analytics containers from `*.containers.piwik.pro` and tracks events via `_paq.push(['trackEvent', ...])`.

| Piwik PRO | A7s |
| --- | --- |
| Piwik PRO container + Consent Manager (`18–35 KB+`) | `a7s-privacy.js` (`data-site`) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Automatic on page load & History API route changes |
| Action-metered CMP banner loads | Eliminated completely with cookieless A7s |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Piwik PRO](/de/vs/piwik-pro).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Piwik PRO to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet beside the Piwik PRO container without removing Piwik PRO yet.
- Mirror every `_paq.push(['trackEvent', category, action, name])` call to `window.a7s?.(action, { category, label: name })`.
- Skip `trackPageView` and `setUserId` (no PII).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `*.containers.piwik.pro` tags, Piwik PRO Consent Manager scripts, and all `_paq.push()` calls.
```
