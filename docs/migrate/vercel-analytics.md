---
title: Vercel Web Analytics
description: A prompt that moves a site from Vercel Web Analytics to A7s.
---

Vercel Web Analytics comes from the `@vercel/analytics` package: an `<Analytics />` component in the root layout, and `track(name, properties)` for custom events, in the browser or on the server.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` from `@vercel/analytics` | the A7s script tag in the root layout |
| `track('Signup', { plan: 'pro' })` in the browser | `a7s('Signup', { plan: 'pro' })` |
| `track()` from `@vercel/analytics/server` | no server equivalent: send the event from the page the person sees afterwards |
| `beforeSend` to hide pages | the tag only on the pages you want counted |

Speed Insights (`@vercel/speed-insights`) measures performance, which A7s does not; keep it if you use it.

Vercel Web Analytics keeps nothing in the browser. A7s keeps a random id by default; if you want to keep that property, use [cookieless mode](/docs/privacy-options).

If the site runs on Vercel, the Next.js example in [Server-side collection](/docs/server-side) reports the AI crawlers that never run JavaScript.

## The prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Vercel Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> of the root layout, once, next to <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every browser-side track(name, properties) call from @vercel/analytics, add window.a7s?.(name, properties) with the same properties. Leave the calls in place.
- For track() calls from @vercel/analytics/server, find the page the person sees after that action and propose an a7s() call there. Do not add server calls.
- Do not send email addresses, names or user ids to A7s.
- Leave @vercel/speed-insights alone.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove <Analytics />, every track() call and the @vercel/analytics package.
```
