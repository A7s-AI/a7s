---
title: GoatCounter
description: A two-stage human- and agent-executable playbook to move from GoatCounter to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import GoatCounter historical data

Export your GoatCounter CSV (**Settings → Export**) and upload it at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s deduplicates and protects the cutover date automatically.

## 2. How GoatCounter maps to A7s

GoatCounter loads `count.js` from `gc.zgo.at` (`3.25 KB` gzip measured) and tracks custom events via `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | `a7s-privacy.js` (`data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (pageview) | Automatic on page load & History API route changes |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs GoatCounter comparison](/vs/goatcounter).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/goatcounter.md
Move this project's analytics from GoatCounter to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing GoatCounter.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove GoatCounter yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `goatcounter.count({ path, title, event: true })` event call to `window.a7s?.(path || title)`.
- Skip plain pageview `goatcounter.count()` calls — A7s tracks SPA routes automatically.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `gc.zgo.at/count.js`, `data-goatcounter`, and all `window.goatcounter.*` calls.
```
