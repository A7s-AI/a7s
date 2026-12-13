---
title: Integrations
description: Connect Google Search Console, Cloudflare, Google Analytics 4 and Waffo, Stripe, Creem or Dodo Payments — by hand or with one prompt for a browser AI agent.
---

Connect external data sources once in **Settings → Integrations** (`/settings/integrations`) and match them across every site in your workspace. Every connector uses strictly read-only credentials or verified webhooks.

| Integration | Access | What it unlocks | Sync & history |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`, `openid`, `email`) | Clicks, impressions, CTR, position, top queries & pages, SEO opportunity radars | 30 days in seconds; automatic 16-month backfill in ~2–3 min; daily refresh (24–48h Google lag) |
| [Cloudflare](#cloudflare) | Read-only API token (`Zone:Read`, `Analytics:Read`) | Edge traffic, cache hit %, 4xx/5xx paths, verified AI crawler & agent hits | Syncs every 6h; Free archives 24h crawlers / 30d edge permanently; Paid backfills up to 365d edge + 7d crawlers |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`, `openid`, `email`) | Historical visitors, pageviews, sources, countries, devices & landing pages | One-click import with automatic cutover date so live A7s data is never double-counted |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Verified webhooks + live API keys (zero-secret RSA for Waffo; auto-webhook for Waffo & Dodo) | Net revenue, new vs. renewal sales, refunds & source-attributed revenue | Real-time webhooks + Live Delivery Inspector + 365-day backfill & 6h reconciliation |

> **For AI agents:** This page is also served as plain Markdown at `https://a7s.ai/docs/integrations.md` and indexed in `https://a7s.ai/llms.txt`. Inside the A7s app, `/settings/integrations` also has a **Copy Agent Prompt** box pre-filled with your workspace's actual site domains and settings URLs.

## Connect automatically with an AI agent

If you use **Claude Code (with Chrome DevTools / browser MCP)**, **OpenClaw**, **Antigravity**, **Codex**, or any AI agent that can operate a browser, you can hand the entire setup over with one prompt. Copy the prompt below, paste it into your agent, and step in only if your browser asks you to sign in or complete 2FA.

```text
Help me connect my A7s workspace integrations in the browser.

Reference doc (read-only Markdown): https://a7s.ai/docs/integrations.md
Workspace Integrations hub: https://a7s.ai/settings/integrations

Workflow:
1. Open https://a7s.ai/settings/integrations in the browser. If I am not signed in to A7s, pause and ask me to sign in first. Inspect the workspace's sites and which integrations are already connected.
2. Google Search Console:
   - Click "Connect Google Search Console".
   - If Google asks to pick an account, sign in, or complete 2FA, pause and let me do it.
   - Approve the read-only Search Console permission. Returning to A7s automatically binds matching workspace sites and kicks off a 16-month backfill.
   - Check the Workspace sites table: if any site still needs a manual property selection, pick the matching property and apply.
3. Cloudflare (Edge & AI Crawlers):
   - Open Cloudflare's pre-filled read-only API token template (Zone:Read + Analytics:Read, all zones):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - If Cloudflare asks to sign in or pass a security check, pause and let me complete it.
   - Click "Continue to summary" -> "Create Token", copy the generated token, paste it into A7s's Cloudflare token field on /settings/integrations (or directly on /dashboard/sites/<siteId>/settings#cloudflare if a site belongs to a second Cloudflare account), and submit.
   - Close the Cloudflare token tab immediately after saving.
4. Google Analytics 4 (optional historical import):
   - Click "Connect Google Analytics" on /settings/integrations#ga4 and complete Google's read-only authorization.
   - For each site that has GA4 history to import, open /dashboard/sites/<siteId>/settings#ga4-import, confirm the auto-matched GA4 property and the auto-filled "Skip dates on/after" cutover date (so live A7s days are not double-counted), and click "Import GA4 history".
5. Payment Revenue (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - For Waffo Pancake: on /settings/integrations#payments click "Add Waffo account" and enter your Merchant ID + Production Private Key once to auto-match all Waffo stores across your workspace, auto-register webhooks, and backfill 365 days of revenue history; or for zero-key webhook-only mode, open each site's /dashboard/sites/<siteId>/settings#payments -> Waffo tab, click "Enable Waffo webhook (no secret needed)" (A7s verifies signatures with Waffo's built-in RSA public key), and register that URL in Waffo for `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.
   - For Dodo Payments: open each site's /dashboard/sites/<siteId>/settings#payments -> Dodo Payments tab, paste your Live API Key and save — A7s auto-registers the webhook, saves the Standard Webhooks `whsec_` signing secret, and backfills 365 days of history (or use webhook-only mode with `payment.succeeded` and `refund.succeeded`).
   - For Stripe / Creem: open each site's /dashboard/sites/<siteId>/settings#payments, paste your Live API Key (Stripe prefilled read-only template: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) for instant 365-day backfill & 6h sync, and register the generated webhook URL + signing secret for real-time updates.
   - If my app's repository is open, read `window.a7s?.('visitor')` synchronously in the browser, catching errors. Merge only a valid 32-character lowercase hex ID into metadata as `a7s_visitor_id`, validating that field on the server. Otherwise omit it. Never wait for analytics or let it interrupt checkout.
