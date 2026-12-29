---
title: Umami
description: Import Umami historical data (raw event CSV auto-split into 8 tables or summary CSV) and let your coding agent migrate your code from Umami to A7s.
---

Moving from Umami (Cloud or self-hosted) to A7s takes two parts: **importing your Umami historical data in one click**, and **adding the A7s snippet beside Umami** to mirror custom events and revenue cleanly before switching over.

## 1. Import Umami historical data in one click

Open **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`) and upload your Umami CSV export directly — A7s supports both Umami export formats out of the box:

### Option A: Raw Umami `website_event` CSV (recommended — auto-splits into up to 8 tables)

If you export raw events from Umami Cloud or your self-hosted Postgres/MySQL database (`website_event` joined with `session`), upload the **single CSV file** directly. When A7s sees timestamp + multiple dimension columns without pre-aggregated totals, it automatically aggregates by day + `session_id` in your browser and expands it into up to **8 daily rollup tables**:

- **Required time column**: `created_at` (or `timestamp` / `date`, ISO-8601 or `YYYY-MM-DD`)
- **Recommended deduplication column**: `session_id` (counts exact daily unique visitors)
- **Auto-detected dimensions**: `url_path` → pages, `referrer_domain` → sources, `country` → countries, `device` → devices, `browser` → browsers, `os` → operating systems, `event_name` + `event_type` (`2` or non-empty `event_name`) → custom events.

Self-hosted Postgres quick export example:

```sql
\copy (
  SELECT e.created_at, e.session_id, e.url_path, e.referrer_domain,
         s.country, s.device, s.browser, s.os, e.event_type, e.event_name
  FROM website_event e
  JOIN session s ON s.session_id = e.session_id
  WHERE e.website_id = '<YOUR_UMAMI_WEBSITE_ID>'
) TO 'umami-export.csv' WITH CSV HEADER;
```

### Option B: Daily summary CSV

You can also upload daily summary CSVs containing `date` + `visitors` / `pageviews` (and an optional dimension column such as `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, or `event_name`).

**Cutover safety**: Confirm the auto-filled **Skip dates on/after** date (the first local day A7s received live events) before clicking **Import**. CSV imports are append-only and automatically skip existing `(date, dimension, key)` entries without double-counting or overwriting prior rows.

## 2. How Umami maps to A7s

| Umami | A7s |
| --- | --- |
| the Umami script (`data-website-id`) | the A7s script tag (`data-site`) |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` with `data-umami-event-plan="pro"` | a click handler calling `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | native [Stripe / Creem / Waffo / Dodo connector](/docs/revenue) or `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })` |
| `umami.identify(…)` | omitted — A7s never identifies individuals |

Umami keeps nothing in the browser. A7s keeps a first-party random ID by default; if you want zero browser storage, enable [cookieless mode](/docs/privacy-options).

## 3. Agent-executable migration prompt

Paste this into Claude Code, Codex, Antigravity, or OpenClaw (replace `SITE_KEY` and `SITE_ID`):

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/umami.md
Move this project's analytics from Umami to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Umami.

Stage 1A — Historical data import (if browser tools or a local Umami CSV export are available):
- Export my site's Umami CSV (raw website_event CSV with created_at, session_id, url_path, referrer_domain, country, device, browser, os, event_type, event_name — or daily summary CSVs). Pause immediately if sign-in, 2FA, or CAPTCHA is needed.
- Open https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history, verify the auto-filled "Skip dates on/after" cutover date, upload the CSV directly (A7s auto-splits raw event CSVs into up to 8 rollup tables), click Import, and wait until every table shows OK.

Stage 1B — Side-by-side dual-tracking in code (do NOT remove Umami yet):
- Add these two lines, in this order, inside <head> on every page, once, next to the Umami script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual page view calls.
- Next to every umami.track(name, data) call, add window.a7s?.(name, data) inside try/catch with up to 16 scalar values (strings, numbers, booleans). Keep the Umami calls in place.
- For elements with data-umami-event attributes, add a click handler that calls window.a7s?.(name, props) using the data-umami-event-* attributes.
- Where Umami receives revenue and currency, add window.a7s?.('revenue', { amount, currency, orderId }) using the real order id in scope (tell me instead of inventing one).
- Never pass umami.identify() data, emails, or names to A7s, and never print or commit secrets.
- Run typecheck/tests and report modified files, mapped/unmapped events, and imported historical row counts.

Stage 2 — Clean removal (ONLY when I explicitly ask after 24–72h parity check):
Remove the Umami script, every umami.* call and data-umami-* attribute, and any Umami environment variables.
```
