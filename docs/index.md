---
title: Getting started
description: Add A7s to a website in a few minutes and see people and AI counted apart.
---

Start by seeing where visitors come from. Track signups and payments to find a step worth improving. You and your agent can check the same reports again after the change goes live.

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

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

[URL privacy](/docs/privacy-options) · Choose a privacy script to filter URLs on the device before collection. One tag replaces your existing tracker. Keep any consent checks and proxy configuration.

Replace `SITE_KEY` with your key. If your code calls `a7s()` while pages are still loading, put the one-line stub from [The script tag](/docs/script) before it. A shared layout or template usually renders one `<head>` for all pages, so the tag goes there once. [The script tag](/docs/script) explains what it does, and [Single-page apps](/docs/single-page-apps) shows where it goes in common frameworks.

You can also hand this step to a coding agent: [Install with an agent](/docs/install-with-an-agent) has a prompt for Claude Code, Codex or Antigravity.

## 4. Check that it works

Deploy, open your site in a browser, then open the site's dashboard in A7s. Your visit is there.

![A7s live dashboard showing human visitors, AI crawlers, sources, and revenue on one screen](./media/dashboard-overview-en.png)

If data arrived before and has stopped, see [Why did my data suddenly stop?](/docs/script#why-did-my-data-suddenly-stop).

The script sends nothing from `localhost` and other local addresses, so pages served by a development server are not counted. To try it locally, add a second site with the domain `localhost` and put `data-debug` on the tag while you develop. It then sends from `localhost` and logs each event in the browser's console:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. See the AI that never runs JavaScript

The script counts people, and AI agents that operate a browser. AI crawlers, and assistants that fetch a page to answer someone's question, usually download the HTML and never run its scripts, so no script can see them. Your server sees every request. [Server-side collection](/docs/server-side) shows how to report those requests with a few lines of code.

## Next

- [WordPress](/docs/wordpress): copy the tested PHP snippet to exclude logged-in users, previews, and feeds cleanly alongside page caching.
- [Visitor journey](/docs/visitor-journey) and [Comparing with other tools](/docs/comparing-numbers): inspect each anonymous session's entry and exit pages, and reconcile numbers with other tools.
- [SEO & AI Growth Intelligence](/docs/seo-and-ai): run asynchronous Live Lighthouse checks with Core Web Vitals and Copy Fix Prompts, or browse the read-only [SEO & AI demo](/share/demo/seo-ai).
- [Custom events](/docs/custom-events): sign-ups, downloads, anything else you want counted.
- [Revenue](/docs/revenue): connect Stripe, Creem, Waffo, or Dodo Payments with 365-day backfill, or report orders via API.
- [Integrations](/docs/integrations): connect Google Search Console (16-mo + 4 SEO radars), Cloudflare edge/AI crawlers, GA4 history import, and payments — by hand or with an AI agent.
- [MCP and Ask AI](/docs/mcp) let you query a report from your agent or copy a brief for the current dates and filters.
- [Migrate from another tool](/docs/migrate): import historical data in one click from GA4 (OAuth or CSV), Plausible (`.zip` / CSV), Umami (raw event or summary CSV), Fathom, Simple Analytics, or Matomo, and run agent-executable dual-tracking.
- [Plans and limits](/docs/plans-and-limits): what counts toward your plan.
- [Feedback and support](/docs/feedback-and-support): report bugs, request features, or edit these docs on GitHub.
