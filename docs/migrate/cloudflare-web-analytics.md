---
title: Cloudflare Web Analytics
description: Replace the Cloudflare beacon with A7s, and count AI crawlers at the edge.
---

Cloudflare Web Analytics is a beacon script, `static.cloudflareinsights.com/beacon.min.js` with a `data-cf-beacon` token. For sites behind Cloudflare's proxy it can also be injected automatically, in which case nothing of it is in your code. It has no custom events, so there are none to map.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| the beacon script | the A7s script tag |
| automatic injection for proxied sites | nothing to inject: add the tag; turn the injection off in Cloudflare when you switch |
| page views | page views, single-page apps included |

Cloudflare's own traffic numbers for a zone count every request, people, crawlers and assets alike. A7s counts people with the script and AI with [server-side collection](/docs/server-side). If your site is on Cloudflare, the Worker example there reports AI crawlers right at the edge.

The beacon keeps nothing in the browser. A7s keeps a random id by default; if you want to keep that property, use [cookieless mode](/docs/privacy-options).

## The prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Cloudflare Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Leave any existing beacon.min.js tag in place. If there is none in the code, tell me: Cloudflare is probably injecting it, and I will check the dashboard.
- At the end, list the files you changed.

Step 2, only when I ask: remove the beacon.min.js tag and its token. Remind me to turn off automatic injection in the Cloudflare dashboard if it was on.
```
