---
title: Google Analytics 4
description: Import your GA4 history in one click via Google OAuth (or GA4 CSV) and let your coding agent migrate gtag.js to A7s cleanly.
---

Moving from Google Analytics 4 to A7s takes two parts: **importing your historical GA4 daily data in one click**, and **switching your `gtag.js` snippet to the A7s script** (side by side first, so you can verify numbers before removing GA4).

## 1. Import GA4 history in one click (zero data loss)

Before touching your codebase, bring your existing GA4 history into A7s so 30-day, 12-month, and all-time charts start full on day one:

### Option A: 1-click Google OAuth direct import (recommended)

1. Open **Settings → Integrations** (or your site's **Site Settings → `#ga4-import`**) and click **Connect Google Analytics 4** to sign in with read-only Google OAuth (`analytics.readonly`, plus `openid` and `email` solely to identify and display the connected Google account — no GA4 write or management permissions).
2. Select your auto-matched GA4 property and click **Import GA4 history**.
3. A7s automatically clamps the import end date before your first live A7s event (preventing any cutover-day double counting) and syncs up to **2 years** of daily totals, pages, sources, channels, countries, devices, browsers, OS, and events idempotently into ClickHouse.

### Option B: Upload GA4 CSV exports directly

If you cannot grant OAuth access (or only have exported spreadsheets), open **Site Settings → `#import-history`** and upload your GA4 CSV files directly. A7s automatically skips GA4's leading `#` metadata comment lines, converts `YYYYMMDD` dates, maps country names (such as `United States`, `Germany`, `Taiwan`) to ISO-2 codes, and recognizes `Active users`, `Views`, `Page path`, `Session source`, `Device category`, and `Event name`.

See [Integrations](/docs/integrations#google-analytics-4) for full details and troubleshooting.

## 2. How GA4 maps to A7s

GA4 loads via `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) or Google Tag Manager.

| GA4 | A7s |
| --- | --- |
| the `gtag.js` snippet (~150 KB) | `a7s-privacy.js` |
| automatic page views & SPA history changes | automatic page views & SPA route changes |
| enhanced measurement (outbound clicks, file downloads, scroll depth, form submits) | opt-in HTML attributes: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth`, `data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | native [Stripe / Creem / Waffo / Dodo Payments connector](/docs/revenue) (recommended), or `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID and user properties | omitted by design — A7s never tracks personal identities |

## 3. Agent-executable migration prompt

Paste this into Claude Code, Codex, Antigravity, or OpenClaw (replace `SITE_KEY` and `SITE_ID`):

```text
My A7s site key is SITE_KEY and my A7s GA4 import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#ga4-import.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/google-analytics.md
Move this project's analytics from Google Analytics 4 to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing GA4.

Stage 1A — Historical GA4 import (if browser tools or local GA4 CSV exports are available):
- Preferred (OAuth): Open https://a7s.ai/dashboard/sites/SITE_ID/settings#ga4-import, connect Google Analytics 4 (pause immediately if Google sign-in, 2FA, or CAPTCHA appears), confirm the matched property and auto-filled "Skip dates on/after" cutover date, and click "Import GA4 history".
- Fallback (CSV): Upload GA4 CSV exports directly at https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history (A7s skips leading # comments and parses YYYYMMDD dates automatically).

Stage 1B — Side-by-side dual-tracking in code (do NOT remove GA4 yet):
- Add these two lines, in this order, inside <head> on every page, once, next to the existing GA4 code:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route changes automatically. Add no manual page view calls.
- Next to every gtag('event', name, params) call, add window.a7s?.(name, props) inside try/catch, keeping up to 16 scalar parameters (strings, numbers, or booleans). Leave the gtag calls in place.
- Next to gtag('event', 'purchase', ...), add window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) — or note if payments will be synced directly via A7s's Stripe/Creem/Waffo/Dodo connector.
- Never pass user_id, email addresses, names, or other personal data to A7s, and never print or commit secrets.
- If GA4 runs through Google Tag Manager, do not edit the GTM container; list which tags and triggers I should review instead.
- Run typecheck/tests and report modified files, mapped/unmapped events, and imported GA4 date ranges & row counts.

Stage 2 — Clean removal (ONLY when I explicitly ask after 24–72h parity check):
Remove gtag.js, the GA4 measurement id, every gtag() call, and any GA4 packages and environment variables.
```

## After the switch

Compare A7s against GA4 for a few days (or ask your AI via [MCP / Ask AI](/docs/mcp) to audit both sides). Settings that live only inside Google's UI, such as Google Ads links or ad audiences, have no equivalent in code; once you finish Stage 2, remove GTM as well if it only served GA4.
