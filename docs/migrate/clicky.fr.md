---
title: Clicky Web Analytics
description: Guide et prompt en deux étapes pour migrer de Clicky Web Analytics vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Clicky Web Analytics et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Clicky loads legacy scripts from `static.getclicky.com` and logs custom goals via `clicky.goal(id, revenue)` and `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | `a7s-privacy.js` (`data-site`) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Clicky Web Analytics](/fr/vs/clicky).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Clicky Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror `clicky.log(href, title, 'click'|'download'|'outbound')` to `window.a7s?.(title || href)`.
- For `clicky.goal(name, revenue)`, mirror to `window.a7s?.('revenue', { amount: revenue, currency, orderId })` when it is a real payment (never invent an orderId).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `static.getclicky.com` scripts, `clicky_site_ids`, noscript tracking pixels, and all `clicky.*()` calls.
```
