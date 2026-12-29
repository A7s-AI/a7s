---
title: Hotjar (Contentsquare)
description: A two-stage human- and agent-executable playbook to move from Hotjar (Contentsquare) to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Hotjar (Contentsquare) historical data

Hotjar / Contentsquare focuses on session recordings rather than historical pageview exports. Install A7s side by side immediately so you start capturing traffic, AI crawlers, and conversions from day one.

## 2. How Hotjar (Contentsquare) maps to A7s

Hotjar / Contentsquare injects heavy `~35–55 KB+` cookie-based replay tags (`static.hotjar.com` / `t.contentsquare.net`) and triggers events via `hj('event', name)`.

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Hotjar / Contentsquare tag (`~38 KB+` gzip, cookies) | `a7s-privacy.js` (`data-site`) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Automatic on History API route changes |
| `hj('identify', ...)` | Skip PII — zero personal data sent to A7s |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Hotjar (Contentsquare) comparison](/vs/hotjar).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/hotjar.md
Move this project's analytics from Hotjar (Contentsquare) to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Hotjar (Contentsquare).

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Hotjar (Contentsquare) yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the A7s snippet alongside the existing Hotjar / Contentsquare tag without deleting Hotjar yet.
- Mirror every `hj('event', name)` call to `window.a7s?.(name)`.
- Skip `hj('stateChange')` (A7s tracks SPA routes automatically) and never mirror `hj('identify')`.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `static.hotjar.com` / `t.contentsquare.net` snippets, `@hotjar/browser` packages, and all `hj()` calls.
```
