---
title: Swetrix
description: A two-stage human- and agent-executable playbook to move from Swetrix to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Swetrix historical data

Export historical CSV stats from Swetrix and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`) with automatic cutover protection.

## 2. How Swetrix maps to A7s

Swetrix loads `swetrix.js` from `swetrix.org` (`6.54 KB` gzip measured) and tracks events via `swetrix.track({ ev, meta })`.

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | `a7s-privacy.js` (`data-site`) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Automatic on page load & SPA routes |
| `swetrix.trackErrors()` | Keep separate dedicated error tracker (e.g. Sentry) if needed |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Swetrix comparison](/vs/swetrix).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/swetrix.md
Move this project's analytics from Swetrix to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Swetrix.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Swetrix yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `swetrix.track({ ev, meta })` call to `window.a7s?.(ev, meta)` (exclude PII).
- Skip `swetrix.trackViews()` (A7s tracks pageviews and SPA transitions automatically).
- Note any `swetrix.trackErrors()` usage so I know whether to keep a separate error logger before Stage 2.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `swetrix.org/swetrix.js`, `swetrix` npm package, `swetrix.init()`, and all `swetrix.track*()` calls.
```
