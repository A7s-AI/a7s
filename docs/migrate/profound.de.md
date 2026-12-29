---
title: Profound
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Profound zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Profound arbeitet extern ohne First-Party-Website-Daten. Mit dem A7s-Skript erfasst du sofort echte AI-Crawler (GPTBot, ClaudeBot, PerplexityBot — kostenlos), echte AI-Referrals und Stripe/Creem/Waffo-Umsätze.

Profound requires enterprise CDN log integrations and sales contracts. A7s gives you turnkey web + AI + revenue analytics plus lightweight edge middleware.

| Profound | A7s |
| --- | --- |
| Enterprise demo & $399+/workspace contracts | Self-serve $0 Free / $9 Starter / $19 Pro (2M PV) |
| Separate web analytics still required | Human traffic, 25+ AI crawlers & revenue unified in one dashboard |
| No $0 developer MCP | 46 native MCP tools wired into Claude Code, Antigravity & Codex |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Profound](/de/vs/profound).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Profound to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page for instant first-party web and AI referral analytics.
- Check if any Profound CDN log-forwarding worker or webhook exists in this repo; keep it untouched in Stage 1 and propose adding A7s's lightweight server-side AI crawler forwarder (https://a7s.ai/docs/server-side.md).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove any Profound log-drain workers/endpoints and cancel your enterprise contract once verified.
```
