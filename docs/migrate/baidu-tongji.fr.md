---
title: Baidu Tongji
description: A prompt that moves a site from Baidu Tongji (`hm.js`) to A7s, mapping `_hmt.push` events.
---

Baidu Tongji loads `hm.baidu.com/hm.js` and pushes events onto `window._hmt`. A7s tracks SPA routes natively and detects both Chinese and global AI assistants (DeepSeek, Doubao, Kimi, Qwen, Yuanbao, ChatGPT, Claude, Perplexity).

| Baidu Tongji | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | A7s script tag |
| `_hmt.push(['_trackPageview', url])` | Automatic (including SPA routes) |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

Aucun stockage navigateur souhaité ? Voir les [options de confidentialité](/fr/docs/privacy-options). Voir aussi le comparatif [A7s vs Baidu Tongji](/fr/vs/baidu-tongji).

## Le prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Baidu Tongji to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Baidu Tongji script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every _hmt.push(['_trackEvent', category, action, optLabel, optValue]), add window.a7s?.(action || category, { category, label: optLabel, value: optValue }).
- Skip _trackPageview calls because A7s counts SPA route changes automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the hm.baidu.com/hm.js snippet, _hmt array setup, every _hmt.push() call, and any Baidu site id env vars.
```
