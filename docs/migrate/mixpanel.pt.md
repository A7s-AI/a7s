---
title: Mixpanel
description: Guia e prompt em duas etapas para migrar do Mixpanel para o A7s com eventos, crawlers de IA e atribuição de receita.
---

## Importar dados históricos e migração

Exporte os CSVs diários do Mixpanel e envie diretamente em **Configurações do site → `#import-history`**. O A7s reconhece colunas automaticamente, protege a data de corte e ignora entradas existentes linha por linha (somente anexação).

Mixpanel ships a `40.92 KB` gzip (`128.6 KB` raw) browser SDK using `mixpanel.track(name, props)` and `mixpanel.identify()`.

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Automatic on page load & History API route changes |
| `mixpanel.identify()` / `mixpanel.people.set()` | Skip PII — keep A7s GDPR-banner free & use Stripe/Creem/Waffo webhooks |

Precisa de zero armazenamento no navegador? Veja [opções de privacidade](/pt/docs/privacy-options) e o comparativo completo [A7s vs Mixpanel](/pt/vs/mixpanel).

## Prompt para o agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Mixpanel to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror key marketing/conversion `mixpanel.track(name, props)` calls to `window.a7s?.(name, cleanProps)`, stripping all email/name/userId PII.
- Skip `mixpanel.track_pageview()`, `mixpanel.identify()`, and `mixpanel.people.*()`.
- Note whether Mixpanel is still needed inside authenticated product screens before Stage 2 removal.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `mixpanel-browser` / CDN snippet, `mixpanel.init()`, and marketing-site `mixpanel.*()` calls.
```
