---
title: Peec AI
description: A two-stage human- and agent-executable playbook to move from Peec AI to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Upgrade from Peec AI to first-party AI telemetry

Peec AI runs outside your website via synthetic prompt polling and has no first-party site history to export. Adding A7s takes 60 seconds and immediately starts recording **real** `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, and `PerplexityBot` crawls (free, unbilled) alongside actual AI referral clicks and Stripe/Creem/Waffo revenue.

## 2. How Peec AI maps to A7s

Peec AI has no tracking script on your site. A7s adds one script tag (plus optional Server-Side middleware for edge AI bots) to turn synthetic GEO guesses into first-party traffic and revenue proof.

| Peec AI | A7s |
| --- | --- |
| External synthetic prompt checks ($95–$495/mo) | A7s 1st-party AI crawler + referral + revenue dashboard ($0–$19/mo) |
| No real AI crawler access logs | 25+ AI bots tracked automatically (GPTBot, ClaudeBot, PerplexityBot — unbilled) |
| No real ChatGPT/Perplexity click & Stripe attribution | Native AI referrals → Stripe / Creem / Waffo revenue funnel |
| No developer coding-agent MCP | 46 native MCP tools for Claude Code, Antigravity & Codex |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Peec AI comparison](/vs/peec-ai).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/peec-ai.md
Move this project's analytics from Peec AI to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Peec AI.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Peec AI yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the two A7s script lines inside `<head>` on every page to start tracking real human visitors, AI referrals (ChatGPT, Perplexity, Claude, Gemini), and conversions immediately.
- If this repo has a server middleware / edge proxy (Next.js, Cloudflare Workers, TanStack Start, Express), check https://a7s.ai/docs/server-side.md and suggest adding the lightweight AI-crawler forwarder so non-JS bots like GPTBot and ClaudeBot are captured with 100% precision.
- Do NOT remove any existing analytics yet; report modified files and verify the tag loads cleanly.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: cancel your $95–$495/mo Peec AI subscription once A7s first-party AI crawler & revenue numbers are flowing.
```
