---
title: Comparing with other tools
description: Why A7s, Plausible, Jetpack Stats, WP Statistics and Google Analytics show different numbers for the same site, and how to check where a difference comes from.
---

Two analytics tools on the same site rarely agree. Each decides differently what counts as a visit, whose visits to leave out, what a visitor is and which day an event belongs to. This page lists the differences we know of between A7s and Plausible, Google Analytics and tools often installed beside it on WordPress sites, and how to check which ones apply to you.

## What A7s counts

- **Visitors** and **Pageviews** count only visits A7s classifies as people. Recognized bots and AI crawlers are left out. The dashboard opens on the **Humans** view; the **All** view adds AI visits.
- An **event** count (for example `metric=events` in the [API](/docs/api)) can be higher than pageviews: it also includes custom events and the engagement beacons the tag sends when `data-scroll-depth` is on.

When you compare, compare pageviews with pageviews, and make sure you are looking at the Humans view.

## Your own visits and those of your team

This is the most common source of a difference on WordPress sites. **A7s does not know whether someone is logged in to WordPress.** When you or your team browse the site while logged in, or open a preview of a post, A7s counts those pageviews like any other.

A7s also has no site-level setting to exclude IP addresses or logged-in users: by design it does not store visitor IP addresses and cannot see who is signed in to your site.

WordPress statistics plugins usually leave them out by default:

- **Jetpack Stats** does not count logged-in users unless you choose roles to count, and does not count post previews.
- **WP Statistics** does not count administrators, the login page or feeds.

To keep your own visits out of A7s, use one of these:

- **Ignore a browser.** Open your site, then the browser's console, and run `localStorage.setItem('a7s_ignore', 'true')`. That browser sends nothing for the site from then on. Repeat it in each browser and device you use. See [Your own visits](/docs/script).
- **On WordPress, use the tested snippet.** The [WordPress guide](/docs/wordpress) has a snippet to copy that prints the A7s tag only for visitors who are not logged in, and leaves out previews and feeds. It explains where to put it, why to remove the tag you added before, and how it works with page caching.
- **Cancel events in the browser.** The default tag (`a7s-privacy.js`) can call a function of yours before it sends each event, set with `data-before-send` ([Privacy options](/docs/privacy-options)). Returning `null` cancels the event. The function must exist for every visitor: if it is missing, the tag sends nothing at all. Define it on every page so that it returns the event for visitors and `null` for people who are logged in.

A7s also ignores pages on `localhost` and `127.0.0.1` and files opened from disk, and drops events for hostnames that are neither the site's domain, one of its subdomains, nor one of its aliases. `a7s_ignore` applies to one address only: set it separately on `www`, on a staging subdomain and on every other address you browse.

## What the other tool may miss

Some visits reach A7s but never reach the other tool:

- **Content blockers.** The EasyPrivacy filter list, used by many content blockers, blocks the requests of Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) and the reporting paths of WP Statistics. At the time of writing it does not block A7s. Visitors with such a blocker are counted by A7s only.
- **Background tabs.** The Jetpack Stats script waits until a tab is visible before it reports a view. A7s reports a pageview when the page loads, including in a tab opened in the background. It waits only while a page is being prerendered and not yet shown.
- **Single-page apps.** A7s counts a pageview whenever the path changes through the browser's history (`pushState`, `replaceState`, back and forward). A tool that counts only full page loads counts fewer.
- **Consent.** Some tools wait for consent from a cookie banner or the WP Consent API before counting. A7s has no consent step of its own. If your site asks for consent, decide whether to load A7s before or after it.

## A visitor means something different in each tool

- **A7s** recognizes a returning visitor by a random ID kept in the browser's local storage. It lasts until the visitor clears it. In [cookieless mode](/docs/privacy-options) the ID changes every day.
- **WP Statistics** by default identifies a visitor by a hash of the site's local date, the IP address (shortened for anonymity) and the user agent. The same person on another day is another visitor, and people who share a shortened address and the same browser can count as one.
- **Jetpack Stats** does not publish how it identifies visitors.

For a range of several days, A7s counts each visitor once in the whole range, as long as the browser keeps its ID. In cookieless mode the ID changes every day, and imported daily totals count visitors per day. A tool that identifies visitors per day can count someone who came on three days three times.

So **visitor counts cannot be compared directly between these tools. Pageviews can.**

## Dates, timezones and young sites

- A7s assigns each event to a day in the **site's timezone** (site settings). WordPress plugins use the timezone set in WordPress. If the two differ, or the date ranges differ, daily numbers shift from one day to the next.
- On a site that is a day or two old, **Last 7 days** and **Last 30 days** contain the same data, and a few visits change any percentage. Wait for three to seven full days in the site's timezone before comparing.
- Some tools show new data with a delay. Jetpack notes in its documentation that its stats are not updated instantly, so today's numbers can be lower there for a while.

## Plausible

Plausible and A7s recognize visitors in different ways, so their visitor counts answer different questions. On a single day the difference can easily exceed 10%, and it usually grows with the number of days you look at.

- **How a visitor is recognized.** Plausible uses [a hash of a daily salt, the site's domain, the IP address and the user agent](https://plausible.io/data-policy). The salt is replaced and deleted every 24 hours. A7s uses the random ID described above and counts each browser once in the whole range.
- **Why Plausible can show more visitors.** Someone who changes networks during the day, for example from Wi-Fi to mobile data, counts again. So does someone who [comes back on another day](https://plausible.io/docs/metrics-definitions): over 7 or 30 days, a daily reader counts once for each day.
- **Why Plausible can show fewer.** Several people who share an IP address and use the same browser version count as one.
- **Content blockers.** EasyPrivacy and AdGuard's tracking protection list block third-party requests to `plausible.io`. Visitors with such a blocker may be counted by A7s only. That rule does not cover a self-hosted Plausible on your own domain, but both lists also have rules for some other addresses, such as many that begin with `plausible.`.
- **Bots.** Each tool recognizes bots in its own way. A self-hosted Plausible knows only the crawlers listed in the version you run, so an older version can count newer crawlers as visitors.

Compare **pageviews with pageviews**, and custom events by the number of times each name was recorded. Visits, bounce rate and visit duration also depend on how a visitor is recognized, so they need not match. In [cookieless mode](/docs/privacy-options) the A7s ID changes every day, which is closer to how Plausible counts.

## Google Analytics

The same questions apply to Google Analytics: check whether it waits for consent, whether content blockers stop it on your audience, which timezone the property uses, and whether you compare its views with A7s pageviews. GA4 also has its own definition of users and sessions.

## Check it yourself

1. Pick **one full day** that has ended, and set A7s and the other tool to the **same timezone and the same dates**.
2. Compare **pageviews with pageviews**, in the A7s **Humans** view. Leave visitor counts aside.
3. Note which of your browsers are logged in to WordPress, and whether the other tool leaves out logged-in users or administrators.
4. Open a **private window** without any content blocker, not logged in. Visit three pages. Check how many pageviews each tool records, in A7s under **Real time** — click the visit in the live stream to open its [Visitor journey](/docs/visitor-journey) and verify the entry page, exit page and duration.
5. Repeat with a content blocker on, and with a tab opened in the background.
6. If the gap looks like a spike of single-page Direct visits or suspected automation, check [Traffic quality](/docs/traffic-quality) to separate visits with trusted browser input from suspected automated traffic.
7. If you ask us about a difference, tell us which tool, which metric, which dates and timezone, and which exclusion settings the other tool has. Write to [support@a7s.ai](mailto:support@a7s.ai).
