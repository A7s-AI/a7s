---
title: Fathom Analytics
description: A prompt that moves a site from Fathom Analytics to A7s, events and revenue values included.
---

## 1. Import Fathom historical CSV data

Export your daily CSVs from Fathom (totals, pages, referrers, devices, browsers, or countries) and upload them directly under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s natively recognizes Fathom column names (`uniques`, `pageviews`, `pathname`, `referrer_hostname`, country names), strips full URLs to clean paths, applies the automatic cutover date (`Skip dates on/after`) to prevent double counting, and skips existing `(date, dimension, key)` entries via append-only row-level deduplication.

## 2. How Fathom maps to A7s

Fathom loads `script.js` from `cdn.usefathom.com` (or a custom domain) and tracks goals via `fathom.trackEvent(name, { _value })` (where `_value` is usually in cents).

| Fathom Analytics | A7s |
| --- | --- |
| Fathom script tag (`data-site`) | A7s script tag (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | Automatic on History API changes |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also the full [A7s vs Fathom Analytics comparison](/vs/fathom).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/fathom.md
Move this project's analytics from Fathom Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Fathom.

Stage 1A — Historical CSV import (if browser tools or local Fathom CSV exports are available):
- Upload the exported Fathom CSV files at https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history, confirm the auto-filled "Skip dates on/after" cutover date, and click Import (pause immediately for login/2FA/CAPTCHA).

Stage 1B — Side-by-side dual-tracking in code (do NOT remove Fathom yet):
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
