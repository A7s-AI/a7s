---
title: The script tag
description: What the < 2 KB A7s script does, the attributes it reads, and the a7s() function.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

The second line is the tag (`< 2 KB` gzipped): put it inside `<head>` on every page you want counted. With `defer` the browser renders the page first. The first line, a stub, is optional. It keeps the calls to `a7s()` that your code makes before the script has loaded, and the script sends them after its first page view.

## What it does

- It sends a page view when a page loads, and again when the path changes through the browser's History API, as single-page apps do. A new query string or `#` on the same path is not a new page (unless you opt in with `data-hash-routing`). A page the browser prerenders counts once someone looks at it.
- It keeps one random identifier in the browser's local storage, so that a visitor who comes back is counted once. [Privacy options](/docs/privacy-options) explains it and how to turn it off.
- It defines `a7s()` for your own events, for payments and for the visitor id.
- It sends nothing from `localhost`, `127.0.0.1` and other local addresses, unless the tag has `data-debug`.

Each event is one small request with the address of the page, the referring address, the width of the window, whether the browser says it is automated, and the visitor identifier. The country, browser, operating system and device, and the source of the visit, are worked out on our side. The IP address is not stored.

## Attributes

| Attribute | Meaning |
| --- | --- |
| `data-site` | The site key. Required. |
| `data-cookieless` | Keep nothing in the browser. Use it together with the site's Cookieless setting; see [Privacy options](/docs/privacy-options). |
| `data-debug` | Also send from `localhost`, and log each event in the browser's console. |
| `data-api` | Send events to this address instead, for a proxy on your own domain. See below. |
| `data-outbound-links` | Automatically record clicks on external `http(s)` links as `outbound` with `{ url }`. |
| `data-file-downloads` | Automatically record clicks on common downloadable file links (PDF, ZIP, CSV, DMG, etc.) as `file_download` with `{ url }`. |
| `data-scroll-depth` | Send one visibility-gated `engagement` event (`{ scroll_depth, engagement_time_ms }`) when the visitor leaves or navigates. Excluded from bounce calculations. |
| `data-hash-routing` | Count `#` hash navigation changes as page views (for hash-based SPAs). |
| `data-form-submissions` | Automatically record native `<form>` submissions as `form_submit` with `{ form }` (using `data-a7s-form`, `id`, `name`, or path). |

You can also track clicks directly in HTML without writing JavaScript using `data-a7s-event="signup"` (with optional `data-a7s-prop-<key>="value"` attributes) — or existing `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` classes, where `+` becomes a space.

## The a7s() function

```js
a7s('signup');                                                          // a custom event
a7s('signup', { plan: 'pro' });                                         // with properties
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // a payment
a7s('visitor');                                                         // this browser's visitor id
a7s('visitor', (id) => {});                                             // the same, also before the script loads
```

[Custom events](/docs/custom-events) and [Revenue](/docs/revenue) describe these calls.

Without the stub, `a7s` exists only once the script has run. Call it as `window.a7s?.()` after the page's `load` event then, so that nothing fails when a content blocker has stopped the script:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

In TypeScript, declare it once, for example in `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Your own visits

To keep your own visits out of the numbers, open your site, then the browser's console, and run:

```js
localStorage.setItem('a7s_ignore', 'true');
```

From then on that browser sends nothing for the site. Remove the item to be counted again.

## A proxy on your own domain

Some content blockers stop requests to analytics services. With `data-api` the script sends its events to an address on your own domain instead, for example `data-api="/a7s/event"`. That address must forward each request to `https://a7s.ai/api/event` with the body unchanged and with the browser's `User-Agent` header, which A7s needs to tell people from automated clients.

A7s then sees your proxy's IP address instead of each visitor's. That has three effects: the limit of 600 events a minute from one address to one site applies to all your visitors together (1,200 a minute if your proxy is a Cloudflare Worker, whose address A7s counts per site), the country of every visit stays empty, and cookieless counting can no longer tell apart visitors whose browsers send the same user agent, so it merges them.

## Which events are kept

An event is kept only when the page belongs to the site: its primary domain, one of its subdomains, or any configured **Alias domain** (set in Site Settings → General). Copies of your tag on unrelated domains count nothing.

Browsers with content blockers may stop the script, and those visits are not counted. [Server-side collection](/docs/server-side) and the [Cloudflare integration](/docs/integrations#cloudflare) are not affected by blockers, and capture automated AI crawlers and verified server events cleanly.
