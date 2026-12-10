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

If you also send events through a [proxy on your own domain](/docs/script), every visit arrives with the proxy's address, and cookieless counting merges visitors whose browsers send the same user agent.

## What A7s never stores

- IP addresses. They are used while a request is handled and are not written to the analytics database.
- The full user agent text. Only the browser, operating system and device read from it are kept.
- Query strings, except `utm_source`, `utm_medium` and `utm_campaign`.
- Anything that follows a person from one site to another.

## Consent

A7s does not show a consent banner. Whether your site has to ask its visitors for consent depends on the laws that apply to it and on the other tools it uses. This page and our [privacy policy](/privacy) describe exactly what A7s stores, so that you can decide; with cookieless mode the script stores nothing in the browser at all.

## Where the data is

Statistics are stored on servers in the United States.