6. Verify live data:
   - Open each connected site's dashboard. Switch the date picker to "Last 7 days" or "Last 30 days" when checking Google Search Console (Google delays GSC data by 24–48 hours).
   - Report back a concise summary of every site and integration connected, plus anything left for me to finish.

Strict safety rules:
- NEVER print, echo, log, or commit any Cloudflare API token, Stripe key, or webhook signing secret in chat output or files.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and ask me to complete them in the browser.
```

## Google Search Console

Connecting Google Search Console brings organic search clicks, impressions, average CTR, average position, top queries, top landing pages, and four SEO opportunity radars (**High impressions / low CTR**, **Quick wins**, **Declining queries**, and **Cannibalization**) directly into each site's dashboard.

### Manual setup

1. Open `/settings/integrations` (or a specific site's **Settings → Google Search Console** at `/dashboard/sites/<siteId>/settings#gsc`).
2. Click **Connect Google Search Console**.
3. Pick the Google account that owns your verified Search Console properties and approve the read-only scopes (`https://www.googleapis.com/auth/webmasters.readonly`, plus `openid` and `email` solely to identify and display the connected Google account — no Search Console write or management access is requested).
4. When you return to A7s, every matching site in your workspace (including sites configured with **Alias domains**) is bound automatically and begins syncing right away.
5. If a site lives under a second Google account, click **Connect another Google account**. You can also expand **Import unadded sites** to create A7s sites directly from verified Search Console properties.

### Time ranges & backfill

