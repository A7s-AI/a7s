---
title: Sites and workspaces
description: How sites, alias domains, workspaces, member site/revenue scopes, share links, and dashboard tools fit together.
---

## Workspaces

A workspace holds sites and the people who work on them. Your account comes with one Free workspace (each account can own one Free workspace; upgrading lets you create up to ten owned workspaces), and you can be a member of any number of others. The plan, its limits, integrations, API keys, and billing belong to the workspace, not to a person.

Invite people by email from the workspace's member settings. An invitation takes a seat until it is accepted or withdrawn.

| Role | What it can do |
| --- | --- |
| Owner | Everything, including managing owners and deleting the workspace |
| Admin | Full access to all sites, revenue, integrations, API keys, members, invitations, and billing |
| Member | View analytics and edit site settings, funnels, and share links on **assigned sites**; cannot create/delete sites, invite members, manage billing, or change workspace integrations |
| Viewer | Read-only access to analytics on **assigned sites**; cannot change settings or invite members |

An invitation can grant the Admin, Member, or Viewer role. Ownership is handed over, not invited.

### Per-member site scope & revenue visibility

When inviting or editing a **Member** or **Viewer**, owners and admins choose:

- **Site scope:** either **All sites** (including future sites) or an explicit list of assigned sites.
- **Revenue visibility:** off by default for non-admins. When off, revenue KPIs, attribution columns, payment panels, exports, share links created by that member, and MCP revenue responses hide revenue figures automatically.

## Sites

A site represents one primary domain, with these settings:

- **Domain**, for example `example.com`. Visits to subdomains such as `blog.example.com` count for the same site. A leading `www.` is dropped, and each domain can be added once per workspace.
- **Alias domains.** Optional comma-separated extra domains (such as `old.example.com` or a regional domain) whose traffic rolls into this same site and shares the same site key. Google Search Console, Cloudflare, and GA4 matching also recognize configured alias domains.
- **Name**, shown in the dashboard.
- **Time zone.** Days in reports run from midnight to midnight in this zone. A change applies from then on; days already counted keep their dates.
- **Cookieless.** See [Privacy options](/docs/privacy-options).
- **Public dashboard.** When enabled, the site's dashboard can be read without signing in (with independent toggles for Revenue, Search Console, and Cloudflare panels).

**Share links** give stakeholders read-only access to one site's dashboard without an account — **3** on Free, **20** unbranded on Indie, and **100** unbranded on Pro. Links support optional password protection (`#auth=` token fragment so secrets never hit server logs), hiding revenue, and chromeless `?embed=true` iframes.

Each site has two keys:

- The **site key** (`s_…`) goes in the script tag. It is public.
- The **secret key** (`a7s_sk_…`) is for [server-side collection](/docs/server-side). It is shown once. You can rotate it in site settings, and the old one stops working immediately.

To try the script on your own computer, add a site with the domain `localhost` and include `data-debug` on the script tag.

Deleting a site deletes all of its statistics, funnels, and share links. This cannot be undone.

## Dashboard workflow & funnels

Every site dashboard stays on one fast page and includes:

- **Conversion funnels:** define multi-step pageview or custom-event funnels (**1** per site on Free, **unlimited** on Indie and Pro) with drop-off rates between steps.
- **Interactive charts:** click and drag across the main timeseries chart to zoom straight into a custom date span, or compare against the previous period, **same day of week** (`compare=dow`), or year-over-year.
- **Live auto-refresh:** every panel of the dashboard refreshes together in the background: every 30 seconds in real time, every minute for today and the last 24 hours, and every 5 minutes for longer ranges that include today. A range that has ended no longer changes, so it isn't refreshed. Pause it from the toolbar at any time.
- **Shortcuts:** press `⌘K` (or `Ctrl+K`) to jump between sites, date ranges, and actions, or press `?` for all keyboard shortcuts.
- **Ask AI:** click **Ask AI** in the dashboard toolbar to export a 19-section live Markdown diagnostic packet (with an optional read-only API key and `curl` playbook) ready to paste into ChatGPT, Claude, or Cursor. See [MCP server](/docs/mcp).

## Plan limits

The Free plan includes **5 sites**, **100K monthly human pageviews**, and **1 seat**; Indie adds **15 sites** and **2 seats**; Pro starts at **50 sites** and **5 seats** (scaling to unlimited sites and seats at 10M+). See [Plans and limits](/docs/plans-and-limits). Adding a site or inviting someone beyond the limit is refused until the workspace upgrades.
