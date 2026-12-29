---
title: Plausible
description: Complete human- and AI-agent playbook to migrate scripts, custom events, revenue, and full historical data from Plausible (Cloud or self-hosted CE) to A7s in one shot.
---

A7s is built as a drop-in upgrade from Plausible (both Plausible Cloud and self-hosted Plausible CE). You keep the clean single-screen dashboard, keep existing `plausible-event-name=` and `plausible-event-prop-*=` CSS classes working without editing HTML, import your full Plausible `.zip` archive in one click, and gain AI crawler/agent tracking, server-side revenue attribution, and MCP/API access.

> **For AI agents:** This page is also served as plain Markdown at `https://a7s.ai/docs/migrate/plausible.md` and indexed in `https://a7s.ai/llms.txt`. Inside A7s, both `/settings/integrations` (**Migrate from Plausible** tab) and each site's `/dashboard/sites/<siteId>/settings#import-history` card offer a 1-click **Copy Plausible migration prompt** already pre-filled with your site key and import URL.

**Can Plausible count a headless browser as a visitor?** Yes, if the visit gets past its automation, network and traffic-pattern checks. A7s can miss it too. Enable Traffic quality to separate visits with trusted input, keep quiet readers visible and review suspected automation. Input alone cannot prove that a person visited. [Traffic quality](/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## Feature & API mapping

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (or verified server-side via `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Native out of the box** — `a7s-privacy.js` reads both `plausible-event-name=` and `plausible-event-prop-*=` automatically |
| `script.outbound-links.file-downloads.js` | Add `data-outbound-links` and/or `data-file-downloads` on the `<script>` tag |
| `script.hash.js` / form submissions / scroll depth | Add `data-hash-routing`, `data-form-submissions`, and/or `data-scroll-depth` |
| Goals configured manually in Plausible settings | No setup needed — every custom event is indexed automatically by name and properties |
| Plausible Export CSV `.zip` archive | 1-click `.zip` import in **Site Settings → Import history** (`#import-history`, 8 tables incl. `custom_events`) |

> **Dual-tracking bounce-rate note:** Only turn on `data-outbound-links` / `data-file-downloads` / `data-form-submissions` if your current Plausible script already enables them; otherwise extra interactive events will lower A7s bounce rate compared to Plausible. Passive `data-scroll-depth` heartbeats never affect bounce rate.

Plausible stores nothing in the browser (daily hash reset). A7s uses a first-party random ID by default so returning visitors are deduplicated across days; enable [cookieless mode](/docs/privacy-options) if you want Plausible's daily-reset visitor semantics.

---

## Option 1 · End-to-end migration with an AI agent (Browser + Code)

If you use **Claude Code (with Chrome DevTools / browser MCP)**, **OpenClaw**, **Antigravity**, or **Codex**, paste this single prompt to automate **both** exporting & importing your Plausible `.zip` history in the browser **and** adding A7s side-by-side in your codebase. Replace `SITE_KEY` if you already created the site (or let the agent create it in A7s).

```text
Help me migrate my site end-to-end from Plausible (Cloud or self-hosted CE) to A7s. Execute Phase 1 now (historical .zip export/import + side-by-side code dual-tracking), run checks, and STOP before removing Plausible.

Reference guide (plain Markdown): https://a7s.ai/docs/migrate/plausible.md
My A7s site key (if already created): SITE_KEY

Phase 1A — Historical data migration in the browser (when browser tools are available):
1. Open my Plausible dashboard in the browser (if sign-in or 2FA is needed, pause and ask me to sign in). Go to Site Settings -> Imports & Exports -> Export and download the full .zip export archive.
2. Open https://a7s.ai/dashboard (pause if I need to sign in). Open the matching site (or create it first and note its s_xxxxxxxx site key), then go to Site Settings -> Import history (#import-history).
3. Verify the auto-filled "Skip dates on/after" cutover date (set to the first local day A7s received live events so dual-tracking never double-counts), upload the downloaded .zip directly (no manual unzipping — A7s imports all 8 core tables in append-only mode and skips existing daily entries by date/dimension/key), click Import, and wait until every table shows OK.

Phase 1B — Side-by-side dual-tracking in code (do NOT remove Plausible yet):
1. Locate where the Plausible <script> tag is loaded (e.g. app/layout.tsx, app/[locale]/layout.tsx, index.html, or base template). Next to it, add these lines once in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   (In Next.js App Router, mount <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" /> right beside the Plausible <Script>.)
   - a7s-privacy.js tracks initial pageviews and SPA pushState/popstate transitions automatically. Do NOT add manual pageview listeners.
   - Match the existing Plausible script's extensions only: add data-outbound-links, data-file-downloads, or data-hash-routing ONLY if the Plausible script URL currently enables them.
2. Find every wrapper or direct call to plausible(name, { props }):
   - Mirror each interactive call to window.a7s?.(name, props) inside a try/catch, reusing the EXACT same channel/filter guard that Plausible uses (do NOT forward passive impression events that Plausible skips, so bounce rates stay comparable).
   - Skip the reserved name 'visitor' if present. Leave all existing plausible() calls untouched.
3. For plausible(name, { revenue: { amount, currency } }), add window.a7s?.('revenue', { amount, currency, orderId }) using the real orderId available in context (never invent an orderId; tell me if none exists).
4. Leave existing class="plausible-event-name=..." and class="plausible-event-prop-*=..." attributes untouched — a7s-privacy.js tracks them natively.
5. Run the project's typecheck/analytics tests and report: modified files, mapped events, any unmapped events, imported historical row counts, and how to verify live dual-tracking.

Phase 2 — Clean cutover (ONLY when I explicitly ask after verifying parity):
Remove the Plausible script, queue stub, plausible() calls, and Plausible-only proxy routes/env vars (you may keep plausible-event-* CSS classes or migrate them to data-a7s-event).

Strict safety rules:
- NEVER send emails, names, or PII to A7s, and NEVER print, log, or commit deployment secrets or API keys.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and let me complete them in the browser.
```

---

## Option 2 · Manual historical data import

### Web upload (recommended, up to 15 MB per CSV)

1. In Plausible (Cloud or self-hosted CE), open **Site Settings → Imports & Exports → Export** and click **Download** (or **Prepare download**). Plausible exports a single archive such as `example_com_20261209.zip`.
2. In A7s, open your site → **Settings → Import history (Plausible ZIP / CSV)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Automatic cutover date protection:** If A7s has already received live events for this site, **Skip dates on/after** is pre-filled automatically with the site's first local live date so the switchover day is never double-counted.
4. Click **Choose ZIP or CSV** and select the downloaded `.zip` archive directly (no manual unzipping needed).
5. A7s automatically unpacks and imports all 8 supported tables into daily historical summaries:
   - `imported_visitors_*.csv` → daily visitors & pageviews
   - `imported_pages_*.csv` → top pages
   - `imported_sources_*.csv` → acquisition sources (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → countries (ISO-2)
   - `imported_devices_*.csv` → devices (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → browsers
   - `imported_operating_systems_*.csv` → operating systems
   - `imported_custom_events_*.csv` → custom events / goals
   *(Auxiliary files `imported_entry_pages`, `imported_exit_pages`, and `imported_custom_props` are safely skipped.)*
6. Click **Import** — imported history appears immediately on Last 7d / 30d / 12m / All time views. CSV imports are **append-only** and automatically skip existing `(date, dimension, key)` entries (they never double-count or overwrite prior rows; if you ever need to replace already-imported CSV data for a specific table or date range, do not re-upload an edited CSV over existing rows — email `support@a7s.ai` for a clean targeted replacement).

### Very large Plausible exports (> 15 MB or > 150,000 rows per CSV)

Browser uploads accept up to **15 MB** and **150,000 rows** per CSV file. If an individual CSV exceeds that limit, split it by date range (for example, by year or quarter, keeping the header row in each file) and upload the chunks in sequence — append-only row-level deduplication merges them safely without duplicates. For multi-million-row exports that are impractical to split manually, reach out to `support@a7s.ai` and we can assist with a bulk import.

---

## Step 3 · Verify dual-tracking automatically with MCP or API

Manage your keys and OAuth connections in A7s under **Settings**:

- **API Keys**: `/settings/apikeys` (create/revoke `a7s_k_…` keys, plus quick MCP copy commands). See [API](/docs/api).
- **Connected Apps (MCP)**: `/settings/connected-apps` (OAuth sessions for Claude Code, Antigravity, ChatGPT). See [MCP server](/docs/mcp).

Once connected to `https://a7s.ai/mcp`, let both tools run side by side for at least one full day (three to seven are better). Then paste this verification prompt into your agent:

```text
Using the A7s MCP server, check my A7s setup against the Plausible numbers I paste below.

Scope: use only full days that have ended and on which both tools ran from start to finish, with the same dates and the same timezone in both. In A7s, read the Humans view (lens "human").

1. Pageviews first: compare the total and the top 10 pages by pageviews. Look for a cause only where they differ by more than 5%.
2. Custom events: compare how many times each event name was recorded (in Plausible, total conversions, not unique ones). Look into every event that is missing in one tool or differs by more than 5%. In A7s, get_breakdown gives visitors per event; for the number of times, use get_timeseries with metric "events" and a filter on that event name.
3. Visitors: show both numbers without a threshold. Fewer visitors in A7s is normal: Plausible recognizes a visitor by a hash of the IP address and user agent that changes every day, so a person who changes networks or returns on another day counts again. A7s counts each browser once in the whole range, unless cookieless mode is on.
4. Visits, bounce rate and visit duration: show them without a threshold too. They also depend on how each tool recognizes a visitor.

If A7s is lower in 1 or 2, check first: pages without the A7s tag, a domain or alias missing from the site settings, a7s_ignore set in my own browser, different timezones.
If A7s is higher in 1 or 2, check first: content blockers that stop Plausible, bots that only one of the tools recognizes.
Where the numbers are small, a few views can exceed 5%; say so instead of reporting a fault.

Plausible numbers:
```

**Fewer visitors in A7s is normal.** Plausible recognizes a visitor by a hash that changes every day, so someone who switches networks or returns on another day counts again. A7s keeps a random ID in the browser and counts each browser once in the whole range. Use pageviews to check your setup, and see [why visitor counts differ from Plausible](/docs/comparing-numbers#plausible).
