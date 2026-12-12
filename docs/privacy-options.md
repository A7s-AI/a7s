---
title: Privacy options
description: What the script keeps in the browser, cookieless mode, and what A7s never stores.
---

## The default: a random visitor id

By default the script keeps one random id in the browser's local storage, under the name `a7s_vid`, so that a visitor who comes back tomorrow is counted as the same visitor. The id is made in the browser and says nothing about the person. A7s stores only a one-way hash of it combined with the site, so the same browser has unrelated ids on two sites.

This is what keeps returning visitors, visits over several days and the crediting of payments to the first source accurate. `a7s('visitor')` returns the id, so that your server can name the buyer when it [reports a payment](/docs/revenue).

## Cookieless mode

Some sites need to keep nothing in the browser. For those:

1. Add `data-cookieless` to the tag:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Turn on **Cookieless** in the site's settings, so that an id sent by a page that still carries the old tag is ignored.

The script then stores nothing. A visitor is recognised by a hash of a random value that changes every day at 00:00 UTC, the site, the IP address and the user agent. The old daily value is thrown away, so the same person cannot be linked from one day to the next, and the hash cannot be turned back into an address.

What you give up: a visitor who returns on another day counts as a new visitor, and a payment made on a later day is credited to that day's visit. `a7s('visitor')` returns `null`, so a server that reports payments sends the buyer's IP address and user agent instead, which only match on the same day.

If you send events through a [Trusted First-Party Proxy](/docs/script) with `X-A7s-Proxy-Token` and `X-A7s-Client-IP`, cookieless mode resumes daily salted hashing based on each visitor's real IP address. Only legacy tokenless proxies (which omit `X-A7s-Proxy-Token`) arrive with the proxy's own address and merge visitors whose browsers send the same user agent.

## Trusted First-Party Proxy data boundaries

- **Local geolocation only — never sent to third-party APIs:** When your proxy supplies valid explicit geo headers (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), A7s uses them first. When geo headers are omitted — or when region/city need to be filled within the same country — A7s resolves `X-A7s-Client-IP` locally on our servers using the built-in **DB-IP City Lite** database (CC BY 4.0, [db-ip.com](https://db-ip.com)). Visitor IP addresses are never sent to external third-party geolocation APIs.
- **No raw IP storage and one-way HMAC rate limiting:** In proxy mode, A7s hashes rate-limit subjects (IPv4 or IPv6 `/64`) with a one-way HMAC key and never writes raw visitor IP addresses to analytics events, revenue records, or application logs. Access logs on any upstream CDN or reverse proxy you operate remain governed by your own retention and redaction settings.
- **Hashed proxy tokens only:** Your site's proxy token is shown once when generated or rotated. A7s stores only a one-way hash and short prefix in the database, never the plaintext token.

## What A7s never stores

- IP addresses. They are used while a request is handled and are not written to the analytics database.
- The full user agent text. Only the browser, operating system and device read from it are kept.
- Query strings, except `utm_source`, `utm_medium` and `utm_campaign`.
- Anything that follows a person from one site to another.

## Consent

A7s does not show a consent banner. Whether your site has to ask its visitors for consent depends on the laws that apply to it and on the other tools it uses. This page and our [privacy policy](/privacy) describe exactly what A7s stores, so that you can decide; with cookieless mode the script stores nothing in the browser at all.

## Where the data is

Statistics are stored on servers in the United States.
