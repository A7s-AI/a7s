---
title: Fathom Analytics
description: A prompt that moves a site from Fathom Analytics to A7s, events and revenue values included.
---

## Historische CSV-Daten importieren

Exportiere deine Tages-CSVs und lade sie direkt unter **Website-Einstellungen → `#import-history`** hoch. A7s erkennt Spaltennamen, Komma/Semikolon-Trennzeichen und Ländernamen automatisch, setzt das Stichtagsdatum gegen Doppelzählung und überspringt bestehende Einträge zeilenweise (Append-only).

Fathom loads `script.js` from `cdn.usefathom.com` (or a custom domain) and tracks goals via `fathom.trackEvent(name, { _value })` (where `_value` is usually in cents).

| Fathom Analytics | A7s |
| --- | --- |
| Fathom script tag (`data-site`) | A7s script tag (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | Automatic on History API changes |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den Vergleich [A7s vs Fathom Analytics](/de/vs/fathom).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Fathom Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Fathom Analytics script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every fathom.trackEvent(name) call without payment value, add window.a7s?.(name).
- When fathom.trackEvent(name, { _value }) represents a completed payment (Fathom stores cents), add window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) using the real currency and order id (tell me if either is missing instead of guessing).
- Skip fathom.trackPageview() because A7s already counts SPA route transitions.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the Fathom script, fathom-client imports, every fathom.*() call, and related environment variables.
```