- **24–48h Google lag:** Google Search Console does not publish same-day search data. Selecting **Today** on the dashboard will usually show no Search Console rows yet; switch to **Last 7 days**, **Last 30 days**, or longer.
- **Automatic 16-month backfill:** The initial bind pulls the last 30 days within seconds, then automatically backfills the remaining history (up to Google's 16-month retention window) in the background over the next 2–3 minutes.
- **Ongoing sync:** Connected sites refresh automatically on a daily schedule, or whenever you click **Sync now**.

## Cloudflare

Connecting Cloudflare gives A7s edge-level visibility into traffic that never executes JavaScript: verified AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`, etc.), search engine bots, cache hit ratio, bandwidth, and `4xx`/`5xx` error paths.

### Manual setup

1. Open `/settings/integrations` and scroll to **Cloudflare**, or open a site's **Settings → Cloudflare** (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Click **Create read-only token** — this opens Cloudflare's official pre-filled template with strictly two read-only permissions across all zones (`Zone:Read` and `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s cannot edit DNS records, firewall rules, Workers, or any zone setting.
3. In Cloudflare, click **Continue to summary** → **Create Token** → **Copy**.
4. Paste the token into A7s and click **Connect token**. Matching workspace sites bind automatically and start their first sync immediately.
5. **Multiple Cloudflare accounts:** If a site's domain lives in a different Cloudflare account, open that site's **Settings → Cloudflare** (`#cloudflare`) and paste an additional read-only token directly — A7s supports multiple Cloudflare tokens per workspace.

### Time ranges & Cloudflare plan limits

- **Free zones:** Cloudflare's GraphQL API retains **24 hours** of adaptive crawler/error logs and **30 days** of daily edge rollups on Free plans. A7s snapshots every 6 hours and archives all data permanently in ClickHouse, so long-term ranges fill in continuously from the day you connect.
- **Pro / Business / Enterprise zones:** A7s automatically backfills up to **365 days** of edge traffic and up to **7 days** of adaptive AI crawler & `4xx`/`5xx` path breakdowns on connect, then continues archiving every 6 hours.

## Google Analytics 4

Import historical traffic from Google Analytics 4 so your long-term charts keep years of past trends alongside live A7s data.

### Manual setup

1. Open `/settings/integrations#ga4` and click **Connect Google Analytics** (read-only scopes: `https://www.googleapis.com/auth/analytics.readonly`, plus `openid` and `email` solely to identify and display the connected Google account — no GA4 write or management access is requested).
2. Open the site you want to import into at `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Confirm the auto-matched GA4 property (A7s checks both your primary domain and configured **Alias domains**).
4. Review the date range and **Skip dates on/after**:
   - A7s automatically detects the earliest day it already has native tracker data for the site and pre-fills **Skip dates on/after** with that cutover date, setting the default import range to the 2 years immediately preceding it.
   - Any day on or after the cutover date is skipped so live A7s metrics are never double-counted.
5. Click **Import GA4 history**. Imports are idempotent — re-running the same range replaces previous GA4 rows for those days without duplicating counts.

To also replace `gtag.js` with the A7s script in your site's code, follow [Migrate from Google Analytics 4](/docs/migrate/google-analytics). Migrating from Plausible instead? Follow [Migrate from Plausible](/docs/migrate/plausible) for 1-click `.zip` history import and an end-to-end AI agent migration prompt.

## Waffo, Stripe, Creem, Dodo Payments

Connect your payment provider directly so A7s records verified payments, subscription renewals, and refunds automatically — no custom server webhook code needed. Every connector supports **365-day historical backfill**, **6-hour automatic reconciliation**, **test-mode key protection**, and a **Live Webhook Delivery Inspector** in site settings.

### Waffo Pancake quick setup (recommended)

Waffo Pancake supports two setup modes:

- **Option 1 · Workspace multi-store sync (auto-webhook + 365-day backfill):**
  1. Open `/settings/integrations#payments` and click **Add Waffo account**.
  2. Enter your **Merchant ID** (`MER_…`) and **Production API Private Key** (stored AES-256-GCM encrypted at rest; used for GraphQL read-only backfill & webhook registration).
  3. A7s discovers every store under that merchant, auto-matches sites in your workspace, registers the production webhook automatically, and backfills up to **365 days** of succeeded payments (split accurately into new vs. renewal via `periodNumber`) and refunds, plus 6-hour reconciliation syncs.
- **Option 2 · Zero-secret webhook-only mode (no private key required):**
  1. Open a site's `/dashboard/sites/<siteId>/settings#payments` and switch to the **Waffo** tab.
  2. Click **Enable Waffo webhook (no secret needed)** — A7s verifies `X-Waffo-Signature: t=...,v1=...` automatically using Waffo's official production RSA public key.
  3. Paste the generated URL into Waffo Store Webhooks and tick `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.

### Dodo Payments quick setup (auto-webhook + 365-day backfill)

1. Open `/dashboard/sites/<siteId>/settings#payments` and select **Dodo Payments**.
2. Paste your **Live API Key** (from Dodo Payments Dashboard → Developer → API Keys) and click **Save & connect**.
3. A7s automatically registers its webhook endpoint in Dodo Payments for `payment.succeeded` and `refund.succeeded`, fetches and encrypts the **Standard Webhooks** signing secret (`whsec_…`), and starts a **365-day historical backfill** + 6-hour reconciliation.
4. *(Optional webhook-only mode)* Click **Generate webhook URL**, register it in Dodo Payments for `payment.succeeded` and `refund.succeeded`, and paste the `whsec_…` signing secret into A7s.

### Stripe & Creem setup

1. Open a site's **Settings → Payment Revenue** at `/dashboard/sites/<siteId>/settings#payments`.
2. Select **Stripe** or **Creem**.
3. Paste a **Live API Key** for instant **365-day historical backfill** & 6-hour reconciliation (for Stripe, use the pre-filled read-only restricted key link below; if your Stripe key also includes `webhook_write`, A7s auto-registers the webhook endpoint and stores its signing secret automatically):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. For real-time webhooks (when not auto-registered), copy your unique site webhook URL:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Register it in the provider dashboard for the events below and save the signing secret in A7s:

| Provider | Events to subscribe | Signing verification | API Backfill |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **None required** (built-in official RSA public key) | 365 days + 6h auto-sync (auto-webhook via Workspace Hub) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Webhook signing secret (`whsec_…`) | 365 days + 6h auto-sync via Live Restricted Key |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Webhook signing secret (`whsec_…`, `creem-signature`) | 365 days + 6h auto-sync via Live API Key |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks (`whsec_…`, auto-saved with API key) | 365 days + 6h auto-sync (auto-webhook via Live API Key) |

> **Stripe tip:** Subscribe only to `charge.succeeded` and `charge.refunded`. When matching Invoice/Checkout data and permissions are available, adding the read-only Restricted Key also helps classify subscription renewals and supplements charge attribution (refunds read Charge/Refund metadata directly).

5. Check the **Recent webhook deliveries** inspector directly below the connector settings to verify live signature checks, recorded amounts, and attribution hits in real time.

### Attribute revenue to traffic sources

Read the visitor ID once in the browser at checkout. Merge the returned fields into the existing payment metadata and start checkout immediately.

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

For custom server-side payment events or browser-side revenue calls, see [Revenue](/docs/revenue).

## Troubleshooting

- **Search Console is empty on "Today":** Google releases Search Console metrics with a 24–48 hour delay. Switch the dashboard range to **Last 7 days** or **Last 30 days** (the empty state also provides 1-click range buttons).
- **Cloudflare Free shows only recent days:** Cloudflare's Free tier only retains 24 hours of adaptive crawler logs at the edge. Keep the integration connected — A7s archives every 6 hours so your history grows permanently from connection day forward.
- **A site's domain wasn't matched automatically:** Add any former or secondary domains under the site's **Settings → General → Alias domains**, or select the property/zone manually in the dropdown.
- **Revoking access:** You can unbind a site or disconnect any account at any time in `/settings/integrations` (which immediately deletes stored credentials in A7s). You can also revoke Google OAuth access in your Google Account security settings or delete API tokens in Cloudflare and Stripe.
