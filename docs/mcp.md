---
title: MCP server & Ask AI
description: Ask Claude, ChatGPT, Cursor or any coding agent about your traffic, AI crawlers, Search Console SEO radars, Cloudflare edge errors, payment revenue, and SEO & AI Growth Intelligence — via 36 MCP tools or 1-click Ask AI.
---

A7s gives your AI assistant two ways to analyze live numbers and run SEO & AI growth checks:

1. **MCP server (`https://a7s.ai/mcp`)** — 36 live tools over OAuth 2.1 or an API key (16 analytics, GSC, Cloudflare & annotation tools + 20 Growth Intelligence SEO & AI tools), ideal for Claude Code, Cursor, Codex, VS Code, Claude Desktop, and ChatGPT.
2. **Ask AI (zero-setup dashboard packet)** — click **Ask AI** in any site bar to copy or download a 17-section live Markdown brief (with 4 analysis presets) and optionally mint & embed a read-only `stats:read` API key inside a 9-endpoint `curl` playbook.

Both read the exact same numbers as the dashboard and the [HTTP API](/docs/api), and neither can modify any site or workspace setting.

The MCP server address is:

```
https://a7s.ai/mcp
```

## Connect MCP

Most assistants connect by that address alone. When you add it, the assistant opens an A7s consent page: sign in, choose the workspace it may read, and click **Allow** (see [Signing in](#signing-in)).

### claude.ai and Claude Desktop

In claude.ai or Claude Desktop, open **Settings → Connectors**, choose **Add custom connector**, name it **A7s**, and enter `https://a7s.ai/mcp`. Claude opens the sign-in page; once you allow it, all 36 tools are available in your chats.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Then run `/mcp` in Claude Code, choose `a7s`, and sign in.

### ChatGPT

In ChatGPT, add a connector with the URL `https://a7s.ai/mcp` and OAuth authentication under **Settings → Apps & Connectors** (with developer mode enabled).

### Cursor

In `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Cursor shows a sign-in button for the server in its MCP settings.

### VS Code

In `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code prompts you to sign in when the server first starts.

### Other clients

Any client speaking MCP over Streamable HTTP can connect with OAuth 2.1 or [an API key](#with-an-api-key).

## Ask AI (Zero-setup packet + live read-only API key)

When you want to drop full context into a web chat (Claude, ChatGPT, Gemini) or hand a coding agent an ad-hoc briefing without setting up MCP:

1. Open any site dashboard and click **Ask AI** (or press `⌘K` → *Open Ask AI*).
2. Pick one of 4 analysis presets: **Anomaly & Growth Audit**, **GEO & AI Visibility**, **Conversion & Goals**, or **Executive Brief**.
3. *(Optional, members only)* Click **Generate read-only key** (or paste an existing `a7s_…` key) to embed a `stats:read` workspace key directly into the exported `curl` playbook so the AI can run follow-up queries across all 9 stats endpoints on its own. Keys stay in browser memory only and can be revoked anytime under **Settings → API Keys**.
4. Click **Copy Full AI Packet** (up to 17 Markdown sections: KPIs + deltas, session quality, timeseries + peak/low, channels, sources, campaigns, pages, entry/exit pages, countries, devices, browsers, OS, goals with CR%, AI crawlers, GSC, and Cloudflare) or **Download `.md`**.

Copying static Ask AI packets does **not** count toward your monthly MCP/API query quota.

## Signing in

When an MCP assistant connects for the first time, A7s shows a consent page naming the app and redirect URI. Sign in, pick the **workspace** it may read, and click **Allow**.

- The assistant reads every site in that workspace and nothing else.
- Every tool is strictly read-only (`stats:read`).
- **Settings → Connected apps** lists every authorized client with its last-used time and 1-click revoke.

### With an API key

Clients that do not support OAuth, and your own scripts, can send a workspace API key (`Settings → API Keys`) as `Authorization: Bearer a7s_…`:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

## All 36 MCP tools

### Web traffic, AI readers & revenue

| Tool | What it answers |
| --- | --- |
| `list_sites` | All sites the assistant can read, with IDs, domains, and time zones (never counts against monthly query quota). |
| `get_top_stats` | Visitors, pageviews, AI visits, AI share, AI-referred humans, and revenue, compared with `previous`, `dow` (same day of week), or `yoy`. |
| `get_timeseries` | Time series by `hour`, `day`, `week`, or `month` with human and AI traffic side by side. |
| `get_breakdown` | Top rows across any of 21 dimensions (sources, channels, UTMs, pages, entry/exit pages, geo, devices/browsers/OS versions, AI agents, events, custom properties) plus last-30-minute realtime. |
| `get_ai_readers` | AI crawlers (`ai_crawler`), live fetchers (`ai_fetch`), browser agents (`ai_agent`), and other bots with distinct pages and last seen. |
| `get_realtime` | Active humans and AI clients in the last 5 minutes plus minute-by-minute counts over the last 30 minutes. |
| `get_revenue` | Verified net revenue, orders, renewals, and refunds attributed by first-touch source, channel, landing page, or country. |

### Google Search Console & SEO radars

| Tool | What it answers |
| --- | --- |
| `get_search_console_summary` | Organic clicks, impressions, CTR, average position, anonymized query share, and period-over-period comparison. |
| `get_search_queries` | Top Google search queries filterable by landing page or substring, sortable by clicks, impressions, CTR, or position. |
| `get_search_pages` | Organic landing pages joined directly with A7s visitors, pageviews, AI crawler reads, and attributed revenue. |
| `get_seo_opportunities` | All 4 automated SEO radars: **Striking Distance** (pos 4–20 upside), **AI Overview Risk** (CTR drop at steady impressions), **Content Decay**, and **Keyword Cannibalization**. |

### Cloudflare edge & AI crawl control

| Tool | What it answers |
| --- | --- |
| `get_cloudflare_summary` | Permanently archived edge requests, cache hit ratio, bandwidth, threats, 2xx/3xx/4xx/5xx status split, and total AI crawler requests. |
| `get_cloudflare_ai_crawlers` | Non-JS edge AI crawlers & bots (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider, etc.) with 2xx/3xx vs 4xx/5xx counts and bandwidth. |
| `get_cloudflare_edge_paths` | Top AI-crawled paths and `4xx`/`5xx` error paths cross-checked against Google Search Console organic clicks so broken SEO pages jump out immediately. |

### Annotations

| Tool | What it answers |
| --- | --- |
| `list_annotations` | List timeline annotations (launches, migrations, incidents) for a site and date range. |
| `create_annotation` | Record a release, campaign, or incident marker on the site's analytics timeline. |

### Growth Intelligence (SEO & AI — 20 tools)

Read-only tools cost `0` credits; paid research, SERP, AI Visibility, and audit actions deduct A7s Credits only when explicitly invoked (and respect your workspace's MCP credit guardrails).

| Tool | What it answers |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | Check remaining workspace SEO & AI credits and estimate credit cost before running a paid check. |
| `get_site_context` / `update_site_context` | Read or update Site Context Memory (business overview, target audience, goals, brand voice). |
| `get_aeo_audit` / `run_aeo_audit` | Read cached or run a fresh AEO / GEO readiness audit (robots.txt, llms.txt, structured data, crawlability). |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | Measure and explore brand share-of-voice across ChatGPT, Perplexity, Gemini, and Google AI Overviews. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | Manage tracked keywords and check live Google SERP ranks plus AI Overview citations. |
| `research_keywords` / `enrich_keywords_metrics` | Discover keyword ideas and fetch search volume, CPC, and keyword difficulty metrics. |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | Inspect competitor domains, backlink profiles, and live Lighthouse Core Web Vitals scores. |
| `submit_indexnow_urls` | Ping IndexNow-enabled search engines (Bing, Yandex, etc.) with updated URLs. |
| `list_reports` / `save_report` | List or publish sandboxed HTML Growth Intelligence reports with shareable links. |

Dates are local days in the site's time zone. Untrusted visitor-controlled strings (paths, sources, queries, bot names) are quoted, length-capped, and framed as untrusted data to protect your assistant against prompt injection.

## Example prompts

- *"Compare this week's traffic and revenue against the same days last week (`dow`), and tell me whether ChatGPT or Google converted better."*
- *"Run `get_seo_opportunities` and `get_cloudflare_edge_paths` (`error_4xx`) on my site — list any broken URLs losing Google clicks or high-impression pages hit by AI Overview CTR drops, then propose code fixes."*
- *"Which high-revenue landing pages are GPTBot and ClaudeBot barely reading?"*

## Limits

- **Burst / hourly safety limit**: 60 requests per 10 seconds and 600 per hour per API key or OAuth grant (15-second query timeout).
- **Monthly workspace allowance**: shared between MCP tool calls (except `list_sites`) and HTTP Stats API queries — 100/mo on Free, 1,000/mo on Indie, and 10,000–250,000+/mo on Pro (see [Plans and limits](/docs/plans-and-limits)).
