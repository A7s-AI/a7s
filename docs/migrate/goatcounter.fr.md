---
title: GoatCounter
description: Guide et prompt en deux étapes pour migrer de GoatCounter vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis GoatCounter et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

GoatCounter loads `count.js` from `gc.zgo.at` (`3.25 KB` gzip measured) and tracks custom events via `window.goatcounter.count({ path, event: true })`.

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | `a7s-privacy.js` (`data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (pageview) | Automatic on page load & History API route changes |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs GoatCounter](/fr/vs/goatcounter).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from GoatCounter to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `goatcounter.count({ path, title, event: true })` event call to `window.a7s?.(path || title)`.
- Skip plain pageview `goatcounter.count()` calls — A7s tracks SPA routes automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `gc.zgo.at/count.js`, `data-goatcounter`, and all `window.goatcounter.*` calls.
```
