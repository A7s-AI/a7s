# Changelog

Public release notes for **[A7s](https://a7s.ai)** · Live version API: [`GET https://a7s.ai/api/version`](https://a7s.ai/api/version).

## v2027.01.02.2 (2027-01-02)

### Fixes
- Site audits, filling in site details from your website, and Ask AI now read very large or broken pages faster.
- Text that Ask AI reads from a web page now shows special characters such as © correctly.

## v2027.01.02.1 (2027-01-02)

### Highlights & Improvements
- **Add sites on more hosting platforms.** You can now add your own site when it lives on a subdomain of platforms such as `run.app`, `it.com` or `elasticbeanstalk.com`.
- Email sign-in codes now allow two more wrong tries before you need a new code.

### Fixes
- When you are over your plan late in the month and collection will not pause before the monthly count starts again, the dashboard, the billing page and the email now say so and name the day the count starts again. Before this, they could show a pause date that did not apply.
- If an AI tool sends A7s a connection request that is not valid, you now see what went wrong on an A7s page.

### Documentation
- The [MCP guide](https://a7s.ai/docs/mcp) now links to the optional A7s Growth Assistant for Orca (in Chinese), in all 8 languages.

## v2026.12.30.4 (2026-12-30)

### Fixes
- **A hint for mistyped email domains at sign-in.** If the security check cannot load and you sign in with an email code instead, A7s now tells you when the email domain cannot receive mail, so you can check the spelling.
- Error messages are now more consistent when something goes wrong on our side.

## v2026.12.30.3 (2026-12-30)

### Fixes
- Bold and italic text now shows correctly on Chinese, Japanese and Korean pages. In some places the raw asterisks were visible.
- Docs pages no longer scroll sideways on phones when a line contains one very long word.
- The Connected apps page and Ask AI now describe access and pasted keys more exactly.

## v2026.12.30.2 (2026-12-30)

### Highlights & Improvements
- **Connecting Google Search Console now takes two steps in a row.** First you confirm your Google account, then you allow A7s to read your search data. There is no longer a box to tick by hand on Google's page. If it does not connect, you can usually try again with **Reconnect** in the message.

## v2026.12.29.4 (2026-12-29)

### Fixes
- **Search Console query impressions and CTR now match Google Search Console.** Previously, when a search showed several links from your site (such as sitelinks for your brand name), A7s added up each link's impressions for that query. That made query impressions several times too high, pushed CTR down, and sometimes put top-ranking brand queries into Striking Distance opportunities. A7s now uses Google's site-level query totals instead, while keeping each query's top landing page.
- After this update, query impressions may drop and CTR may rise — that is the corrected number, not missing data. Historical dates are being backfilled automatically in the background and will finish within a day (you can also click **Sync now** in your Search Console settings to refresh the last 30 days right away); until backfill finishes, older and newer dates in a range may briefly mix both counts.

## v2026.12.29.3 (2026-12-29)

### Highlights & Improvements
- **Ask your AI tool to compare with the same weekdays or with last year.** Over MCP, `get_top_stats` now accepts `compare`: `dow` (the same weekdays, shifted back by whole weeks), `yoy` or `yoy_dow`. The summary names the dates it compared with.
- MCP tool descriptions now say when to use a tool and when another one fits better. If a workspace has no site yet, your AI tool can offer to add one.

### Fixes
- Two texts about what connected apps may do were wrong and are corrected. The consent page now says that write access is preselected when an app asks for it, and that you can clear it. The Connected apps page used to say that apps cannot change anything. It now says that each app can do only what you allowed when you connected it.

### Documentation
- The [MCP guide](https://a7s.ai/docs/mcp) is rewritten in all 8 languages. It starts with the address and the steps for each tool, adds Orca and Grok Build (formerly Cursor), and covers connecting before you have an account or a site. It also explains that, for members who can create API keys, an Ask AI packet includes a read-only key in plain text by default, and how to leave it out.

## v2026.12.29.2 (2026-12-29)

### Fixes
- Crawler visits that reach A7s only on the second attempt are now counted. Before this, some visits by Google's crawler were missing from your crawler numbers. Visitor numbers were not affected.

## v2026.12.29.1 (2026-12-29)

### Highlights & Improvements
- **Keep `integrity` off the A7s script tag.** The install guides now say so. The script gets updates, and a fixed hash makes browsers refuse it after the next one. If your site's tag has such a hash, the dashboard tells you and shows how to fix it.

## v2026.12.28.1 (2026-12-28)

### Highlights & Improvements
- **More automated visits recognized.** "Possibly automated visits" under Traffic quality now also covers crowds of visitors who open the same few pages over and over at the same time. Like the visits marked before, they stay in your visitor count, are not billed and do not count toward visitor milestones, and you can hide them with one click. If a visitor milestone was reached only because of such visits, it is withdrawn or moved to the right day.

## v2026.12.27.2 (2026-12-27)

### Highlights & Improvements
- You can now load A7s from your own domain, such as `s.example.com`, so visitors whose network cannot reach `a7s.ai` are counted too. Add one DNS record under **Settings → Load A7s from your own domain**. A7s gets the certificate, keeps the address running and tells you when it is ready. The new installation code falls back to `a7s.ai` if your address does not answer, and a visit is still counted once.

### Documentation
- New guide: [Load A7s from your own domain](https://a7s.ai/docs/own-domain), with the DNS steps for Cloudflare, GoDaddy, Namecheap, Amazon Route 53, Alibaba Cloud DNS and DNSPod.

## v2026.12.26.1 (2026-12-26)

### Highlights & Improvements
- Server-side reports from sites you host yourself are now counted when they carry `localhost`, a private address or a container name instead of your domain. They count for the site whose secret key sent them.
- When A7s leaves out something your server reported, the answer now says why, with a count for each reason. A wrong secret key gets a message that says what was sent instead, such as a public site key or a key that is cut off. Quotes around the key no longer matter.

### Fixes
- Visitors who come back from more payment and sign-in pages, including Google's country sign-in pages, YooMoney and Alipay checkout, no longer show those pages as their traffic source. Visits that pass through WeChat's link confirmation page are shown as WeChat.

### Documentation
- The server-side Next.js example now reports the address your visitors use, also when you host Next.js yourself. The Next.js, Express, Hono and Cloudflare Worker examples write a line to your log when A7s refuses a report, and "Check it" explains every reason. If you copied an earlier example for a self-hosted site, we suggest updating it.

## v2026.12.25.5 (2026-12-25)

### Fixes
- When the site check cannot reach a homepage, it now finishes and tells you so.

## v2026.12.25.4 (2026-12-25)

### Fixes
- Every page that Google's crawlers open is counted again. With recent versions of the script, only the first of them was.
- Moving quickly from page to page no longer makes the script resend events too early, which could show an error in the browser console.

## v2026.12.25.3 (2026-12-25)

### Highlights & Improvements
- SEO & AI now opens on the free site check, and a site that was never checked gets its first check automatically. Findings are written in your language.
- The site check is more accurate, so scores can differ from earlier ones: it follows a homepage that moves between the bare domain and `www`, asks nothing of pages you keep out of search (but warns if that is your homepage), and leaves out addresses that only scanners try.
- Rankings show Google's 30-day average position next to the live position. Keywords that fail are tried once more, and each result is charged once.
- The website offers your browser's language, and the home page remembers the one you choose. Common short addresses such as `/login` and `/demo` lead to the right page.

### Fixes
- A dashboard that Chrome loads in the background before you open it no longer stops at "We couldn't check your sign-in".

### Documentation
- The MCP docs add the Codex command and explain that Antigravity still has to sign in after you save its configuration.

## v2026.12.25.2 (2026-12-25)

### Highlights & Improvements
- Payment pages open in the language of the page you came from. At the site limit, the page names the next plan, its price and how many sites it holds.
- The AI assistant and the MCP summaries say when something is not known (for example, no payment provider is connected) instead of reporting 0. Before asking for credits, the assistant gives a first conclusion from the free data it has already read.
- Search Console tables can show up to 500 rows.

### Fixes
- Rank checks, SERP lookups and keyword gaps now work for Hong Kong, Taiwan and Chinese in Singapore. They were refused before but still charged; those credits have been returned. Queries the data provider refuses are no longer charged.
- Connecting Search Console without ticking its permission is now reported right away instead of looking connected, and so is an account that does not have the site.
- Sites imported from Search Console or Cloudflare use your time zone instead of UTC.
- The period called "24h" is now named for what it covers: yesterday and today. The value in links, the API and MCP stays `24h`.
- Clearing filters brings each panel back to its first view.

### Documentation
- The API, MCP and "Sites and workspaces" docs say what the 24h period covers.

## v2026.12.25.1 (2026-12-25)

### Highlights & Improvements
- Traffic quality now has a **Possibly automated visits** row. It counts programs that open a site's pages one after another, each time as a new visitor and often with Google as the source. These visits stay in your visitor totals, and one click shows your numbers without them. They no longer count toward your monthly pageview quota or your visitor milestones. It works with every version of the tracking script, and visits since December 8 have been checked too.

### Documentation
- The traffic quality docs explain how these visits are recognized, when a mark is removed, and how they differ from the older "suspected automation" group.

## v2026.12.24.2 (2026-12-24)

### Highlights & Improvements
- Milestone cards: when a site gets its first order, its first visitor, sign-up or order from an AI assistant, or reaches 100, 1,000, 10,000 or 100,000 visitors, its dashboard shows one quiet line. Open it for a picture you can download, copy or post on X. Amounts are hidden by default, and nothing is shared unless you share it.
- AI Crawler Checker now explains `User-agent: __usage_ai-training` and how Google, Microsoft, OpenAI and Anthropic each treat it.

### Fixes
- The checker no longer applies the rules of a crawler name it does not know to the group before it.

## v2026.12.23.3 (2026-12-23)

### Highlights & Improvements
- The tracking script can now resend events that fail to arrive and counts each one only once; we are turning this on gradually. The script grew by about half a kilobyte (`a7s.js` is now about 2.5 KB gzipped), and Privacy options explains what it keeps in the browser while an event is waiting.

## v2026.12.23.2 (2026-12-23)

### Documentation
- The Plausible migration guide now checks your setup by comparing pageviews and custom events, and a new Plausible section in the docs explains why visitor counts differ between the two tools.

## v2026.12.23.1 (2026-12-23)

### Fixes
- Stopped the dashboard and login page from bouncing signed-in users back and forth when a session check fails. A failed check is retried once automatically; if it still fails, you stay on the page with options to retry or sign in again.
- Kept open dashboard pages and unsaved inputs intact instead of clearing to a blank screen when a session check fails after returning to the tab.
- Stopped unsaved name edits in profile settings from reverting to the previous name.

## v2026.12.22.10 (2026-12-22)

### Fixes
- Aligned the sites list comparison with the single-site dashboard so an in-progress period compares up to the same local time of day instead of comparing a partial today against a full yesterday. MCP workspace overview exposes the cutoff timestamp in `previousUntil`.
- Restricted chart anomaly markers to complete days after a site has data, preventing false spikes on newly connected sites and false dips on an unfinished today.
- Extended the Google and GitHub sign-in return window from 5 minutes to 1 hour so taking longer on the provider page no longer fails sign-in.

## v2026.12.22.9 (2026-12-22)

### Fixes
- Stopped showing inflated growth or decline percentages on the sites list and single-site dashboard when the previous period is incomplete (for example, on newly connected sites), and noted the date a site began sending data on the single-site page.
- Computed workspace total comparisons using only sites with complete data across both periods, showing the change only when those sites account for the majority of current visitors.
- Updated MCP workspace overview outputs to include `previousComplete` (per-site completeness) and `totals.comparable` (the comparable visitor pair to use for workspace-level change).

## v2026.12.22.7 (2026-12-22)

### Highlights & Improvements
- Faster first open from the sites list: reports for sites with existing data start loading immediately without waiting for the site summary, and hovering or focusing a site row prefetches its summary, headline metrics, and main chart (skipped when data saver is enabled or while switching workspaces).

## v2026.12.22.5 (2026-12-22)

### Highlights & Improvements
- Added **Data stopped** detection for sites that previously received visitor data: the sites list marks interrupted sites with the last date data arrived, and workspace members see an installation-check prompt when opening the site dashboard. Detection adapts to each site's recent traffic pace to avoid flagging quiet weekends or low-traffic sites.

## v2026.12.22.4 (2026-12-22)

### Highlights & Improvements
- Added up to two setup reminder emails for workspaces that added a site without receiving data yet, including a copy-ready prompt for coding agents. All reminder emails now support one-click unsubscribe with an undo option; sign-in codes, invitations, billing, and usage notifications are unaffected.

## v2026.12.22.3 (2026-12-22)

### Fixes
- Fixed an issue where the email sign-in button stayed unavailable on login and sign-up pages when the security check failed to load.

## v2026.12.22.2 (2026-12-22)

### Fixes
- Made the selected installation method clearly visible on the install page.
- Stopped labeling new or quiet sites without comparable prior history as **Surge**.
- Gave the sites list, add-site page, and install page their own browser tab titles.

## v2026.12.21.9 (2026-12-21)

### Highlights & Improvements
- Increased the default **Visitor journey** lookback window on **Pro** from 90 days to **365 days**, matching Indie (see [Visitor journey](https://a7s.ai/docs/visitor-journey)).

### Documentation
- Updated the [Privacy Policy](https://a7s.ai/privacy) (dated 2026-12-21) to explicitly list **session summary retention** alongside raw events (30 days on Free, 365 days on Indie, and until deleted on Pro) and clarify the retention window for first-touch revenue attribution caching (90 days, or 400 days after the visitor's last recorded or synchronized payment).

## v2026.12.21.8 (2026-12-21)

### Highlights & Improvements
- Aligned **session summary retention** with each workspace's plan retention schedule (30 days on Free, 365 days on Indie, and until deleted on Pro), automatically updating historical summaries on plan changes to match the [Privacy Policy](https://a7s.ai/privacy).

### Documentation
- Applied five 8-language documentation updates across [WordPress](https://a7s.ai/docs/wordpress), [Visitor journey](https://a7s.ai/docs/visitor-journey), [Tracking script](https://a7s.ai/docs/script), [Privacy options](https://a7s.ai/docs/privacy-options), [Comparing with other tools](https://a7s.ai/docs/comparing-numbers), [Feedback & support](https://a7s.ai/docs/feedback-and-support), and the [Stats API](https://a7s.ai/docs/api): fixed the `a7s_skip_logged_in_user` role-filter example, clarified first-source display when journeys exceed the 250-event truncation limit, documented exclusion options and warned against defining `data-before-send` only for logged-in users, distinguished server secret keys (`a7s_sk_...`) from workspace API keys (`a7s_...`), and detailed API Brotli/gzip compression and cache refresh behavior.
- Published the 8-language illustrated engineering tutorial on [auditing static analytics tags and 5-second delay blind spots before migrating](https://a7s.ai/blog/analytics-migration-duplicate-tags-delay-audit).

## v2026.12.21.5 (2026-12-21)

### Highlights & Improvements
- Faster dashboard, workspace overview, and MCP query performance by combining filtered deep-link initial loads and secondary panel fetches (Search Console, Cloudflare, and Funnels) into fewer round trips, streamlining authenticated site access checks, and reusing short-lived cached stats responses on authorized MCP reads.

### Fixes
- Fixed a dashboard loading stall that could occur when combining the **Revenue** metric with an unsupported filter dimension or when an initial prefetch encountered an error; the view now falls back cleanly instead of stalling.

## v2026.12.21.4 (2026-12-21)

### Highlights & Improvements
- Faster mobile homepage loading by rendering a lightweight snapshot of the hero dashboard preview first and loading the live interactive demo on demand (when tapped, scrolled into view, or opened via `#preview`).
- Added a one-click **Copy view link** action in the dashboard menu and shared filter bar to copy the current filtered view URL directly.
- Reduced overhead for the dashboard live-visitor indicator and live SVG badges by introducing a lightweight count-only realtime view (`?view=count` on the Stats API `realtime` endpoint).

## v2026.12.21.1 (2026-12-21)

### Documentation
- Published the 8-language [SEO & AI Growth Intelligence guide](https://a7s.ai/docs/seo-and-ai) and updated navigation, [MCP documentation](https://a7s.ai/docs/mcp), `/agent.md`, and `/llms.txt` to surface the new guides and read-only [`/share/demo/seo-ai`](https://a7s.ai/share/demo/seo-ai) showcase.

## v2026.12.20.8 (2026-12-20)

### Highlights & Improvements
- Faster dashboard and Stats API responses through optimized daily rollup, traffic quality, and Google Search Console queries, extended stats answer caching (preserving query parameter order), and Brotli/gzip JSON compression.

### Fixes
- Refresh cached Cloudflare and Search Console dashboard views accurately after manual or scheduled syncs.

## v2026.12.20.5 (2026-12-20)

### Highlights & Improvements
- Added a read-only **SEO & AI showcase** for the official public demo at [`/share/demo/seo-ai`](https://a7s.ai/share/demo/seo-ai): explore all six Growth Intelligence modules (AI Visibility, Keywords & SEO, Rank Tracking, AEO & Speed, Reports & Memory, Copilot) and copy Lighthouse Fix Prompts on simulated `demo.a7s.ai` data without signing in.

## v2026.12.20.4 (2026-12-20)

### Highlights & Improvements
- Improved **SEO & AI discoverability and Lighthouse shortcuts** across the workspace: renamed the audit tab to **AEO & Speed**, added a site header **Analytics / SEO & AI** mode switcher with a pinned **Live Lighthouse Audit** shortcut, and added section anchors (`#ai-bots`, `#lighthouse`, `#findings`, `#indexnow`).
- Added direct SEO & AI and Lighthouse entry points in the Sites list, waiting-for-first-event screen, AI Traffic panel, Cloudflare panel, Copilot Lighthouse artifact cards, and the `⌘K` command palette.

## v2026.12.20.3 (2026-12-20)

### Highlights & Improvements
- Published the tested 8-language [WordPress integration guide](https://a7s.ai/docs/wordpress) featuring a drop-in PHP snippet that excludes logged-in users (with optional role filtering), post previews, Customizer previews, feeds, and embeds, along with page-caching guidance and self-check steps.

## v2026.12.20.1 (2026-12-20)

### Highlights & Improvements
- Upgraded **Visitor Journey** so every session displays its **Entry → exit** pages and referrer computed across the full session lookback (even when older events exceed the 250-event display limit), shows all timestamps in the site's timezone, and replaces `0s` with `—` on unmeasured single-page sessions.
- Published 8-language [Visitor journey](https://a7s.ai/docs/visitor-journey) and [Comparing with other tools](https://a7s.ai/docs/comparing-numbers) documentation.

## v2026.12.19.4 (2026-12-19)

### Highlights & Improvements
- Added a **Core Web Vitals strip** (LCP, FCP, CLS, TBT, and Speed Index with health ratings), prioritized **actionable issues list** (Critical/Warning severity, estimated time and byte savings, and resource evidence), and one-click **Copy Fix Prompt** (full page, single issue, and preview dialog) to Live Lighthouse audits.

## v2026.12.19.3 (2026-12-19)

### Highlights & Improvements
- Upgraded **Live Lighthouse audits** to asynchronous background execution and polling so slower pages finish reliably without losing progress when switching tabs, persisted the latest Mobile and Desktop results per site, highlighted 24-hour warm-cache hits (`0 credits` vs. `4 credits` for fresh runs), and ensured upstream timeouts or temporary outages deduct no credits.

## v2026.12.19.2 (2026-12-19)

### Fixes
- Enforced OAuth 2.1 access token target resource binding on `/mcp` so tokens explicitly scoped to another resource are rejected; custom OAuth clients passing a `resource` parameter must target `https://a7s.ai/mcp`.

## v2026.12.17.3 (2026-12-17)

### Highlights & Improvements
- Unified **A7s Analytics** and **A7s Builder** branding across all 8 languages and set the default dashboard view to **Humans**.

## v2026.12.17.1 (2026-12-17)

### Highlights & Improvements
- Hardened server-side `/api/collect` examples across documentation, tutorials, and `/agent.md` with `Signature-Agent` forwarding, HTTP method and path filtering, and single trusted client IP handling.

## v2026.12.16.3 (2026-12-16)

### Highlights & Improvements
- Persisted user language preferences across navigation and streamlined the default 1-line tracking snippet and coding-agent setup prompt.

## v2026.12.14.4 (2026-12-14)

### Highlights & Improvements
- Added restrained GitHub feedback and version-prefilled bug-report links across the site footer, settings, and error states.
- Published 8-language illustrated engineering tutorials covering `robots.txt` vs. WAF AI crawler audits and SaaS revenue attribution diagnostics.

## v2026.12.13.11 (2026-12-13)

### Highlights & Improvements
- Added plan-tiered 24-hour setup event diagnostics per site and improved Google Search Console daily sync health reporting.

### Fixes
- Deduplicated Stripe revenue against charge records with monotonic refund handling.
- Updated AI prompt comparisons (`explore_ai_prompt`) to charge only models that return a usable answer or valid public HTTP(S) citation.

## v2026.12.13.1 (2026-12-13)

### Highlights & Improvements
- Launched browser-side [URL privacy filtering](https://a7s.ai/docs/privacy-options) (`a7s-privacy.js` and `a7s-quality-privacy.js`) with query and fragment stripping, dynamic path masking (`data-mask-paths`), UTM allowlists, and `data-before-send` hooks.
- Added private browser-based analytics helper tools at [`/tools`](https://a7s.ai/tools).

## v2026.12.12.7 (2026-12-12)

### Fixes
- [Traffic quality](https://a7s.ai/docs/traffic-quality) now shows how many visits were measured and what share of those had trusted input. Small groups no longer round to 0% while they still have visits.
- Public quality reports now revalidate instead of serving an older breakdown while a fresh filter result loads.

## v2026.12.12.6 (2026-12-12)

- Traffic quality is available in the dashboard, Stats API and MCP. Compare visits with trusted input, silent visits, suspected automation and visits without measurement. Each group keeps the original landing page.
- Choose the optional [a7s-quality.js tracker](https://a7s.ai/docs/traffic-quality) in Tracking options. The standard script stays below 2 KB gzipped. Load only one version.
- Review the primary signal behind unusual Direct traffic. Input markers leave pageviews, bounce rate and quota unchanged. Explicit browser automation identifiers now count as bots.

## v2026.12.12.4 (2026-12-12)

### Highlights & Improvements
- Add **First-Party Proxy** support with per-site proxy tokens (`X-A7s-Proxy-Token` and `X-A7s-Client-IP`) for resilient event collection behind custom reverse proxies.
- Resolve visitor country, region, and city accurately from proxied client IPs using built-in DB-IP City Lite geolocation (CC BY 4.0) without sending visitor IPs to external third-party geolocation APIs.
- Add proxy token management and ready-to-use **Nginx, Next.js, Cloudflare Workers, and Vercel** templates in Site Settings (`#proxy-token`).

## v2026.12.10.24 (2026-12-10)

### Highlights & Improvements
- Add **Feedback & support** documentation across all 8 locales (`/docs/feedback-and-support`, `/zh/docs/feedback-and-support`, etc.) and link directly from Getting Started.
- Upgrade the documentation community footer to separate **Edit on GitHub**, **Report a bug** (auto-prefilling the live release version), and **Request a feature**.
- Add a `## Support & community` section to `/llms.txt` so AI coding agents can discover the public docs repository, issue templates, changelog, and support email directly.
- Add **Feedback & issues** and **Changelog** shortcuts to the signed-in dashboard account menu, `⌘K` command palette, and the About page.

## v2026.12.10.21 (2026-12-10)

### Highlights & Improvements
- Expand one-click historical data import to support **Umami** (auto-splitting raw `website_event` CSV exports into up to 8 daily rollup tables + summary CSVs), **GA4 CSV** (handling `#` comments, `YYYYMMDD` dates, and country names alongside 1-click Google OAuth import), **Fathom**, **Simple Analytics**, and semicolon-delimited **Matomo** exports in addition to **Plausible** `.zip` / CSV archives.
- Expose public unauthenticated version endpoint `GET /api/version` (`vYYYY.MM.DD.N`), display the active release version in the site footer, and automatically prefill the latest version when reporting issues.
- Update all 8-locale documentation and UI metadata to reflect all **41 native MCP tools** (18 core analytics/GSC/Cloudflare/annotation tools + 23 SEO & AI Growth Intelligence tools), **19 Ask AI packet sections**, and agent-executable migration playbooks.

## v2026.12.10.20 (2026-12-10)

### Fixes
- Unify keyword cannibalization threshold (`>= 15%` share and clicks across `>= 2` pages) and de-noise multi-page badges in Search Console SEO radar.

## v2026.12.10.19 (2026-12-10)

### Highlights & Improvements
- Add vision image upload support to Growth Intelligence Copilot, cannibalization page-level detail drilldowns, and a Search Console `query_pages` analysis tool.
- Improve Copilot chat scrolling stability and streaming message deduplication.

## v2026.12.10.18 (2026-12-10)

### Highlights & Improvements
- Standardize geographic region labels and flags across all 8 locales on the interactive world map and breakdowns (`中国大陆` / `Mainland China`, `中国台湾` / `Taiwan, China`).
- Launch the public 8-locale documentation and issue tracking hub (`https://github.com/A7s-AI/a7s`) with direct per-page "Edit on GitHub" and "Report an Issue" links plus doc image/video streaming support.

## v2026.12.10.17 (2026-12-10)

### Highlights & Improvements
- Preserve active locale across Google OAuth redirects, surface site and workspace switchers directly in the dashboard header, default the traffic breakdown panel to **Sources**, and refine the coding-agent install prompt.

## v2026.12.10.16 (2026-12-10)

### Fixes
- Fix cached public SVG badge unwrapping (`GET /api/sites/{siteId}/badge.svg`) and retention query alias handling.

## v2026.12.10.15 (2026-12-10)

### Highlights & Improvements
- Ship 12-pillar analytics upgrades, SEO & AI Growth Intelligence suite (AI Visibility, Keywords & SEO, Rank Tracking, AEO Audit, Reports & Memory, Copilot), 3-tier MCP permission scopes (`stats:read`, `site:write`, `intelligence:spend`), Dodo Payments native connector, and `< 2 KB` tracker upgrades.
