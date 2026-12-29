---
title: Semrush AI Visibility
description: Zweistufiger Migrations-Prompt für den sauberen Wechsel von Semrush AI Visibility zu A7s — inklusive Events, AI-Crawlern und Umsatz-Attribution.
---

## Historische Daten & Umstieg

Semrush AI Visibility arbeitet extern ohne First-Party-Website-Daten. Mit dem A7s-Skript erfasst du sofort echte AI-Crawler (GPTBot, ClaudeBot, PerplexityBot — kostenlos), echte AI-Referrals und Stripe/Creem/Waffo-Umsätze.

Semrush provides external estimates and synthetic prompts; A7s adds a first-party tracker + optional edge AI crawler forwarder + 46 MCP tools.

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/mo PER DOMAIN AI Visibility (25 prompts) | A7s $0 Free / $9 (10 sites) / $19/mo (unlimited sites) |
| Estimated third-party traffic guesses | 100% real unsampled human sessions & 25+ unbilled AI crawlers |
| Zero revenue attribution | Native Stripe, Creem & Waffo webhook attribution |

Kein Browser-Speicher gewünscht? Siehe [Datenschutz-Optionen](/de/docs/privacy-options). Siehe auch den ausführlichen Vergleich [A7s vs Semrush AI Visibility](/de/vs/semrush).

## Der Prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Semrush AI Visibility to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the two A7s script lines inside `<head>` on every page to capture 100% real human traffic, AI referrals, and conversions across all domains.
- If the repo uses edge/server middleware, check https://a7s.ai/docs/server-side.md to capture headless AI crawlers (GPTBot, ClaudeBot, PerplexityBot) directly.
- Report modified files and verify the script loads cleanly.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: cancel the $99/domain Semrush AI Visibility add-on once A7s first-party AI & revenue tracking is live.
```
