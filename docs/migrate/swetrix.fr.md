---
title: Swetrix
description: Guide et prompt en deux étapes pour migrer de Swetrix vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Swetrix et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Swetrix loads `swetrix.js` from `swetrix.org` (`6.54 KB` gzip measured) and tracks events via `swetrix.track({ ev, meta })`.

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | `a7s-privacy.js` (`data-site`) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Automatic on page load & SPA routes |
| `swetrix.trackErrors()` | Keep separate dedicated error tracker (e.g. Sentry) if needed |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Swetrix](/fr/vs/swetrix).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Swetrix to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `swetrix.track({ ev, meta })` call to `window.a7s?.(ev, meta)` (exclude PII).
- Skip `swetrix.trackViews()` (A7s tracks pageviews and SPA transitions automatically).
- Note any `swetrix.trackErrors()` usage so I know whether to keep a separate error logger before Stage 2.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `swetrix.org/swetrix.js`, `swetrix` npm package, `swetrix.init()`, and all `swetrix.track*()` calls.
```
