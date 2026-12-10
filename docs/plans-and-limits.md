---
title: Plans and limits
description: What each plan includes, what counts toward it, and what happens when a workspace goes over.
---

Start free with core web & AI analytics, upgrade to **Indie** for payment revenue attribution, full Search Console, and higher limits, or scale on **Pro** for high-volume traffic, unlimited raw retention, and Cloudflare edge archiving.

| Plan | Per month | Per year | Human page views a month | Sites | Seats | Raw events kept |
| --- | --- | --- | --- | --- | --- | --- |
| Free | $0 | $0 | 100,000 | 5 | 1 | 30 days |
| Indie | $9 | $90 | 500,000 | 15 | 2 | 365 days |
| Pro · 2M | $19 | $190 | 2,000,000 | 50 | 5 | No limit |
| Pro · 5M | $29 | $290 | 5,000,000 | 100 | 10 | No limit |
| Pro · 10M | $49 | $490 | 10,000,000 | No limit | No limit | No limit |
| Pro · 20M | $79 | $790 | 20,000,000 | No limit | No limit | No limit |
| Pro · 50M | $129 | $1,290 | 50,000,000 | No limit | No limit | No limit |
| Pro · 100M | $199 | $1,990 | 100,000,000 | No limit | No limit | No limit |

A year costs ten months. Prices are in US dollars. Paid plans are subscriptions, billed in advance; they renew until you cancel, which you can do at any time in the workspace's billing settings.

## Features and API limits by tier

| Capability | Free | Indie | Pro |
| --- | --- | --- | --- |
| MCP & HTTP API queries / month | 100 | 1,000 | 10,000 – 500,000 (scales with tier) |
| Active API keys | 1 | 5 | No limit |
| Read-only share links | 3 (with subtle badge) | 20 (badge removed) | 100 (badge removed) |
| Conversion funnels per site | 1 | No limit | No limit |
| Google Search Console | 30 days, 5,000 rows/day, top 5 radar items | Full 16-month backfill, 25,000 rows/day, all 4 radars uncapped | Full 16-month backfill, 25,000 rows/day, all 4 radars uncapped |
| Payment revenue connectors (Stripe, Creem, Waffo, Dodo Payments) | — | Included | Included |
| Cloudflare 6-hourly permanent archive & 4xx/5xx SEO checks | — | — | Included |
| Monthly SEO & AI Growth Intelligence credits | 100 trial credits (upon GSC connect) | 1,800 / mo | 4,000 – 40,000 / mo (scales with tier) |

## What counts

Only page views by people count toward a plan's traffic quota: the page views that A7s classes as human, added up over a calendar month in UTC across all sites of the workspace.

Visits by AI crawlers, assistants, agents and other bots appear in your reports and are never billed. Neither are custom events. To keep the service fair, each has a monthly limit of ten times the plan's page views: a workspace on the free plan can record up to 1,000,000 AI and bot visits in a calendar month (UTC), and separately up to 1,000,000 custom events. When a workspace reaches one of these limits, A7s stops storing that kind of event until the next month begins or a larger plan raises the limit. Page views by people and payments are still recorded, and the workspace's owners and admins get one email.

MCP tool calls (other than `list_sites`) and HTTP Stats API queries share the workspace's monthly API query allowance (UTC calendar month). Reading the web dashboard, public dashboards, share links, and Ask AI Markdown summaries do not count.

## Going over

When a workspace has used 80% of its page views for the month, its owners and admins get an email. Passing them stops nothing and costs nothing extra; they get another email. If the workspace has not upgraded within seven days, A7s stops collecting new events for its sites until it upgrades or the next month begins, and they are told. A larger plan that the month's page views already exceed gets seven days of its own. Statistics already collected stay readable.

Sites, seats, share links, API keys, and funnels are firm limits: creating another beyond the plan's limit is refused until you free one or upgrade. Each user account can own one Free workspace; upgrading unlocks additional workspaces (up to ten owned workspaces in total).

## Data kept

Raw events let you filter and combine reports any way you like. On the free plan they are kept for 30 days, on Indie for 365 days (1 year), and on Pro without limit. Daily totals are kept forever on every plan, so older periods still show visitors, page views, sources and pages per day. If a workspace moves to a lower plan, raw events older than the new plan's retention are deleted.

## Trial and refunds

There is no separate trial: the free plan has no time limit and requires no card. The first payment for a workspace is refunded in full if you ask within 14 days; write to [support@a7s.ai](mailto:support@a7s.ai).
