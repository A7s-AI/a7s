---
title: Google Analytics 4
description: Import your GA4 history in one click via Google OAuth and move your code from gtag.js to A7s cleanly.
---

Moving from Google Analytics 4 to A7s takes two parts: **importing your historical GA4 daily data in one click**, and **switching your `gtag.js` snippet to the `< 2 KB` A7s script** (side by side first, so you can verify numbers before removing GA4).

## 1. Import GA4 history in one click (zero data loss)

Before you touch your codebase, bring your existing GA4 history into A7s so your 30-day, 12-month, and all-time charts start full on day one:

1. Open **Settings → Integrations** (or your site's **Site Settings → Integrations**) and click **Connect Google Analytics 4** to sign in with Google OAuth (strictly read-only `analytics.readonly`).
2. Select your GA4 property and click **Import history**.
3. A7s automatically clamps the import end date before your first live A7s event (preventing any cutover-day double counting) and syncs daily totals, pages, sources, channels, countries, devices, browsers, OS, and events idempotently into ClickHouse.

See [Integrations](/docs/integrations#google-analytics-4) for full details and troubleshooting.

## 2. How GA4 maps to A7s

GA4 loads via `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) or Google Tag Manager.

| GA4 | A7s |
| --- | --- |
| the `gtag.js` snippet (~50 KB) | the A7s script tag (`< 2 KB` gzipped) |
| automatic page views & SPA history changes | automatic page views & SPA route changes |
| enhanced measurement (outbound clicks, file downloads, scroll depth, form submits) | opt-in HTML attributes: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth`, `data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | native [Stripe / Creem / Waffo / Dodo Payments connector](/docs/revenue) (recommended), or `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID and user properties | omitted by design — A7s never tracks personal identities |

## 3. Coding-agent migration prompt

Paste this into Claude Code, Codex, or Cursor:

```text
My A7s site key is SITE_KEY. Move this project's analytics from Google Analytics 4 to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the existing GA4 code:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  The script counts page views and SPA route changes automatically. Add no page view calls.
- Next to every gtag('event', name, params) call, add window.a7s?.(name, props), keeping up to 16 scalar parameters (strings, numbers, or booleans). Leave the gtag calls in place.
- Next to gtag('event', 'purchase', ...), add window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) — or note if payments will be synced directly via A7s's Stripe/Creem/Waffo/Dodo connector.
- Do not pass user_id, email addresses, names, or other personal data to A7s.
- If GA4 runs through Google Tag Manager, do not edit the GTM container; list which tags and triggers I should review instead.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove gtag.js, the GA4 measurement id, every gtag() call, and any GA4 packages and environment variables.
```

## After the switch

Compare A7s against GA4 for a few days (or ask your AI via [MCP / Ask AI](/docs/mcp) to audit both sides). Settings that live only inside Google's UI, such as Google Ads links or ad audiences, have no equivalent in code; once you finish Step 2, remove GTM as well if it only served GA4.
