---
title: Pirsch Analytics
description: A two-stage human- and agent-executable playbook to move from Pirsch Analytics to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Pirsch Analytics historical data

Export your daily CSVs from Pirsch (**Settings → Export** or API CSV export) and upload them under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s auto-detects date, visitors, views, paths, and referrers with automatic cutover protection (`Skip dates on/after`) and append-only row-level deduplication.

## 2. How Pirsch Analytics maps to A7s

Pirsch loads `pa.js` from `api.pirsch.io` (`3.37 KB` gzip measured) and tracks custom events via `pirsch(name, { meta })` or `data-pirsch-event` attributes.

| Pirsch Analytics | A7s |
| --- | --- |
| Pirsch script (`api.pirsch.io/pa.js`, `data-code`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Server-side `pirsch-sdk` middleware hits | Optional A7s Server-Side API (`/docs/server-side`) + frontend tag |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Pirsch Analytics comparison](/vs/pirsch).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/pirsch.md
Move this project's analytics from Pirsch Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Pirsch Analytics.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Pirsch Analytics yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `pirsch(name, { meta })` call to `window.a7s?.(name, meta)` inside a try/catch (skip duration/non_interactive noise unless meaningful).
- Beside any `data-pirsch-event` DOM attribute, add `data-a7s-event` with the same event name.
- Leave server-side Pirsch SDK calls untouched during Stage 1, and list any server-only routes.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `api.pirsch.io/pa.js`, `pirsch-sdk` imports, all `pirsch()` calls, `data-pirsch-*` attributes, and Pirsch env vars.
```
