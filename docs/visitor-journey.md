---
title: Visitor journey
description: Open one anonymous visitor's sessions to see when they arrived, where from, the pages they read, where they entered and left, and how long the visit lasted.
---

The **visitor journey** shows one anonymous visitor at a time: each of their sessions, the pages and events in order, and any payments credited to them. Use it to check a single visit behind a number, such as a sale, a drop-off in a funnel, or someone on the site right now.

## Open it

The journey opens from a person, not from a list. You need to be signed in as a member of the workspace.

- **Real time**: choose **Real time** in the date picker. In the live stream at the bottom of the card, click a row with a person. Rows of AI crawlers and agents do not open a journey.
- **Revenue**: in the revenue panel, click the person icon at the end of an order that is credited to a visitor.
- **Funnels**: in a funnel's diagnosis, click one of the example visitors who dropped off.

There is no list of all visitors or sessions.

## What it shows

At the top:

- country and city, browser, operating system and device type;
- the source of their first and of their latest visit;
- the number of sessions, pageviews and custom events, and the revenue credited to the visitor if you can see revenue.

For each session, newest first:

- **Start**: the date and time the session began.
- **Duration**: the time from the first to the last page or event of the session. When nothing in the session can be timed, such as a single page with no other event, it shows **—**: the time spent on the last page of a visit is not measured. If the tag has `data-scroll-depth`, the session also shows the active time those pages reported.
- **Entry → exit**: the path of the first and the last page viewed in the session.
- **Referrer**: the site the visitor came from, as it was received. The default tag (`a7s-privacy.js`) sends only the referring site's origin, such as `www.google.com`, never the page on it. A session without a referrer shows **—**.
- The pages, custom events and payments of the session in order, each with its time.

All times are shown in the site's timezone, which the journey names at the top. Change it in the site settings.

The journey looks back 30 days on the Free plan, 365 days on Indie and 90 days on Pro, and lists the visitor's latest 250 events in that period. When a visitor has more, the journey says so. Older events are left out, but entry and exit pages, durations and totals still cover each whole session. When events are truncated, the first source shown at the top is based on the earliest listed event (or order).

## What it does not show

- **No IP address.** A7s does not store visitors' IP addresses.
- **No full user agent.** Only the browser, operating system and device type read from it.
- **No names, email addresses or account IDs of its own.** A visitor is a random ID kept in their browser, shown as a short code such as `#3F2A1`. The same browser has unrelated IDs on two different sites. Paths and custom event properties are shown as your site sends them, so keep personal data out of them; [Privacy options](/docs/privacy-options) explains how to mask paths.
- **No query strings.** Pages are stored as paths.
- **Not for guests.** Public dashboards and share links show no visitor-level data, and the live stream there does not open a journey.

On sites in [cookieless mode](/docs/privacy-options), the visitor ID changes every day, so a journey covers at most one day.

## Bots and AI

The journey includes only visits counted as people. Recognized bots and AI crawlers are not part of it, as they are not part of the **Visitors** and **Pageviews** numbers.
