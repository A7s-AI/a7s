# 4-Quadrant Telemetry-to-Code Triage Reference

## Decision Matrix

| Quadrant | Telemetry Signature | Local Codebase Inspection Targets | Concrete Engineering Fix |
| :--- | :--- | :--- | :--- |
| **Q1: AI Overview / Snippet Drop** | Impressions flat or rising, average position stable, CTR drops >= 20% | Page `<title>`, `meta description`, `<h1>`, first 150 words, JSON-LD | Rewrite title/meta for clearer differentiation; place a crisp summary answer or comparison table above the fold; add valid JSON-LD matching visible content. |
| **Q2: Striking Distance & Cannibalization** | Queries ranking pos 4–20 with high impressions, OR 2+ URLs splitting clicks for the same query | Route tree, internal `<Link>`/`<a>` navigation, `canonical`, sitemap | Merge overlapping thin pages (301 redirect weaker URL to canonical URL) or add descriptive internal links from high-traffic pages to the target route. |
| **Q3: Edge `4xx`/`5xx` Leakage** | `404`/`500` paths that still receive Google clicks or AI crawler fetches | `next.config.*`, `vercel.json`, `public/_redirects`, route handlers, `git log --diff-filter=R` | Restore accidentally dropped route, fix server exception (`5xx`), or add permanent `301` redirect to the closest current equivalent URL. |
| **Q4: Conversion & Attribution Gap** | High-intent landing pages with healthy traffic but $0 or skewed revenue | Pricing/checkout components, webhook handlers, payment currency math | Fix currency unit bugs (e.g., Stripe `amount_total / 100`), pass stable `orderId` for idempotency, pass visitor ID into server checkout metadata, or tighten landing-page CTA clarity. |

## Permanent `301` Redirect Snippets by Stack

### Next.js (`next.config.mjs` / `next.config.ts`)

```js
export default {
  async redirects() {
    return [
      {
        source: '/old-slug',
        destination: '/new-slug',
        permanent: true, // HTTP 308/301
      },
    ];
  },
};
```

### Cloudflare Pages / Netlify (`public/_redirects`)

```text
/old-slug  /new-slug  301
```

### Vercel (`vercel.json`)

```json
{
  "redirects": [
    { "source": "/old-slug", "destination": "/new-slug", "permanent": true }
  ]
}
```

## Revenue Attribution Sanity Checklist

1. **Major units, never minor cents**: Stripe/payment webhooks often send `1999` for `$19.99`. Always convert (`amount / 100` for two-decimal currencies; respect zero-decimal currencies like `JPY`, `KRW`).
2. **Idempotent `orderId`**: Use the payment processor's invoice/charge/order ID so page refreshes or retried webhooks never double-count revenue.
3. **Client vs. server attribution**: If checkout redirects off-site (Stripe Checkout, Creem, Waffo, Dodo Payments), capture the visitor ID before redirect and attach it to checkout metadata so server webhooks preserve first-touch source and landing-page attribution.
