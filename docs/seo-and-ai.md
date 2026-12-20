---
title: SEO & AI Growth Intelligence
description: Audit AI crawler readiness, run asynchronous Live Lighthouse checks with Core Web Vitals and Copy Fix Prompts, and explore the read-only demo.
---

Every site in **A7s Analytics** has two workspace modes in its top bar: **Analytics** for live traffic, journeys, funnels, and revenue, and **SEO & AI** for technical crawlability, search rankings, AI visibility, and page speed.

Want to inspect the full workflow before signing in? Open the read-only [SEO & AI demo](/share/demo/seo-ai) for `demo.a7s.ai`.

## Six modules in SEO & AI

Switch to **SEO & AI** from any site's top bar, or open the dropdown beside it to jump directly to a module. A7s remembers the last SEO & AI sub-page you opened for each site.

| Module | Path | What it covers |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | Brand mentions, citation share, and AI engine tracking across buyer prompts. |
| **Keywords & SEO** | `.../seo` | Keyword research, live SERP checks, competitor snapshots, and backlink profiles. |
| **Rank Tracking** | `.../rank-tracking` | Daily and on-demand Google positions plus AI Overview monitoring. |
| **AEO & Speed** | `.../audit` | AI crawler permissions (`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** & Core Web Vitals, and IndexNow. |
| **Reports & Memory** | `.../reports` | Persistent Site Context Memory and shareable HTML growth reports. |
| **Copilot** | `.../chat` | Full-screen AI growth assistant that combines analytics, Search Console, Cloudflare, and SEO tools. |

## Fast navigation and shortcuts

You can reach **AEO & Speed** and **Live Lighthouse** from several places in the dashboard:

- **Top mode switcher & dropdown**: Click **SEO & AI** to reopen your last sub-page, or open the menu to pick any of the six modules or the pinned **Live Lighthouse Audit** shortcut (`.../audit#lighthouse`).
- **Command palette (`⌘K`)**: Search for `lighthouse`, `speed`, `aeo`, `cwv`, `ai visibility`, or `rank tracking` to jump straight to the right page or section.
- **Section anchors on AEO & Speed**: Jump directly to `#ai-bots` (**AI Crawlers**), `#lighthouse` (**Live Lighthouse**), `#findings` (**Findings**), or `#indexnow` (**IndexNow & GSC**).
- **In-context links**: Direct links appear on the **Sites** list, on the waiting-for-first-event screen (**Run AEO & Lighthouse audit meanwhile**), inside the **AI Traffic** and **Cloudflare** dashboard panels, and on **Copilot** Lighthouse artifact cards.

## Live Lighthouse audits

Open **AEO & Speed → Live Lighthouse** (`#lighthouse`) to audit any public page of your site in **Mobile** or **Desktop** mode.

### Asynchronous execution and persistence

- **Background polling**: Starting an audit launches an asynchronous background job and polls every 2.5 seconds (up to ~2.5 minutes on the client, with a 130-second upstream allowance for slower pages). Leaving the tab or navigating elsewhere does not cancel an in-flight audit.
- **Saved per site**: Completed results are saved to your site so refreshing the page or returning later shows the latest Mobile and Desktop scores, Core Web Vitals, issues, and timestamp without re-running.

### Credits, 24-hour cache, and permissions

- **Free technical checks**: Standard AEO crawls (`robots.txt`, `/llms.txt`, structured data, technical hygiene) and IndexNow submissions cost **0 credits**.
- **Live Lighthouse cost**: A fresh Live Lighthouse check costs **4 credits**.
- **24-hour warm cache**: Re-running the same URL and strategy within **24 hours** in the same workspace hits the warm cache at **0 credits**.
- **No charge on failure**: If the target page times out, blocks automated checks, or the upstream audit service is temporarily busy or unavailable, **no credits are deducted**.
- **Read-only members**: Workspace viewers can read saved audit results, inspect issues, and copy fix prompts, but cannot trigger credit-consuming checks or change tracking settings. See [Plans and limits](/docs/plans-and-limits) for monthly Growth Intelligence credit allowances.

## Core Web Vitals and actionable issues

Each enriched Live Lighthouse result displays:

- **Category scores**: Performance, Accessibility, Best Practices, and SEO (0–100).
- **Core Web Vitals strip**: Color-coded health ratings (**Good**, **Needs improvement**, **Poor**) for five metrics:
  - **LCP** (Largest Contentful Paint): Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP** (First Contentful Paint): Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS** (Cumulative Layout Shift): Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT** (Total Blocking Time): Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index**: Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **Prioritized issues list**: Failed audits grouped by severity (**Critical** and **Warning**) with estimated time savings (ms/s), byte savings (KB/MB), and affected resource evidence items.

## Copy Fix Prompt workflow

Turn Lighthouse findings straight into code changes with your coding agent:

1. Run or open a saved **Live Lighthouse** audit on **AEO & Speed**.
2. Click **Copy Fix Prompt** to copy a structured prompt covering all prioritized issues, click **Preview** to inspect the prompt before copying, or copy a **single-issue fix prompt** directly from any row.
3. Paste the prompt into **Claude Code**, **Codex**, or **Cursor** so the agent can locate the root cause in your repository and apply minimal fixes.
4. Deploy the fix and re-run the check after the cache expires (or test another route) to verify the score and Core Web Vitals improvement.

You can also trigger Lighthouse audits from your coding agent via the `run_page_lighthouse` tool on the [MCP server](/docs/mcp) (requires `intelligence:spend`, 4 credits, 0 credits on a 24-hour workspace cache hit).

## Read-only official demo

The official public demo (`/share/demo`) includes a read-only **SEO & AI** showcase at [/share/demo/seo-ai](/share/demo/seo-ai):

- Switch between all six modules with `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports`, or `?tab=chat` (and `#lighthouse` on the `audit` tab).
- Browsing simulated `demo.a7s.ai` data, switching tabs, and copying Lighthouse Fix Prompts work freely without signing in; live actions (running checks, tracking keywords, saving memory, or chatting with Copilot) prompt you to sign in on your own site.
- This showcase is available only on the official `/share/demo` site — customer public dashboards and share links never expose SEO & AI views, and `?embed=true` framing is disabled on `/share/demo/seo-ai`.

## Related docs

- [Integrations](/docs/integrations): Connect Google Search Console and Cloudflare to feed organic click and edge crawler data into SEO & AI.
- [MCP server & Ask AI](/docs/mcp): Run `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse`, and 43 more native tools from your AI agent.
- [Plans and limits](/docs/plans-and-limits): Monthly SEO & AI credit allowances by plan.
