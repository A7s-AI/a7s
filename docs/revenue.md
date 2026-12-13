---
title: Revenue
description: Connect Stripe, Creem, Waffo, or Dodo Payments with zero code and 365-day backfill, or report payments from your browser or server.
---

When A7s receives a verified payment, it ties the order to the visitor who paid and credits the source, channel, landing page, and country that first brought them. Reports then show net revenue, new sales, renewals, refunds, and average order value right beside traffic.

Choose **one reporting method** for each payment.

1. **Zero-code native connectors (recommended)** — connect **Stripe**, **Creem**, **Waffo Pancake**, or **Dodo Payments** in **Site Settings → Payments** for auto-registered signed webhooks, **365-day historical backfill**, 6-hour reconciliation, and the **Live Delivery Inspector** (available on Indie $9/mo and Pro).
2. **Custom server-side API** — forward completed orders, renewals, and refunds from any other payment processor to `POST /api/collect`.
3. **Browser script call** — call `a7s('revenue', ...)` on a thank-you page when you do not have a backend webhook yet.

Once verified server-side or connector payments arrive for a site, browser-reported payments are automatically ignored so nobody can spoof revenue from DevTools.

## Native payment connectors (Stripe, Creem, Waffo, Dodo Payments)

Open `/dashboard/sites/<siteId>/settings#payments` and pick your provider:

| Provider | What A7s automates | Historical backfill |
| --- | --- | --- |
| **Waffo Pancake** | Zero-secret RSA signature verification + automatic webhook registration & 6h reconciliation | 365 days (up to 25K orders) |
| **Dodo Payments** | Paste Live API Key → auto-registers `payment.succeeded` & `refund.succeeded` webhook + saves `whsec_…` | 365 days + 6h auto-sync |
| **Stripe** | Webhook (`charge.succeeded`, `charge.refunded`) + optional read-only Restricted Key (helps classify renewals & supplement charge attribution when matching Invoice/Checkout data and permissions are available) | 365 days + 6h auto-sync |
| **Creem** | HMAC-SHA256 verified webhook (`checkout.completed`, `subscription.paid`, `refund.created`) + optional API Key | 365 days + 6h auto-sync |

See [Integrations](/docs/integrations#waffo-stripe-creem-dodo-payments) for exact step-by-step setup and a 1-click browser-agent prompt.

## From the browser

On the page that confirms the payment, once per order:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Property | Meaning |
| --- | --- |
| `amount` | The amount paid, in the currency's units: `19.99`, not `1999`. |
| `currency` | The three-letter ISO 4217 code, in either case: `EUR`, `usd`, `CNY`. |
| `orderId` | Your id for the order. Always send it so a reloaded thank-you page or server duplicate counts once. |

Send it only once the payment has succeeded. A call without a valid amount and currency is dropped; with [`data-debug`](/docs/script) the console prints why.

## From your server

Payments from any other processor go to [server-side collection](/docs/server-side) with the site's secret key:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Field | Meaning |
| --- | --- |
| `kind` | `payment`, `renewal` or `refund`. Required. |
| `order_id` | Your id for the order or invoice, up to 256 characters. Required. |
| `amount` | In the currency's units. A refund may be sent with either sign. Required. |
| `currency` | The three-letter ISO 4217 code. Required. |
| `visitor` | The buyer's visitor id from the browser, see below. |
| `t` | When it happened, in Unix seconds; now when absent. At most 7 days old for `/api/collect` (native connectors backfill 365 days). |
| `ip`, `ua` | On a cookieless site, instead of `visitor`: the buyer's IP address and user agent. |

Reporting the same `kind` and `order_id` again is idempotent, so webhook retries never double-count.

### Passing the visitor through checkout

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

**Never wait for A7s to start checkout.** In cookieless mode the tracker returns `null`. If the script is blocked, the queue stub returns `undefined` and its callback may never run. Without a valid ID, omit `a7s_visitor_id`. In a custom webhook, send the ID as `visitor` only when present.

On a [cookieless site](/docs/privacy-options), send `ip` and `ua` captured at checkout start instead (matches visits on the same UTC day).

## How payments are credited

A payment is credited to the visitor's first touch (source, channel, landing page, country), kept for 90 days and extended 400 days after each payment so subscription renewals stay attributed. Orders without a visitor id still count in total revenue (`RevenuePanel`) as unattributed.

## Currencies

Any ISO 4217 currency is accepted and converted to US dollars using the European Central Bank reference rate for the payment date.

## What not to send

Never use an email address or customer ID as `order_id`, and never send card details, names, or billing addresses.
