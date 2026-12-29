---
title: Simple Analytics
description: A prompt that moves a site from Simple Analytics to A7s, including `sa_event` and auto-events.
---

## 1. Import Simple Analytics historical CSV data

Export daily CSV files from Simple Analytics and upload them directly under **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s auto-detects `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `visitors`, and `pageviews`, applies automatic cutover-date protection (`Skip dates on/after`), and skips existing `(date, dimension, key)` entries via append-only row-level deduplication.

## 2. How Simple Analytics maps to A7s

Simple Analytics loads `latest.js` (and optionally `auto-events.js`) and sends custom events through `window.sa_event(name, metadata)`.

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` script tag | A7s script tag |
| `auto-events.js` (outbound / downloads) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also the full [A7s vs Simple Analytics comparison](/vs/simple-analytics).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/simple-analytics.md
Move this project's analytics from Simple Analytics to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Simple Analytics.

Stage 1A — Historical CSV import (if browser tools or local Simple Analytics CSV exports are available):
- Upload the exported Simple Analytics CSV files at https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history, confirm the auto-filled "Skip dates on/after" cutover date, and click Import (pause immediately for login/2FA/CAPTCHA).

Stage 1B — Side-by-side dual-tracking in code (do NOT remove Simple Analytics yet):
- Add these two lines, in this order, inside <head> on every page, once, next to the Simple Analytics script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every window.sa_event?.(name, metadata) call, add window.a7s?.(name, metadata).
- On links/buttons carrying data-sa-link-event="name", also add data-a7s-event="name".
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove Simple Analytics latest.js / auto-events.js scripts, every sa_event() call, data-sa-* attributes, and noscript pixel tags.
```
