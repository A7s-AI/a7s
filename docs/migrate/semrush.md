---
title: Semrush AI Visibility
description: A two-stage human- and agent-executable playbook to move from Semrush AI Visibility to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Upgrade from Semrush AI Visibility to first-party AI telemetry

Semrush's $99/mo-per-domain AI Visibility Toolkit estimates brand mentions externally without installing a site tag. Add A7s in 60 seconds across all your domains (10 sites on $9/mo, unlimited on $19/mo) to capture 100% real AI crawlers, real AI referrals, and real Stripe/Creem/Waffo revenue.

## 2. How Semrush AI Visibility maps to A7s

Semrush provides external estimates and synthetic prompts; A7s adds a first-party tracker + optional edge AI crawler forwarder + 46 MCP tools.

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/mo PER DOMAIN AI Visibility (25 prompts) | A7s $0 Free / $9 (10 sites) / $19/mo (unlimited sites) |
| Estimated third-party traffic guesses | 100% real unsampled human sessions & 25+ unbilled AI crawlers |
| Zero revenue attribution | Native Stripe, Creem & Waffo webhook attribution |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Semrush AI Visibility comparison](/vs/semrush).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/semrush.md
Move this project's analytics from Semrush AI Visibility to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Semrush AI Visibility.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Semrush AI Visibility yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the two A7s script lines inside `<head>` on every page to capture 100% real human traffic, AI referrals, and conversions across all domains.
- If the repo uses edge/server middleware, check https://a7s.ai/docs/server-side.md to capture headless AI crawlers (GPTBot, ClaudeBot, PerplexityBot) directly.
- Report modified files and verify the script loads cleanly.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: cancel the $99/domain Semrush AI Visibility add-on once A7s first-party AI & revenue tracking is live.
```
