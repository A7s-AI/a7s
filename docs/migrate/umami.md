---
title: Umami
description: A prompt that moves a site from Umami to A7s, events and revenue included.
---

Umami is loaded with a script from Umami Cloud or your own server, with a `data-website-id` attribute. Events are sent with `umami.track('name', data)`, or by `data-umami-event` attributes on links and buttons. Revenue is an event with `revenue` and `currency` in its data.

| Umami | A7s |
| --- | --- |
| the Umami script | the A7s script tag |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` with `data-umami-event-plan="pro"` | a click handler that calls `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, with your order id |
| `umami.identify(…)` | nothing: A7s does not identify people |

Umami keeps nothing in the browser. A7s keeps a random id by default; if you want to keep that property, use [cookieless mode](/docs/privacy-options).

## The prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Umami to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Umami script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every umami.track(name, data) call, add window.a7s?.(name, data) with the same data (strings, numbers or booleans), at most 16 of them. Leave the Umami calls in place.
- For elements with data-umami-event attributes, add a click handler that calls window.a7s?.(name, props), taking props from the data-umami-event-* attributes.
- Where Umami receives revenue and currency, add window.a7s?.('revenue', { amount, currency, orderId }) using the order id that the surrounding code knows. If there is none, tell me instead of inventing one.
- Do not pass umami.identify() data, email addresses or names to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the Umami script, every umami.* call and data-umami-* attribute, and any related environment variables.
```
