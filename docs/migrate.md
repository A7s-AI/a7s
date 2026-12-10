---
title: Migrate from another tool
description: Human- and agent-ready playbooks to move your site, custom events, and historical data to A7s, with side-by-side verification via API or MCP.
---

Moving to A7s is designed for both humans and coding agents (Claude Code, Cursor, Codex). Every guide below includes a feature mapping table and a ready-to-paste prompt that migrates your site in **two safe stages**:

1. **Side by side (dual-tracking).** The agent adds A7s next to your current analytics tool and mirrors interactive events to both. Nothing is removed yet.
2. **Verify & cut over.** Import your historical data, compare numbers over a few days (manually or automatically through A7s MCP / API), then ask the agent to remove the old tool.

## For AI agents

Every documentation page on A7s is available as raw Markdown by appending `.md` (for example `https://a7s.ai/docs/migrate/plausible.md`), and the complete machine-readable index lives at `https://a7s.ai/llms.txt`.

Agents can also verify your migration automatically using read-only analytics access:

- **MCP server (`https://a7s.ai/mcp`)**: Connect Claude Code, Cursor, VS Code, or ChatGPT with OAuth and manage authorized clients under **Settings → Connected apps** (`/settings/connected-apps`). See [MCP server](/docs/mcp).
- **API keys (`a7s_k_…`)**: Create, inspect, or revoke workspace API keys under **Settings → API Keys** (`/settings/apikeys`) for scripts, CI parity checks, or non-OAuth MCP clients. See [API](/docs/api).

## Choose your current tool

- [Plausible](/docs/migrate/plausible) *(includes 1-click `.zip` / CSV historical import)*
- [Google Analytics 4](/docs/migrate/google-analytics)
- [Umami](/docs/migrate/umami)
- [DataFast](/docs/migrate/datafast)
- [Vercel Web Analytics](/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/docs/migrate/cloudflare-web-analytics)
- [PostHog](/docs/migrate/posthog)
- [Matomo](/docs/migrate/matomo)
- [Fathom Analytics](/docs/migrate/fathom)
- [Simple Analytics](/docs/migrate/simple-analytics)
- [Microsoft Clarity](/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/docs/migrate/baidu-tongji)

## Before you start

Add your site in A7s and copy its public site key (starts with `s_`). Each prompt begins with `My A7s site key is SITE_KEY.` — replace `SITE_KEY` before pasting it into your agent. If you also enable [server-side collection](/docs/server-side) for AI crawlers or verified revenue webhooks, put the secret key (`a7s_sk_…`) in your server environment yourself; never paste it into a prompt or commit it to git.

## Importing historical data

A7s keeps aggregated daily totals forever on every plan and supports importing past data directly into **Site Settings → Import history (Plausible ZIP / CSV)**:

- **From Plausible**: Export your site's `.zip` archive in Plausible and drop the entire `.zip` directly into A7s. All 8 core tables (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) unpack and import in one click.
- **From GA4, Umami, Fathom, Matomo, or any other tool**: Export daily summary CSVs with a `date` (`YYYY-MM-DD`) column plus `visitors` / `pageviews` (and optional dimension column `page`, `source`, `country`, `device`, `browser`, `operating_system`, or `name` + `events`), then upload them on the same page.
- **Preventing double-counting during dual-tracking**: Set the optional **Skip dates on/after** date to the first day A7s started collecting live traffic. Re-uploading the exact same file is automatically deduplicated by ClickHouse.

## Expect small differences during dual-tracking

Two analytics tools rarely match to the single visitor:

- **Humans vs. AI**: A7s separates human visitors from AI crawlers, fetchers, agents, and bots. Other tools either drop AI traffic completely or mix headless browsers into human counts.
- **Unique visitors over 7–30 days**: Cookieless tools (like Plausible) reset visitor hashes daily at midnight. A7s uses a first-party random ID by default so multi-day returning visitors are deduplicated across days (same-day counts stay close; 30-day unique visitors in A7s are typically slightly lower unless you enable [cookieless mode](/docs/privacy-options)).
- **Bounce rate parity**: Never mirror passive viewport/impression events into A7s if your old tool skipped them — interactive custom events count as engagement in both Plausible and A7s.
