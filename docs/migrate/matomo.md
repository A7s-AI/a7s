---
title: Matomo
description: A prompt that moves a site from Matomo to A7s, mapping `_paq.push` events and ecommerce orders.
---

## 1. Import Matomo historical CSV data

Export daily CSV reports from Matomo and upload them directly under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s natively parses both `,` and European `;` delimiters, recognizes Matomo headers (`nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, country names), applies automatic cutover-date protection (`Skip dates on/after`), and skips existing `(date, dimension, key)` entries via append-only row-level deduplication.

## 2. How Matomo maps to A7s

Matomo queues calls through `window._paq.push([...])` for page views, link tracking, custom events (`trackEvent`), and orders (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s script tag |
| `_paq.push(['trackPageView'])` | Automatic (including SPA routes) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also the full [A7s vs Matomo comparison](/vs/matomo).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/matomo.md
Move this project's analytics from Matomo to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Matomo.

Stage 1A — Historical CSV import (if browser tools or local Matomo CSV exports are available):
- Upload the exported Matomo CSV files (comma- or semicolon-delimited) at https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history, confirm the auto-filled "Skip dates on/after" cutover date, and click Import (pause immediately for login/2FA/CAPTCHA).

Stage 1B — Side-by-side dual-tracking in code (do NOT remove Matomo yet):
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
