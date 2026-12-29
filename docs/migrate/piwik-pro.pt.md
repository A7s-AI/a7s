---
title: Piwik PRO
description: Guia e prompt em duas etapas para migrar do Piwik PRO para o A7s com eventos, crawlers de IA e atribuição de receita.
---

## Importar dados históricos e migração

Exporte os CSVs diários do Piwik PRO e envie diretamente em **Configurações do site → `#import-history`**. O A7s reconhece colunas automaticamente, protege a data de corte e ignora entradas existentes linha por linha (somente anexação).

Piwik PRO loads Tag Manager + Consent Manager + Analytics containers from `*.containers.piwik.pro` and tracks events via `_paq.push(['trackEvent', ...])`.

| Piwik PRO | A7s |
| --- | --- |
| Piwik PRO container + Consent Manager (`18–35 KB+`) | `a7s-privacy.js` (`data-site`) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Automatic on page load & History API route changes |
| Action-metered CMP banner loads | Eliminated completely with cookieless A7s |

Precisa de zero armazenamento no navegador? Veja [opções de privacidade](/pt/docs/privacy-options) e o comparativo completo [A7s vs Piwik PRO](/pt/vs/piwik-pro).

## Prompt para o agente

```text
My A7s site key is SITE_KEY. Move this project's analytics from Piwik PRO to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet beside the Piwik PRO container without removing Piwik PRO yet.
- Mirror every `_paq.push(['trackEvent', category, action, name])` call to `window.a7s?.(action, { category, label: name })`.
- Skip `trackPageView` and `setUserId` (no PII).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `*.containers.piwik.pro` tags, Piwik PRO Consent Manager scripts, and all `_paq.push()` calls.
```
