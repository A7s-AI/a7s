---
title: Simple Analytics
description: A prompt that moves a site from Simple Analytics to A7s, including `sa_event` and auto-events.
---

## Importar histórico via CSV

Exporte seus CSVs diários e envie diretamente em **Configurações do site → `#import-history`**. O A7s reconhece colunas, delimitadores `,`/`;` e nomes de países automaticamente com proteção de data de corte e deduplicação linha por linha (somente anexação).

Simple Analytics loads `latest.js` (and optionally `auto-events.js`) and sends custom events through `window.sa_event(name, metadata)`.

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` script tag | A7s script tag |
| `auto-events.js` (outbound / downloads) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

Prefere não guardar nada no navegador? Veja [opções de privacidade](/pt/docs/privacy-options). Veja também [A7s vs Simple Analytics](/pt/vs/simple-analytics).

## O prompt

```text
My A7s site key is SITE_KEY. Move this project's analytics from Simple Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Simple Analytics script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every window.sa_event?.(name, metadata) call, add window.a7s?.(name, metadata).
- On links/buttons carrying data-sa-link-event="name", also add data-a7s-event="name".
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove Simple Analytics latest.js / auto-events.js scripts, every sa_event() call, data-sa-* attributes, and noscript pixel tags.
```
