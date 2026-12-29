---
title: PostHog
description: A prompt that moves a site's web analytics from PostHog to A7s.
---

PostHog is loaded with `posthog-js` or its snippet and started with `posthog.init('phc_…', { … })`. It records page views and, with autocapture, clicks and form changes; your own events go through `posthog.capture(name, properties)`.

PostHog also does product analytics, session replay, feature flags and experiments, which A7s does not. If you use any of them, keep PostHog for that and move only the web analytics: page views, sources and your key events.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | the A7s script tag |
| `$pageview`, captured automatically | page views, sent automatically, single-page apps included |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| autocapture of clicks and inputs | nothing automatic; add an `a7s()` call where you need one |
| `posthog.identify(…)`, groups, person properties | nothing: A7s does not identify people |
| `capture()` from a server library | no server equivalent: send the event from the page the person sees afterwards |
| a purchase event with an amount | `a7s('revenue', { amount, currency, orderId })` |

## The prompt

```text
My A7s site key is SITE_KEY. Add A7s next to PostHog in this project, for web analytics. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every browser-side posthog.capture(name, properties) call for a key event (sign-up, purchase, upgrade and the like), add window.a7s?.(name, props) with up to 16 of its properties (strings, numbers or booleans). Skip events that only serve product analytics, and leave every PostHog call in place.
- For purchases, add window.a7s?.('revenue', { amount, currency, orderId }) with the real amount in currency units and the order id.
- Do not pass identify() data, person properties, email addresses or names to A7s.
- At the end, list every event you mapped and every one you skipped.

Step 2, only when I ask: remove PostHog page view capture (capture_pageview) if I keep PostHog for other things, or remove PostHog completely if I do not.
```
