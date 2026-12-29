---
title: DataFast
description: A prompt that moves a site from DataFast to A7s, keeping goal events and server-side revenue attribution.
---

DataFast loads `script.js` from `datafa.st`, tracks goals via `window.datafast(name, params)` or `data-fast-goal` attributes, and links payments through the `datafast_visitor_id` cookie.

| DataFast | A7s |
| --- | --- |
| DataFast script tag | A7s script tag |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| `datafast_visitor_id` checkout metadata | `a7s('visitor')` + `POST /api/collect` revenue |

Aucun stockage navigateur souhaité ? Voir les [options de confidentialité](/fr/docs/privacy-options). Voir aussi le comparatif [A7s vs DataFast](/fr/vs/datafast).

## Le prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from DataFast to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the DataFast script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every window.datafast?.(name, params) call, add window.a7s?.(name, params). Leave DataFast calls intact.
- On HTML elements with data-fast-goal="name", also add data-a7s-event="name".
- Where checkout metadata attaches datafast_visitor_id, also pass window.a7s?.('visitor') so the payment webhook can forward revenue (amount, currency, orderId) to https://a7s.ai/api/collect with A7S_SECRET_KEY from env.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the DataFast script tag, every window.datafast() call, data-fast-goal-* attributes, and datafast_visitor_id metadata.
```
