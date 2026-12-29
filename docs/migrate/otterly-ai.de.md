---
title: Otterly.AI
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Otterly.AI zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Otterly.AI arbeitet extern ohne First-Party-Website-Daten. Mit dem A7s-Skript erfasst du sofort echte AI-Crawler (GPTBot, ClaudeBot, PerplexityBot — kostenlos), echte AI-Referrals und Stripe/Creem/Waffo-Umsätze.

Otterly.AI installs no site script and locks API/MCP behind $189/mo Standard. A7s gives you a tag with optional cookieless mode + 46 MCP tools from `$0`.

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 46 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Otterly.AI](/de/vs/otterly-ai).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Otterly.AI to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to capture real human visits and AI referrals immediately.
- If the project runs edge/server middleware, check https://a7s.ai/docs/server-side.md and propose the lightweight AI crawler forwarder so headless bots (GPTBot, ClaudeBot, PerplexityBot) are captured with zero JS dependency.
- Connect A7s MCP (https://a7s.ai/docs/mcp.md) so you can query live AI traffic and revenue directly from the IDE.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel your $29–$489/mo Otterly.AI subscription once A7s first-party AI & revenue dashboards are live.
```
