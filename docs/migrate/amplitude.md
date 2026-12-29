---
title: Amplitude
description: A two-stage human- and agent-executable playbook to move from Amplitude to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Amplitude historical data

Export daily web traffic CSV summaries from Amplitude Charts and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`).

## 2. How Amplitude maps to A7s

Amplitude loads a `34.69 KB` gzip (`129.2 KB` raw) browser SDK using `amplitude.track(name, props)` and `amplitude.identify()`.

| Amplitude | A7s |
| --- | --- |
| `@amplitude/analytics-browser` (`34.69 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| `amplitude.track('CTA Click', { placement })` | `a7s('CTA Click', { placement })` |
| `amplitude.revenue(event)` | `a7s('revenue', { amount, currency, orderId })` or native Stripe/Creem/Waffo webhook |
| `amplitude.setUserId()` / `amplitude.identify()` | Skip PII — keep public pages cookieless |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Amplitude comparison](/vs/amplitude).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/amplitude.md
Move this project's analytics from Amplitude to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Amplitude.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Amplitude yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Mirror conversion/marketing `amplitude.track(name, props)` calls to `window.a7s?.(name, cleanProps)` (remove any PII).
- Skip `amplitude.setUserId()` and `amplitude.identify()`.
- Keep Amplitude untouched on Stage 1 so we can compare numbers cleanly.
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `@amplitude/analytics-browser` / CDN tags, `amplitude.init()`, and public-site `amplitude.*()` calls.
```
