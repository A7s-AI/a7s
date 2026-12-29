---
title: Migrate from another tool
description: Human- and agent-executable playbooks to import historical data from GA4, Plausible, Umami, Fathom, Simple Analytics, or Matomo and migrate your code cleanly to A7s.
---

Moving to A7s is designed so **either you or your coding agent** (Claude Code, Codex, Antigravity, OpenClaw) can complete the migration end to end without losing a single day of history. Every guide below follows a **two-stage safety protocol**:

1. **Stage 1 — Import history + side-by-side dual-tracking.** Import past traffic into A7s first (with automatic cutover-date protection so live traffic is never double-counted), then add the A7s snippet beside your current tool and mirror interactive events to both. Nothing is deleted yet.
2. **Stage 2 — Verify & cut over.** Compare numbers for 24–72 hours (in the dashboard or automatically via A7s MCP / HTTP API), then remove the old analytics snippet only after explicit approval.

## One-click historical data import (supported tools)

A7s keeps daily aggregated history **forever on every plan** and accepts historical imports from all major analytics tools under **Site Settings**:

| Current tool | Import method in A7s | What gets imported automatically |
| --- | --- | --- |
| **Google Analytics 4 (GA4)** | **1-click Google OAuth** (`Site Settings → #ga4-import`) *or* **GA4 CSV upload** (`#import-history`) | Up to 2 years of daily totals, pages, sources, channels, countries, devices, browsers, OS & events. CSV uploader also strips leading `#` comments, parses `YYYYMMDD` dates, and maps country names to ISO-2. |
| **Plausible (Cloud or CE)** | **Drop the full `.zip` archive** (`#import-history`) | Unpacks and imports all 8 core tables (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) in one click; auxiliary files are skipped automatically. |
| **Umami (Cloud or self-hosted)** | **Drop raw event CSV or daily summary CSV** (`#import-history`) | Dropping a raw `website_event` CSV (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) automatically aggregates and splits it into up to **8 daily rollup tables** in the browser before upload. |
| **Fathom Analytics** | **CSV upload** (`#import-history`) | Auto-detects `uniques` / `pathname` / `referrer_hostname`, strips domains & query strings to clean paths. |
| **Simple Analytics** | **CSV upload** (`#import-history`) | Auto-detects `path`, `referrer`, `country_code`, `device_type`, `browser_name`, `os_name`, `pageviews`, `visitors`. |
| **Matomo (Piwik)** | **CSV upload** (`#import-history`) | Supports both `,` and European `;` delimiters plus `nb_uniq_visitors`, `nb_visits`, `nb_pageviews`, and country names. |
| **Cloudflare / Other tools** | **CSV upload** (`#import-history`) | Any CSV with a date column (`YYYY-MM-DD`, ISO timestamp, `YYYYMMDD`, or `YYYY/MM/DD`) and `visitors`/`users`/`pageviews`/`events`. |

**Built-in safety guarantees:**

- **Automatic cutover guard (`beforeDate`)**: Once your site receives its first live A7s event, `#ga4-import` and `#import-history` automatically pre-fill **Skip dates on/after** with that local date so dual-tracking days are never double-counted.
- **Row-level append-only deduplication**: CSV imports check existing `(date, dimension, key)` entries and skip rows that already exist, so re-uploading a CSV never double-counts or overwrites prior rows. (If you ever need to replace already-imported CSV data for a specific table or date range, contact `support@a7s.ai` instead of uploading an edited CSV over existing rows.)
- **Seamless daily totals & one-click live switch**: Any date range that includes imported dates automatically reads from daily totals (imported days sum daily visitor estimates while live days are deduplicated across days, with filters and hourly buckets paused). From the site dashboard notice, click **View live data from …** to jump straight to your live raw-events range with full filters and hourly charts.

## Agent-executable playbook (for Claude Code, Codex, Antigravity & browser agents)

Every documentation page is served as raw Markdown by appending `.md` (for example `https://a7s.ai/docs/migrate.md`, `https://a7s.ai/docs/migrate/umami.md`), and the full machine index lives at `https://a7s.ai/llms.txt`.

If you are an AI agent migrating a site for the user, follow this exact checklist:

1. **Inspect the codebase first** to detect which analytics tool is currently installed (`gtag.js` / GTM, Plausible, Umami, Fathom, Simple Analytics, Matomo, PostHog, Vercel, Cloudflare, etc.) and read its dedicated guide at `https://a7s.ai/docs/migrate/<provider>.md`.
2. **Collect required inputs (never guess)**:
   - Public A7s site key (`s_…`) and target A7s `siteId` (if missing, ask the user or locate them in A7s).
   - Never ask for or print secret keys (`a7s_sk_…`) or API tokens in prompts/logs.
