---
title: Traffic quality
description: Investigate a Direct traffic spike. Compare visits with trusted browser input, quiet visits and suspected automation without losing the landing page.
---

A Direct traffic spike can look like a successful launch. Before crediting a campaign, check which visits included a click, a keystroke or another browser input. **Traffic quality** lets you select those visits and see them from the landing page, including pages viewed before the first interaction.

## Why a headless browser can appear as a visitor

[Plausible](https://plausible.io/docs/bot-traffic-filtering) checks for browser automation, known bot identifiers, data center networks and unusual traffic patterns. [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) filters known bots and documents spikes from scripts that look like ordinary browsers. **If disguised automation passes those checks, Plausible and GA4 can count it alongside people.** The default A7s Humans view can also include such visits. A7s adds a way to compare their behavior without discarding the original traffic.

In [community report #6](https://github.com/A7s-AI/a7s/issues/6), a site owner saw 2,134 visitors in A7s and 675 in a self-hosted Plausible installation on the same day. The owner had added a custom interaction requirement before loading Plausible. The 1,459 difference includes different counting rules. It cannot tell us how many bots visited or how default Plausible would compare.

![The owner’s reported counts differed by 1,398 for Direct, 76 for Google and two for Bing](./media/traffic-quality-sources-en.svg)

[Read the investigation and the site owner’s plan for a seven-day comparison](https://a7s.ai/blog/traffic-quality-headless-browsers).

## Enable it

In the site’s installation or settings page, open **Tracking options** and select **Traffic quality**.

To enable traffic quality, use `a7s-quality-privacy.js` in place of `a7s-privacy.js`. In compatible mode, use `a7s-quality.js` in place of `a7s.js`. Keep the site key, attributes, queue and consent controls. Deploy the matching proxy route if needed. Load only one tracker.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

The automatic pageview does not wait for input. Switch back to the corresponding script without quality signals to stop collecting them. Existing evidence expires with raw data. [URL privacy](/docs/privacy-options)

## Read the report

Choose **Humans** or **All** on your dashboard, select a date range within raw event retention, then open **Traffic quality** under the chart. Select a group to filter the dashboard. Select it again to remove the filter. The percentages use visits. A returning visitor can belong to several groups across different visits, so adding visitor counts can double-count people.

In this dashboard of 100 simulated visits, 62 had trusted input. That’s 62% of the total. Five visits were unmeasured, so the interaction rate above the groups uses 95 visits as the denominator. Dividing 62 by 95 gives 65.3%.

![Traffic quality dashboard showing 62 trusted, 22 quiet, 11 suspected and five unmeasured visits in a simulation](./media/traffic-quality-sessions-en.png)

| Group | What it means |
| --- | --- |
| Trusted interaction · `trusted` | At least one measured page recorded qualifying browser input. |
| No input observed · `quiet` | All pages were measured, no input was observed and the visit did not meet the review criteria. This can include someone reading quietly, a missing signal or a visit still in progress. |
| Suspected automation · `suspected` | No input was observed and several unusual signals occurred together. Investigate before excluding anything. |
| Not measured · `unknown` | No qualifying input was observed and at least one page lacked measurement, or there was no pageview. Includes older standard tags. Imported totals have no session history to filter. |

**Example.** Someone arrives from Google on `/guide`, navigates to `/pricing` and taps the screen. The trusted group retains one visitor, two pageviews and the Google landing page. Sending a custom `verified_human` event instead would change bounce metrics and an event filter would hide the pageviews. Remove that workaround when you switch.

The session ends after 30 minutes of inactivity. The report checks adjacent records around the selected dates and classifies the visit before applying page or source filters. Only rows in the requested range count toward the totals. Other filters keep their normal behavior.

## Visits that arrive in a crowd

Some programs open one page of a site after another, each time as a new visitor, often with Google as the source. Others send many visitors to the same few pages at the same time. The row **Possibly automated visits** at the top of **Traffic quality** counts them. It works with every version of the script and appears once such visits exist. If they are at least 5% of the visitors, a note under the visitor count leads to it.

**Everyone on a different page.** These visits are marked when all of this is true:

- At least 10 desktop visitors from the same search engine, or at least 20 from any other source, arrived within the same ten minutes with the same country and operating system.
- At least 90% of them opened different pages.
- At most 10% of them did anything beyond opening that one page. Those who did are never marked.

**Many on the same few pages.** Many visitors come directly and at the same time, from the same country and with the same operating system, and open the same few pages over and over. They are marked when practically none of them does anything and further signs point to a program. We do not say here which signs and limits these are, so that programs cannot simply avoid them. If such a visitor opened several pages, all of them are marked.

**What “did nothing” means depends on your script.** With traffic quality enabled, A7s would have seen a click, tap, key press or scroll wheel. Without it, A7s only knows which pages were opened and that nobody sent a custom event. People who read one page and left can be among them, so treat the number as a hint.

**The visitor count does not change.** This is a judgement about a crowd, not proof about one visitor, so the original data stays as it is. Marked pageviews are **not billed**, and they do not count toward visitor milestones. Select **Hide these visits** to see the dashboard without them. In the API, use `filter=quality:is_not:batch`. Shared and public dashboards do not show the row.

Marks appear about 45 minutes after a visit and can be withdrawn if the visitor does something later the same day. This is separate from **Suspected automation** below, which looks at single Direct visits. A visit can be in both.

Do you think we marked real people? Write to [support@a7s.ai](mailto:support@a7s.ai) with the site and the date.

## What qualifies

A7s listens for browser-trusted pointer presses, touch starts, wheel and keyboard events. Pointer movement must reach two CSS pixels from the initial position. A scroll event alone does not qualify. A7s checks for exposed automation indicators on pageview and again before recording input. Known agents and recognized bots stay outside the human groups. Browser automation can still generate [trusted events](https://www.w3.org/TR/webdriver2/#actions). Use this to analyze traffic, never to authenticate a person.

A review candidate is a Direct desktop visit with one measured pageview, no trusted input, no ordinary custom event and at least 30 minutes of inactivity. It also needs one of the following.

- A machine-oriented path such as `/robots.txt` or `/sitemap_index.xml`, a reported 404 or 410 on the initial document where available, or a viewport with all four dimensions at zero.
- A cluster of at least ten such visits to at least six distinct deep paths in one UTC hour on the same host, grouped by country, browser version and OS version.

The dashboard and `dim=quality` return one primary reason per suspected visit. If signals overlap, `reviewReasons` uses the first match in this order — `missingPage` (404/410), `machinePath`, `zeroViewport`, then `pathBurst`.

The grouping is provisional. Visits can change groups as new pages and input arrive. Country, OS and low engagement alone do not qualify. Compare **Direct** with search traffic over a week and check entry pages before drawing a conclusion.

## Privacy and usage

The page sends at most one extra input marker per pageview, within 30 minutes. It carries no key contents, pointer coordinates or motion trail. The marker is matched to the original view by a site- and visitor-scoped hash of a random page token. It cannot start or extend a visit, alter the bounce rate, or count as a custom event or pageview. [Cookieless mode](/docs/privacy-options) adds no browser storage. Markers follow raw event retention.

**Billing stays on human pageviews.** Recognized bots do not use that quota. A visit in the suspected group still counts. Only visits marked because they [arrived in a crowd](#visits-that-arrive-in-a-crowd) are left out. Filtering never changes your bill. Payments have no quality bucket, so quality-filtered revenue is unavailable (`null`), while the original attribution is preserved.

## API and MCP

In the [Stats API](/docs/api), use `dim=quality` for the four groups or `filter=quality:is:trusted` to select matching sessions. The exact operators are `is` and `is_not`. Use both `quiet` and `suspected` as repeated `is` filters to see all measured visits without observed input. Supply the site ID used in the dashboard URL and an API key from your own environment.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

With [MCP](/docs/mcp), call `get_breakdown` with `dimension: "quality"`, or use this filter in `get_top_stats`. Replace `SITE_ID` with the dashboard site ID.

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
