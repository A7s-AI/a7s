---
title: Privacy options
description: Filter URLs in the browser, mask dynamic paths and choose how A7s identifies returning visitors.
---

## Filter URLs before sending events

The browser controls for URL filtering, visitor storage and consent work independently. With the original `a7s.js` and `a7s-quality.js`, even a cookieless visit can send the full page URL (including query and fragment) and the referring URL made available by the browser. To filter before sending, replace the script and redeploy. Adding these attributes to the original files has no effect.

Start with `standard` for campaign reports. Use `strict` if you do not need campaign or referral data. Both keep the origin and path, drop the fragment and count visits even when they remove parameters.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

`standard` keeps up to five campaign fields (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) and the referrer’s origin. Recognized ad click IDs become presence markers such as `gclid=1`. Other query values, including `ref` and `source`, are removed. `strict` removes the entire query and referrer, so more visits may appear as Direct.

For example, a tour page can keep its campaign while dropping a search term. No visit needs to be discarded.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

To send no query or referrer, switch to `data-url-privacy="strict"`. The same filters apply on single-page navigation, built-in events, custom events and revenue. For traffic quality, use `a7s-quality-privacy.js` with the same attributes.

Only retain UTM values you control. Paths and allowed values can still contain personal information. This tag keeps two UTM fields, removes the referrer and masks the dynamic segments in two routes.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

The rule `/orders/:id` turns `/orders/42/items` into `/orders/:id/items`. Rules match case-sensitive prefixes by whole segments. Use up to 32 comma-separated patterns of up to 256 characters each, without trailing slashes. Each needs a placeholder such as `:id`. Invalid rules can prevent delivery.

To remove a custom property or cancel an event, define a synchronous global function **before** the tracker in your own JavaScript. Add `data-before-send="filterA7s"` to the tag. Use a single function name, without parentheses or dots. If your own code inserts the tag, for example after consent, leave out `integrity` there too.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

The function receives `name`, `url`, `referrer` and `props` after filtering. Keep the name unchanged. Return the event with any changes to its same-origin absolute URL or properties. The URL rules run again. Returning `null` or `false` cancels the event.

> **Warning:** A missing function, a thrown error, a Promise, or an invalid return value silently skips delivery. **Never define this function only for logged-in users — otherwise every logged-out visitor will skip delivery and the entire site will stop being counted.** Define it on every page so it returns the event for ordinary visitors and `null` for visits you want to exclude.

## Check the actual requests

In the browser’s Network panel inspect the script request and `/api/event` on first load, after an SPA transition and on a custom event. Check the page (`u`), referrer (`r`), properties (`p`) and HTTP `Referer` header. `referrerpolicy="no-referrer"` covers the script download. The privacy script suppresses that header on event requests, including same-origin proxies.

The analytics database stores the page host and path, available UTM fields and, for external referrals, the host and any available path. It does not store the raw query as a page URL. With original tags or server events, `ref` or `source` can supply the source when `utm_source` is missing. Advertising parameter names can influence channel attribution.

Keep personal data out of event names, properties and URLs. Mask sensitive routes explicitly. Filter manual server events and proxy logs separately. Keep your consent controls in place. Changes apply to future requests only.

## The default: a random visitor id

By default the script keeps one random id in the browser's local storage, under the name `a7s_vid`, so that a visitor who comes back tomorrow is counted as the same visitor. The id is made in the browser and says nothing about the person. A7s stores only a one-way hash of it combined with the site, so the same browser has unrelated ids on two sites.

This is what keeps returning visitors, visits over several days and the crediting of payments to the first source accurate. `a7s('visitor')` returns the id, so that your server can name the buyer when it [reports a payment](/docs/revenue).

## Cookieless mode

Some sites need to keep nothing in the browser. For those:

1. Add `data-cookieless` to the tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. Turn on **Cookieless** in the site's settings, so that an id sent by a page that still carries the old tag is ignored.

The script then stores nothing. A visitor is recognised by a hash of a random value that changes every day at 00:00 UTC, the site, the IP address and the user agent. The old daily value is thrown away, so the same person cannot be linked from one day to the next, and the hash cannot be turned back into an address.

What you give up: a visitor who returns on another day counts as a new visitor, and a payment made on a later day is credited to that day's visit. `a7s('visitor')` returns `null`, so a server that reports payments sends the buyer's IP address and user agent instead, which only match on the same day.

If you send events through a [Trusted First-Party Proxy](/docs/script) with `X-A7s-Proxy-Token` and `X-A7s-Client-IP`, cookieless mode resumes daily salted hashing based on each visitor's real IP address. Only legacy tokenless proxies (which omit `X-A7s-Proxy-Token`) arrive with the proxy's own address and merge visitors whose browsers send the same user agent.

## Events that could not be delivered

When a request fails, or our server answers with an error, the script sends the event again: after a few seconds, then less and less often, and on the visitor's next page on your site if they have left. Until then it waits in local storage under `a7s_q_` and your site key, at most 30 events for at most 24 hours. URL filtering, path masks and your event hook have already been applied to it. Each event carries a random number, so it is counted once even if it arrives twice, and it is counted at the time it happened.

With `data-cookieless` nothing is written to the browser: events wait in the open page only. Setting `a7s_ignore` also deletes events that are waiting.

## Trusted First-Party Proxy data boundaries

- **Local geolocation only — never sent to third-party APIs:** When your proxy supplies valid explicit geo headers (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), A7s uses them first. When geo headers are omitted — or when region/city need to be filled within the same country — A7s resolves `X-A7s-Client-IP` locally on our servers using the built-in **DB-IP City Lite** database (CC BY 4.0, [db-ip.com](https://db-ip.com)). Visitor IP addresses are never sent to external third-party geolocation APIs.
- **No raw IP storage and one-way HMAC rate limiting:** In proxy mode, A7s hashes rate-limit subjects (IPv4 or IPv6 `/64`) with a one-way HMAC key and never writes raw visitor IP addresses to analytics events, revenue records, or application logs. Access logs on any upstream CDN or reverse proxy you operate remain governed by your own retention and redaction settings.
- **Hashed proxy tokens only:** Your site's proxy token is shown once when generated or rotated. A7s stores only a one-way hash and short prefix in the database, never the plaintext token.

## What A7s never stores

- IP addresses. They are used while a request is handled and are not written to the analytics database.
- The full user agent text. Only the browser, operating system and device read from it are kept.
- Anything that follows a person from one site to another.

## Consent

A7s does not show a consent banner. Whether your site has to ask its visitors for consent depends on the laws that apply to it and on the other tools it uses. This page and our [privacy policy](/privacy) describe exactly what A7s stores, so that you can decide; with cookieless mode the script stores nothing in the browser at all.

## Where the data is

Statistics are stored on servers in the United States.