3. **Phase 1A — Historical import** *(when browser tools or local export files are available)*:
   - **GA4**: Open `https://a7s.ai/dashboard/sites/<siteId>/settings#ga4-import`, verify Google OAuth connection & matched property, confirm the auto-filled cutover date, and click **Import GA4 history** (pause immediately if Google sign-in, 2FA, or CAPTCHA appears).
   - **Plausible / Umami / Fathom / Simple Analytics / Matomo**: Export `.zip` or `.csv` from the old tool (or use the user's local export files), open `https://a7s.ai/dashboard/sites/<siteId>/settings#import-history`, confirm **Skip dates on/after**, upload the archive/CSVs directly (do **not** manually unzip Plausible `.zip` or manually split Umami raw event CSVs — A7s handles both automatically), and click **Import**.
4. **Phase 1B — Side-by-side dual-tracking in code (do NOT remove the old tool yet)**:
   - Mount the A7s stub and `<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>` once in the shared `<head>` / layout. Do not add manual pageview listeners. Do not add an `integrity` attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   - Mirror interactive custom events to `window.a7s?.(name, props)` inside `try/catch` with the same filters (skip passive impression events; never send PII such as emails, names, or user IDs).
   - Run project typecheck/tests and report: modified files, mapped/unmapped events, and imported historical date ranges & row counts. **Then STOP and wait for user approval.**
5. **Phase 2 — Parity verification & clean removal (only after explicit user confirmation)**:
   - Verify 24–72h live numbers using A7s [MCP server (`https://a7s.ai/mcp`)](/docs/mcp) or read-only [HTTP API](/docs/api) (`Settings → API Keys`), then remove the legacy script, calls, packages, and environment variables.

## Choose your current tool

- [Plausible](/docs/migrate/plausible) *(1-click `.zip` / CSV import + native `plausible-event-name=` compatibility)*
- [Google Analytics 4](/docs/migrate/google-analytics) *(1-click Google OAuth import + GA4 CSV support)*
- [Umami](/docs/migrate/umami) *(1-click raw `website_event` CSV auto-split into 8 tables + summary CSV)*
- [Fathom Analytics](/docs/migrate/fathom) *(1-click CSV import)*
- [Simple Analytics](/docs/migrate/simple-analytics) *(1-click CSV import)*
- [Matomo](/docs/migrate/matomo) *(1-click `,` / `;` CSV import)*
- [DataFast](/docs/migrate/datafast)
- [Vercel Web Analytics](/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/docs/migrate/cloudflare-web-analytics)
- [PostHog](/docs/migrate/posthog)
- [Microsoft Clarity](/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/docs/migrate/baidu-tongji)

## Expect small differences during dual-tracking

Two analytics tools rarely match to the exact single visitor:

- **Humans vs. AI**: A7s separates human visitors from AI crawlers, fetchers, agents, and bots. Other tools either drop AI traffic completely or mix headless browsers into human counts.
- **Unique visitors over 7–30 days**: Cookieless tools (like Plausible or Umami) reset visitor hashes daily or per session. A7s uses a first-party random ID by default so multi-day returning visitors are deduplicated across days. Even on a single day visitor counts can differ by more than 10%, and the gap usually grows with the number of days; pageviews are the numbers that should be close. See [why visitor counts differ from Plausible](/docs/comparing-numbers#plausible). In [cookieless mode](/docs/privacy-options) A7s also changes its ID every day.
- **Bounce rate parity**: Never mirror passive viewport/impression events into A7s if your old tool skipped them — interactive custom events count as engagement in A7s.

### More tools (2026 live-tested alternatives & migration guides)

**Lightweight & Privacy**

- [Pirsch Analytics](/docs/migrate/pirsch) · [comparison](/vs/pirsch)
- [Swetrix](/docs/migrate/swetrix) · [comparison](/vs/swetrix)
- [Cabin Analytics](/docs/migrate/cabin) · [comparison](/vs/cabin)
- [GoatCounter](/docs/migrate/goatcounter) · [comparison](/vs/goatcounter)
- [Clicky Web Analytics](/docs/migrate/clicky) · [comparison](/vs/clicky)
- [Statcounter](/docs/migrate/statcounter) · [comparison](/vs/statcounter)
- [Ahrefs Web Analytics](/docs/migrate/ahrefs-web-analytics) · [comparison](/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/docs/migrate/seline) · [comparison](/vs/seline)
- [OpenPanel](/docs/migrate/openpanel) · [comparison](/vs/openpanel)
- [Vemetric](/docs/migrate/vemetric) · [comparison](/vs/vemetric)
- [Rybbit](/docs/migrate/rybbit) · [comparison](/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/docs/migrate/mixpanel) · [comparison](/vs/mixpanel)
- [Amplitude](/docs/migrate/amplitude) · [comparison](/vs/amplitude)
- [Hotjar (Contentsquare)](/docs/migrate/hotjar) · [comparison](/vs/hotjar)
- [Piwik PRO](/docs/migrate/piwik-pro) · [comparison](/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/docs/migrate/peec-ai) · [comparison](/vs/peec-ai)
- [Otterly.AI](/docs/migrate/otterly-ai) · [comparison](/vs/otterly-ai)
- [Profound](/docs/migrate/profound) · [comparison](/vs/profound)
- [Semrush AI Visibility](/docs/migrate/semrush) · [comparison](/vs/semrush)

**China & Asia**

- [51.la (51LA)](/docs/migrate/51la) · [comparison](/vs/51la)
