---
title: Piwik PRO
description: A two-stage human- and agent-executable playbook to move from Piwik PRO to A7s with zero data loss, AI crawler tracking, and revenue attribution.
---

## 1. Import Piwik PRO historical data

Export daily CSV reports from Piwik PRO Analytics and upload them at **Site Settings → Import history** (`/dashboard/sites/<siteId>/settings#import-history`). A7s supports both `,` and European `;` CSV delimiters automatically.

## 2. How Piwik PRO maps to A7s

Piwik PRO loads Tag Manager + Consent Manager + Analytics containers from `*.containers.piwik.pro` and tracks events via `_paq.push(['trackEvent', ...])`.

| Piwik PRO | A7s |
| --- | --- |
| Piwik PRO container + Consent Manager (`18–35 KB+`) | `a7s-privacy.js` (`data-site`) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Automatic on page load & History API route changes |
| Action-metered CMP banner loads | Eliminated completely with cookieless A7s |

Need zero browser storage? See [privacy options](/docs/privacy-options). See also our full live-tested [A7s vs Piwik PRO comparison](/vs/piwik-pro).

## 3. Agent-executable migration prompt

```text
My A7s site key is SITE_KEY and my A7s history import URL is https://a7s.ai/dashboard/sites/SITE_ID/settings#import-history.
Reference doc (plain Markdown): https://a7s.ai/docs/migrate/piwik-pro.md
Move this project's analytics from Piwik PRO to A7s in two stages. Complete Stage 1 now, run checks, and STOP before removing Piwik PRO.

Stage 1 — Side-by-side installation & event mirroring (do NOT remove Piwik PRO yet):
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views and SPA route transitions automatically. Add no manual pageview calls.
- Add the A7s snippet beside the Piwik PRO container without removing Piwik PRO yet.
- Mirror every `_paq.push(['trackEvent', category, action, name])` call to `window.a7s?.(action, { category, label: name })`.
- Skip `trackPageView` and `setUserId` (no PII).
- Do not send email addresses, names, or other personal data to A7s.
- Run project typecheck/tests and list modified files plus every event mapped or skipped.

Stage 2, ONLY when I explicitly confirm after verifying parity: remove `*.containers.piwik.pro` tags, Piwik PRO Consent Manager scripts, and all `_paq.push()` calls.
```
