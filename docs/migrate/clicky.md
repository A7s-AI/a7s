---
title: Clicky Web Analytics
description: A two-stage human- and agent-executable playbook to move from Clicky Web Analytics to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Clicky Web Analytics historical data

Export daily CSV reports from Clicky and upload them under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Clicky Web Analytics maps to A7s

Clicky loads legacy scripts from `static.getclicky.com` and logs custom goals via `clicky.goal(id, revenue)` and `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | `a7s-privacy.js` (`data-site`) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Clicky Web Analytics comparison](/vs/clicky).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/clicky.md
Move this project's analytics from Clicky Web Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Clicky Web Analytics.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Clicky Web Analytics yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror `clicky.log(href, title, 'click'|'download'|'outbound')` to `window.a7s?.(title || href)`.
- For `clicky.goal(name, revenue)`, mirror to `window.a7s?.('revenue', { amount: revenue, currency, orderId })` when it is a real payment (never invent an orderId).
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `static.getclicky.com` scripts, `clicky_site_ids`, noscript tracking pixels, and all `clicky.*()` calls.
```
