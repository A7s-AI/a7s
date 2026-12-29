---
title: Mixpanel
description: A two-stage human- and agent-executable playbook to move from Mixpanel to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Mixpanel historical data

Export daily web traffic CSV summaries from Mixpanel Insights and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Mixpanel maps to A7s

Mixpanel ships a `40.92 KB` gzip (`128.6 KB` raw) browser SDK using `mixpanel.track(name, props)` and `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Automatic on page load & History API route changes |
| `mixpanel.identify()` / `mixpanel.people.set()` | Skip PII — keep A7s GDPR-banner free & use Stripe/Creem/Waffo webhooks |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Mixpanel comparison](/vs/mixpanel).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/mixpanel.md
Move this project's analytics from Mixpanel to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Mixpanel.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Mixpanel yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror key marketing/conversion `mixpanel.track(name, props)` calls to `window.a7s?.(name, cleanProps)`, stripping all email/name/userId PII.
- Skip `mixpanel.track_pageview()`, `mixpanel.identify()`, and `mixpanel.people.*()`.
- Note whether Mixpanel is still needed inside authenticated product screens before Stage 2 removal.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `mixpanel-browser` / CDN snippet, `mixpanel.init()`, and marketing-site `mixpanel.*()` calls.
```
