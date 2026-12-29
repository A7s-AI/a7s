---
title: Otterly.AI
description: A two-stage human- and agent-executable playbook to move from Otterly.AI to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Upgrade from Otterly.AI to first-party AI telemetry

Otterly.AI operates externally via prompt credits and collects no first-party website sessions. Installing A7s takes one tag and immediately reveals real AI crawler visits (unbilled), actual LLM referral traffic, and Stripe/Creem/Waffo revenue—plus 46 MCP tools included even on Free.

## 2. How Otterly.AI maps to A7s

Otterly.AI installs no site script and locks API/MCP behind $189/mo Standard. A7s gives you a tag with optional cookieless mode + 46 MCP tools from `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 46 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Otterly.AI comparison](/vs/otterly-ai).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/otterly-ai.md
Move this project's analytics from Otterly.AI to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Otterly.AI.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Otterly.AI yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the two A7s script lines inside `<head>` on every page to capture real human visits and AI referrals immediately.
- If the project runs edge/server middleware, check https://a7s.ai/docs/server-side.md and propose the lightweight AI crawler forwarder so headless bots (GPTBot, ClaudeBot, PerplexityBot) are captured with zero JS dependency.
- Connect A7s MCP (https://a7s.ai/docs/mcp.md) so you can query live AI traffic and revenue directly from the IDE.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: cancel your $29–$489/mo Otterly.AI subscription once A7s first-party AI & revenue dashboards are live.
```
