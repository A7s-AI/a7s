---
title: Peec AI
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Peec AI zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Peec AI arbeitet extern ohne First-Party-Website-Daten. Mit dem A7s-Skript erfasst du sofort echte AI-Crawler (GPTBot, ClaudeBot, PerplexityBot — kostenlos), echte AI-Referrals und Stripe/Creem/Waffo-Umsätze.

Peec AI has no tracking script on your site. A7s adds one script tag (plus optional Server-Side middleware for edge AI bots) to turn synthetic GEO guesses into first-party traffic and revenue proof.

| Peec AI | A7s |
| --- | --- |
| External synthetic prompt checks ($95–$495/mo) | A7s 1st-party AI crawler + referral + revenue dashboard ($0–$19/mo) |
| No real AI crawler access logs | 25+ AI bots tracked automatically (GPTBot, ClaudeBot, PerplexityBot — unbilled) |
| No real ChatGPT/Perplexity click & Stripe attribution | Native AI referrals → Stripe / Creem / Waffo revenue funnel |
| No developer coding-agent MCP | 46 native MCP tools for Claude Code, Antigravity & Codex |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Peec AI](/de/vs/peec-ai).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Peec AI to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to start tracking real human visitors, AI referrals (ChatGPT, Perplexity, Claude, Gemini), and conversions immediately.
- If this repo has a server middleware / edge proxy (Next.js, Cloudflare Workers, TanStack Start, Express), check https://a7s.ai/docs/server-side.md and suggest adding the lightweight AI-crawler forwarder so non-JS bots like GPTBot and ClaudeBot are captured with 100% precision.
- Do NOT remove any existing analytics yet; report modified files and verify the tag loads cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel your $95–$495/mo Peec AI subscription once A7s first-party AI crawler & revenue numbers are flowing.
```
