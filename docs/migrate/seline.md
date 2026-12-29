---
title: Seline
description: A two-stage human- and agent-executable playbook to move from Seline to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Seline historical data

Export CSV stats from your Seline project dashboard and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s maps date, pageviews, visitors, and paths automatically with built-in cutover protection.

## 2. How Seline maps to A7s

Seline loads `seline.js` from `cdn.seline.com` (`1.88 KB` gzip measured) and tracks events via `seline.track(name, data)` and `data-sln-event`.

| Seline | A7s |
| --- | --- |
| Seline script (`cdn.seline.com/seline.js`, `data-token`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (PII) | Skip PII — connect Stripe/Creem/Waffo webhooks natively in A7s |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Seline comparison](/vs/seline).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/seline.md
Move this project's analytics from Seline to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Seline.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Seline yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `seline.track(name, props)` call to `window.a7s?.(name, props)` (strip any email/name PII from props).
- Beside `data-sln-event` attributes, add `data-a7s-event`.
- Do NOT mirror `seline.setUser()` with emails or personal data — A7s stays cookieless and attributes revenue natively via Stripe/Creem/Waffo webhooks.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `cdn.seline.com/seline.js`, `@seline-analytics/web` imports, `seline.*()` calls, and `data-sln-*` attributes.
```
