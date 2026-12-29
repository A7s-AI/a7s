---
title: Profound
description: A two-stage human- and agent-executable playbook to move from Profound to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Upgrade from Profound to first-party AI telemetry

Switching from Profound's enterprise demo-gated suite to self-serve A7s takes under 2 minutes: install our tag (plus optional edge middleware for headless AI bots) and get instant first-party AI crawler logs, AI referral attribution, and Stripe/Creem/Waffo revenue for $0–$19/mo.

## 2. How Profound maps to A7s

Profound requires enterprise CDN log integrations and sales contracts. A7s gives you turnkey web + AI + revenue analytics plus lightweight edge middleware.

| Profound | A7s |
| --- | --- |
| Enterprise demo & $399+/workspace contracts | Self-serve $0 Free / $9 Starter / $19 Pro (2M PV) |
| Separate web analytics still required | Human traffic, 25+ AI crawlers & revenue unified in one dashboard |
| No $0 developer MCP | 46 native MCP tools wired into Claude Code, Antigravity & Codex |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Profound comparison](/vs/profound).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/profound.md
Move this project's analytics from Profound to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Profound.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Profound yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the two A7s script lines inside `<head>` on every page for instant first-party web and AI referral analytics.
- Check if any Profound CDN log-forwarding worker or webhook exists in this repo; keep it untouched in Stage 1 and propose adding A7s's lightweight server-side AI crawler forwarder (https://a7s.ai/docs/server-side.md).
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove any Profound log-drain workers/endpoints and cancel your enterprise contract once verified.
```
