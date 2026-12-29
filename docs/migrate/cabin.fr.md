---
title: Cabin Analytics
description: Guide et prompt en deux étapes pour migrer de Cabin Analytics vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Cabin Analytics et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Cabin loads `hello.js` from `scripts.withcabin.com` (`1.93 KB` gzip measured) and tracks events via `cabin.event(name)`.

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | `a7s-privacy.js` (`data-site`) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Basic hits only | A7s adds 25+ AI crawlers, Stripe/Creem/Waffo revenue & 46 MCP tools |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Cabin Analytics](/fr/vs/cabin).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Cabin Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `window.cabin?.event(name)` call to `window.a7s?.(name)`.
- No manual pageview calls needed — A7s tracks SPA transitions automatically.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `scripts.withcabin.com/hello.js` and all `cabin.event()` calls.
```
