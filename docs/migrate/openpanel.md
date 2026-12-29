---
title: OpenPanel
description: A two-stage human- and agent-executable playbook to move from OpenPanel to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import OpenPanel historical data

Export historical CSV summaries from OpenPanel and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s automatically sets the cutover date and skips existing `(date, dimension, key)` entries via append-only row-level deduplication.

## 2. How OpenPanel maps to A7s

OpenPanel loads `op1.js` from `openpanel.dev` (`3.58 KB` gzip measured) or `@openpanel/web` and tracks events via `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | `a7s-privacy.js` (`data-site`) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs OpenPanel comparison](/vs/openpanel).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/openpanel.md
Move this project's analytics from OpenPanel to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing OpenPanel.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove OpenPanel yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror every `op.track(name, props)` or `window.op('track', name, props)` call to `window.a7s?.(name, props)` (omit any PII fields).
- Skip `op.screenView()` (A7s tracks SPA routes automatically) and skip `op.identify()` / `op.setGlobalProperties()` containing personal data.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs` packages, all `op.*()` calls, and OpenPanel client IDs.
```
