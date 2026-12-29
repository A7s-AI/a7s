---
title: Statcounter
description: A two-stage human- and agent-executable playbook to move from Statcounter to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Statcounter historical data

Export summary CSVs from Statcounter and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Statcounter maps to A7s

Statcounter loads `counter.js` (`18.65 KB` gzip / `55 KB` raw measured) along with `sc_project` and `sc_security` globals.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| 500-pageview free log cap | A7s 100K human PV/mo free forever |
| Legacy noscript image pixel | Remove in Stage 2; A7s is modern cookieless telemetry |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Statcounter comparison](/vs/statcounter).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/statcounter.md
Move this project's analytics from Statcounter to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Statcounter.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Statcounter yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the A7s snippet next to the existing Statcounter `sc_project` / `counter.js` block without deleting Statcounter yet.
- Check for any custom Statcounter click handlers and mirror them to `window.a7s?.(name)`.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible` globals, and `<noscript>` Statcounter pixels.
```
