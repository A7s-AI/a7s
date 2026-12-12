---
title: Getting started
description: Add A7s to a website in a few minutes and see people and AI counted apart.
---

A7s counts the visitors of your website in two groups: people in a browser, and AI systems that read your pages. It shows which AI assistants send people to you and, if you report payments, what each source earns.

[See which visits had trusted input →](/docs/traffic-quality)

## 1. Create an account

[Sign up](/auth/register) with Google or with a code sent to your email address. The free plan needs no card. Your account comes with a workspace, which holds your sites.

## 2. Add your site

In the dashboard, add a site with its domain, for example `example.com`. Visits to its subdomains count for the same site. Choose the time zone your reports should use: days start at midnight in that zone.

A7s then shows the script tag for the site. Its `data-site` value is the site key. The key is public; it ends up in your pages and only tells A7s which site an event belongs to.

## 3. Add the script tag

Put the tag inside `<head>` on every page of the site:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

[URL privacy](/docs/privacy-options) · Choose a privacy script to filter URLs on the device before collection. One tag replaces your existing tracker. Keep any consent checks and proxy configuration.

Replace `SITE_KEY` with your key. If your code calls `a7s()` while pages are still loading, put the one-line stub from [The script tag](/docs/script) before it. A shared layout or template usually renders one `<head>` for all pages, so the tag goes there once. [The script tag](/docs/script) explains what it does, and [Single-page apps](/docs/single-page-apps) shows where it goes in common frameworks.

You can also hand this step to a coding agent: [Install with an agent](/docs/install-with-an-agent) has a prompt for Claude Code, Codex or Cursor.

## 4. Check that it works

Deploy, open your site in a browser, then open the site's dashboard in A7s. Your visit is there.

![A7s live dashboard showing human visitors, AI crawlers, sources, and revenue on one screen](./media/dashboard-overview-en.png)

The script sends nothing from `localhost` and other local addresses, so pages served by a development server are not counted. To try it locally, add a second site with the domain `localhost` and put `data-debug` on the tag while you develop. It then sends from `localhost` and logs each event in the browser's console:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. See the AI that never runs JavaScript

The script counts people, and AI agents that operate a browser. AI crawlers, and assistants that fetch a page to answer someone's question, usually download the HTML and never run its scripts, so no script can see them. Your server sees every request. [Server-side collection](/docs/server-side) shows how to report those requests with a few lines of code.

## Next

- [Custom events](/docs/custom-events): sign-ups, downloads, anything else you want counted.
- [Revenue](/docs/revenue): connect Stripe, Creem, Waffo, or Dodo Payments with 365-day backfill, or report orders via API.
- [Integrations](/docs/integrations): connect Google Search Console (16-mo + 4 SEO radars), Cloudflare edge/AI crawlers, GA4 history import, and payments — by hand or with an AI agent.
- [MCP & Ask AI](/docs/mcp): query all 46 native MCP tools (23 core traffic, workspace, session, AI crawler, Search Console, Cloudflare, revenue & annotation tools + 23 SEO & AI Growth Intelligence tools) from Claude/Cursor/Codex/OpenClaw or export a 19-section Ask AI packet with a 1-click read-only API key.
- [Migrate from another tool](/docs/migrate): import historical data in one click from GA4 (OAuth or CSV), Plausible (`.zip` / CSV), Umami (raw event or summary CSV), Fathom, Simple Analytics, or Matomo, and run agent-executable dual-tracking.
- [Plans and limits](/docs/plans-and-limits): what counts toward your plan.
- [Feedback and support](/docs/feedback-and-support): report bugs, request features, or edit these docs on GitHub.
