---
title: Microsoft Clarity
description: A prompt that installs A7s alongside or instead of Microsoft Clarity, with scroll depth enabled.
---

Microsoft Clarity records DOM sessions and heatmaps via `clarity.ms/tag/…` and custom events via `window.clarity("event", name)`. A7s replaces the heavy recorder for fast day-to-day traffic, AI, and revenue analytics (or runs cleanly beside it).

| Microsoft Clarity | A7s |
| --- | --- |
| Clarity inline tag (`clarity.ms`) | A7s script tag |
| Scroll heatmaps (DOM recording) | `data-scroll-depth` (lightweight % + time) |
| `clarity('event', 'signup')` | `a7s('signup')` |
| `clarity('identify', ...)` | Do not send personal identifiers |

Aucun stockage navigateur souhaité ? Voir les [options de confidentialité](/fr/docs/privacy-options). Voir aussi le comparatif [A7s vs Microsoft Clarity](/fr/vs/microsoft-clarity).

## Le prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Microsoft Clarity to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Microsoft Clarity script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-scroll-depth data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every window.clarity?.('event', name) call, add window.a7s?.(name).
- Do NOT copy clarity('identify', ...) or user emails/names into A7s.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the clarity.ms script snippet, @microsoft/clarity imports, every clarity() call, and Clarity project id env vars.
```
