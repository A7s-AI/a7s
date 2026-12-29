---
title: Rybbit
description: A two-stage human- and agent-executable playbook to move from Rybbit to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Rybbit historical data

Export daily CSV reports from Rybbit (Cloud or self-hosted) and upload them under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Rybbit maps to A7s

Rybbit loads `script.js` from `app.rybbit.io/api/script.js` (`11.53 KB` gzip measured) and tracks custom events via `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | `a7s-privacy.js` (`data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Automatic on History API route changes |
| `window.rybbit.identify(userId)` | Skip PII — keep A7s cookieless & attach Stripe/Creem/Waffo webhooks |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Rybbit comparison](/vs/rybbit).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/rybbit.md
Move this project's analytics from Rybbit to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Rybbit.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Rybbit yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `window.rybbit?.event(name, props)` call to `window.a7s?.(name, props)` (strip PII).
- Skip `rybbit.pageview()` (A7s tracks SPA routes automatically) and skip `rybbit.identify()`.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `app.rybbit.io/api/script.js` (or self-hosted Rybbit script), `rybbit` calls, and Rybbit site-id env vars.
```
