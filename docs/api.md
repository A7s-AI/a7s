---
title: API
description: Read your statistics as JSON, with an API key or from a public dashboard.
---

The A7s API returns the numbers of your dashboard as JSON: the headline numbers, time series, top pages and sources, the AI systems that read your site, what is happening right now, and revenue. Every endpoint is read-only. To ask an AI assistant instead of writing requests, connect it to the [MCP server](/docs/mcp), which answers with the same numbers.

[Traffic quality](/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## Get a key

Under **Settings → API Keys**, choose **Create API Key**, give it a name and copy the key. It is shown once: only a hash of it is stored, so a lost key cannot be shown again; revoke it and create another. The owner, admins and members of a workspace can create and revoke keys; viewers can see which keys exist.

A key belongs to the workspace, not to the person who created it. It reads every site of the workspace and nothing else, cannot change anything, shows when it was last used, and stops working the moment it is revoked.

## Authentication

Send the key as a bearer token:

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

The `id` of a site is what every statistics endpoint takes. There are two more ways in, described [below](#public-dashboards-and-share-links): a site whose dashboard is public is read without any credentials, and a share link opens the sites it covers.

## Statistics

Every statistics endpoint has the form

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

and answers `{ "data": …, "meta": … }`. `meta` says which dates were read and how (see [Answers](#answers)).

### Headline numbers

`top`: visitors, page views, AI visits, the AI share of traffic, visitors referred by AI assistants and revenue, with the same numbers for the period just before.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Field | Meaning |
| --- | --- |
| `visitors` | Unique people. |
| `pageviews` | Page views by people. |
| `aiVisits` | Requests by AI crawlers, AI assistants reading a page for someone, and AI agents. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, from 0 to 1. |
| `aiReferredVisitors` | Unique people who arrived from an AI assistant. |
| `revenueUsd` | Payments and renewals minus refunds, in US dollars. |

Search engines, SEO tools and other bots never count toward these numbers.

### Time series

`timeseries`: one point per hour, day or month, with people and AI visits side by side.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` is what the people series counts: `visitors` (the default), `pageviews`, `events`, `aiReferredVisitors` or `revenueUsd`. `interval` is `hour` (up to 31 days), `day` (up to 1100 days), `week`, or `month`; by default hours for one or two days, days up to 92 days, months beyond. Each point is `{ "t": …, "human": …, "ai": … }`.

### Top values

`breakdown`: the values of one dimension, largest first: top pages, sources, countries, campaigns, AI agents and so on.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` is one of the [dimensions](#filters). `limit` takes 1 to 1000 rows (100 by default), `offset` skips rows for the next page, `search` keeps values that contain a text, and `orderBy` sorts by `visitors`, `pageviews` or `aiVisits`. Each row has `key`, `visitors`, `pageviews`, `aiVisits` and `revenueUsd`; revenue is credited by the paying visitor's first touch and exists for sources, channels, landing pages and countries only.

### AI readers

`ai-readers`: which automated clients read the site, one row per agent with its vendor, its class (`ai_crawler`, `ai_fetch`, `ai_agent`, or `bot` for the other bots, listed last), its visits, the pages it read and when it last came.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Right now

`realtime`: people and AI clients active in the last five minutes, and the last thirty minutes minute by minute.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

To see where the people of the last thirty minutes came from or what they read, ask `breakdown` or `ai-readers` with `period=realtime`.

### Revenue

`revenue`: revenue by where the paying visitors first came from, with orders and refunds.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` is `source` (the default), `channel`, `page` (the landing page) or `country`. See [Revenue](/docs/revenue) for how payments are reported and credited.

### Sessions

`sessions`: human session quality metrics over the period (visits, views per visit, bounce rate, average visit duration in seconds, plus optional scroll depth and active time on page), with `previous` for the comparison period. Returns `null` for ranges that fall outside raw event retention.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/sessions?period=30d&compare=dow" \
  -H "Authorization: Bearer a7s_…"
```

Passive `engagement` pings emitted by `data-scroll-depth` are excluded from session counts and bounce calculations.

### Google Search Console

`gsc`: organic search metrics, top queries, landing pages joined with A7s visitors/AI reads/revenue, and all 4 automated SEO opportunity radars (requires Google Search Console connected under [Integrations](/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/gsc?period=30d&view=opportunities" \
  -H "Authorization: Bearer a7s_…"
```

`view` is `summary` (default), `timeseries`, `queries`, `pages`, `countries`, `devices`, or `opportunities`. Optional parameters: `limit`, `offset`, `search`, `page` (for `queries`), and `orderBy` (`clicks`, `impressions`, `ctr`, `position`).

### Cloudflare edge & AI crawlers

`cloudflare`: permanently archived Cloudflare edge traffic, cache hit ratio, non-JS AI crawlers, and `4xx`/`5xx` error paths cross-checked with GSC clicks (Pro plan with Cloudflare connected under [Integrations](/docs/integrations)).

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/cloudflare?period=30d&view=crawlers" \
  -H "Authorization: Bearer a7s_…"
```

`view` is `summary` (default), `timeseries`, `crawlers`, or `paths`. When `view=paths`, pass `kind=ai_crawl`, `error_4xx`, or `error_5xx` (plus optional `limit`).

## Periods & comparison

Dates are days in the site's time zone, both ends included. Give a named `period` or `from` and `to`:

| Parameter | Value |
| --- | --- |
| `period` | `today`, `yesterday`, `24h` (from 00:00 yesterday until now), `month` (since the 1st), `year` (since 1 January), or a number of days ending today: `7d`, `30d`, `90d`… The default is `30d`. |
| `from`, `to` | Dates as `YYYY-MM-DD`, at most 3660 days apart. |
| `period=realtime` | The last thirty minutes, for `breakdown` and `ai-readers`. |
| `compare` | For `top` and `sessions`: `previous` (default, equal-length prior period), `dow` (same day of week, shifted back in 7-day multiples), or `yoy` (same calendar dates one year earlier). |

While a period is still going on, the comparison period stops at the same local time of day: at 10:30, `today` with `compare=dow` is compared with last week's same weekday until 10:30. `meta.previousRange.until` says where it stopped.

## Lens

`lens` chooses what is counted, and every number keeps its meaning:

| `lens` | Counts |
| --- | --- |
| `all` (default) | people and AI |
| `human` | people only; `aiVisits` is 0 |
| `ai` | AI only; the numbers about people are 0 |

## Filters & dimensions

`filter` narrows what is counted, as `dimension:operator:value`, and can be repeated:

```
filter=country:is:US&filter=page:contains:/docs&filter=page:is_not:/admin
```

Filters on different dimensions must all hold; several `is` filters on one dimension match any of their values. Operators are `is`, `is_not`, `contains`, and `is_not_contains`. When breaking down `dim=prop_key`, pass optional `propKey=<name>` to list values for that custom property.

| Dimension | Values |
| --- | --- |
| `source` | Where people came from: `Google`, `ChatGPT`, `Direct`, or the referring domain. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign`, `utm_source`, `utm_medium`, `utm_content`, `utm_term` | UTM parameters captured on landing (raw events). |
| `page` | A path, such as `/pricing`. |
| `entry_page`, `exit_page` | First / last page path of each human session (breakdown only, raw events). |
| `country`, `region`, `city` | Two-letter ISO country code (`US`), region/state, and city name. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `browser_version` | Browser name (`Chrome`) and major version. |
| `os`, `os_version` | Operating system name (`iOS`, `macOS`, `Windows`) and version. |
| `agent` | An AI client or bot, such as `GPTBot` or `ClaudeBot`. |
| `event` | `pageview` or the name of a [custom event](/docs/custom-events). |
| `prop_key` | Custom event property keys (or values when `propKey` is set). |

A payment carries its source, channel, landing page and country only: under a filter on anything else, revenue is `null`.

## Answers

Answers are JSON. Responses of 1 KiB or more support `Accept-Encoding: br` (preferred) and `gzip` — send `Accept-Encoding: br, gzip` (or `curl --compressed`) to reduce transfer size on large breakdowns and time series.

Successful answers are cached briefly for fast repeat reads: client `Cache-Control` allows reuse for 30 seconds on authenticated requests (and `no-store` for password-protected share links). On the server, realtime endpoints refresh within 10 seconds, active ranges including today refresh within 15–60 seconds, and closed historical ranges or Search Console / Cloudflare views stay cached longer and invalidate automatically after new imports or syncs. Traffic quality breakdowns always revalidate without serving stale snapshots.

Every answer about a range tells you, in `meta`:

| Field | Meaning |
| --- | --- |
| `source` | `events` when the numbers come from raw events, with exact unique counts; `daily` when they come from daily totals, whose unique counts are estimates within about half a percent. |
| `dailyOnly` | `true` when the range starts before the site's oldest complete raw events (due to retention or earlier imported history). Such a range is read from daily totals only: filters, campaigns and hourly points are refused. |
| `rawFrom` | The first local date (`YYYY-MM-DD`) with complete raw events — due to retention, an earlier shorter retention, or historical daily totals imported before live tracking began — or `null` when raw events cover the full history. |
| `dailyReason` | Optional; present when `source` is `daily`, omitted when `source` is `events`. `retention` (before plan raw-event retention), `pre_live` (before the first complete raw events, e.g. imported history), or `long_range` (unfiltered range over 31 days served from daily totals for speed). |
| `hasRevenue` | `false` for a site that has never reported revenue, so that revenue can be left out rather than shown as $0. |

How long raw events are kept depends on the plan; see [Plans and limits](/docs/plans-and-limits). Daily totals are kept for good on every plan. Unfiltered ranges longer than 31 days are read from daily totals automatically for speed (`dailyReason: "long_range"`); adding any filter switches back to exact raw events. On dates imported from another analytics tool, multi-day visitor totals sum each imported day's estimate while live days are deduplicated across days.

## Public dashboards and share links

When a site's dashboard is public, every statistics endpoint answers for it without credentials, by the site's id:

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Revenue stays out of a public dashboard until its owner chooses to show it too: until then revenue fields are `null`, `meta.hasRevenue` is `false`, and the revenue endpoint answers `revenue_hidden`. Payments are not counted as events either, and a filter on the `revenue` event answers `revenue_hidden`, so the number of orders stays private too. A public dashboard is not listed by `/api/sites`, and making it private again closes it at once.

A share link opens one site, or every site of a workspace, for people without an account, whether or not the dashboard is public. For browser links, A7s passes the token in the URL fragment (`#auth=a7s_share_…`) so it never leaks in referrer headers or server logs. For API calls, pass the token as `?share=a7s_share_…` or as the bearer token. A link may ask for a password, sent as `X-Share-Password`, and may hide revenue, the same way as above. A link stops working when it is revoked.

To embed any public dashboard or share link in an `<iframe>`, append `?embed=true` (optional `&theme=light|dark&background=transparent` or a hex color such as `%23ffffff`). Embed mode removes the navigation bar and footer and allows framing.

### Live SVG visitor badge

Any site with a public dashboard exposes a cacheable live SVG badge you can embed directly in a GitHub README or site footer without credentials:

```markdown
![Live analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Supported query parameters: `theme=dark|light` and `metric=auto|live|30d`.

### Public platform version

Check the active live production release version (CalVer, unauthenticated, CORS-enabled) at:

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```

## Errors

A refusal has one shape:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` is stable, for programs; `message` is for people; `parameter` names the parameter at fault, when there is one.

| Status | Codes | When |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | A parameter is unknown, repeated or not accepted; the message says what is. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | A filter, a campaign breakdown or hourly points on dates that only daily totals cover. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | No credentials for a site that is not public, or credentials that are not valid. |
| 403 | `revenue_hidden` | Revenue is not shown to these credentials. |
| 404 | `site_not_found` | No such site, or one your credentials cannot read. |
| 429 | `rate_limited` | Too many requests; `Retry-After` says when to try again. |
| 503 | `unavailable` | Statistics are briefly unavailable or busy; `Retry-After`, when present, says when to try again. |
| 504 | `query_timeout` | The question took more than 15 seconds; shorten the range or remove filters. |

Unknown parameters are refused rather than ignored, so a mistyped filter cannot quietly return unfiltered numbers.

## Rate limits

| What | Limit |
| --- | --- |
| Requests per API key | 60 in any 10 seconds and 600 an hour, shared with the MCP server |
| Requests per client address | 600 a minute, with or without credentials |
| Breakdowns with `search` per client address | 60 a minute, on top of the above |
| Questions to one public dashboard or its share links | 4 at a time, a few more waiting; beyond that `429` with `Retry-After` |
| Password attempts on a share link | 10 in 10 minutes per address, and 100 an hour per link |
| Rows | Up to 1000 per breakdown or revenue answer, 500 AI readers |
