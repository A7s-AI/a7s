---
title: Ahrefs Web Analytics
description: A two-stage human- and agent-executable playbook to move from Ahrefs Web Analytics to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Ahrefs Web Analytics historical data

Export CSV stats from Ahrefs Web Analytics and upload them under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Ahrefs Web Analytics maps to A7s

Ahrefs Web Analytics loads `analytics.js` from `analytics.ahrefs.com` (`2.81 KB` gzip measured) with a `data-key` attribute and `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | `a7s-privacy.js` (`data-site`) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| No payment attribution | A7s native Stripe / Creem / Waffo revenue webhooks + 46 MCP tools |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Ahrefs Web Analytics comparison](/vs/ahrefs-web-analytics).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/ahrefs-web-analytics.md
Move this project's analytics from Ahrefs Web Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Ahrefs Web Analytics.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Ahrefs Web Analytics yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the A7s snippet alongside `analytics.ahrefs.com/analytics.js` without deleting Ahrefs yet.
- Mirror every `AhrefsAnalytics.sendEvent(name, props)` call to `window.a7s?.(name, props)`.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `analytics.ahrefs.com/analytics.js`, `data-key`, and any `AhrefsAnalytics.*` calls.
```
