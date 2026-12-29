---
title: Vemetric
description: A two-stage human- and agent-executable playbook to move from Vemetric to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Vemetric historical data

Export any available daily CSV data from Vemetric before its 1-month free retention window expires, and upload it at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Vemetric maps to A7s

Vemetric loads `main.js` from `cdn.vemetric.com` (`2.57 KB` gzip measured) and tracks events via `vmtr.trackEvent(name, { eventData })` or `data-vmtrc`.

| Vemetric | A7s |
| --- | --- |
| Vemetric script (`cdn.vemetric.com/main.js`, `data-token`) | `a7s-privacy.js` (`data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Skip PII — attribute payments natively via Stripe/Creem/Waffo |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Vemetric comparison](/vs/vemetric).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/vemetric.md
Move this project's analytics from Vemetric to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Vemetric.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Vemetric yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `vmtr.trackEvent(name, opts)` or `window.vmtr?.('trackEvent', ...)` call to `window.a7s?.(name, opts?.eventData)`.
- Beside `data-vmtrc` attributes, add `data-a7s-event`.
- Do NOT forward `vmtr.identify()` user emails/names.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `cdn.vemetric.com/main.js`, `@vemetric/*` SDK packages, `vmtr.*()` calls, and `data-vmtrc*` attributes.
```
