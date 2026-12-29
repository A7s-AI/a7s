---
title: Ahrefs Web Analytics
description: Guide et prompt en deux étapes pour migrer de Ahrefs Web Analytics vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Ahrefs Web Analytics et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Ahrefs Web Analytics loads `analytics.js` from `analytics.ahrefs.com` (`2.81 KB` gzip measured) with a `data-key` attribute and `window.AhrefsAnalytics.sendEvent(name, props)`.

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | `a7s-privacy.js` (`data-site`) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| No payment attribution | A7s native Stripe / Creem / Waffo revenue webhooks + 46 MCP tools |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Ahrefs Web Analytics](/fr/vs/ahrefs-web-analytics).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Ahrefs Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet alongside `analytics.ahrefs.com/analytics.js` without deleting Ahrefs yet.
- Mirror every `AhrefsAnalytics.sendEvent(name, props)` call to `window.a7s?.(name, props)`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `analytics.ahrefs.com/analytics.js`, `data-key`, and any `AhrefsAnalytics.*` calls.
```
