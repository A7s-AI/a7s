---
title: Cabin Analytics
description: A two-stage human- and agent-executable playbook to move from Cabin Analytics to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Cabin Analytics historical data

Export CSV reports from Cabin before its 30-day free retention rolls over, and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Cabin Analytics maps to A7s

Cabin loads `hello.js` from `scripts.withcabin.com` (`1.93 KB` gzip measured) and tracks events via `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | `a7s-privacy.js` (`data-site`) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Basic hits only | A7s adds 25+ AI crawlers, Stripe/Creem/Waffo revenue & 46 MCP tools |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Cabin Analytics comparison](/vs/cabin).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/cabin.md
Move this project's analytics from Cabin Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Cabin Analytics.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Cabin Analytics yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `window.cabin?.event(name)` call to `window.a7s?.(name)`.
- No manual pageview calls needed — A7s tracks SPA transitions automatically.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `scripts.withcabin.com/hello.js` and all `cabin.event()` calls.
```
