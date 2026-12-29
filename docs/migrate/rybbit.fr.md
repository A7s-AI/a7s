---
title: Rybbit
description: Guide et prompt en deux étapes pour migrer de Rybbit vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Rybbit et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Rybbit loads `script.js` from `app.rybbit.io/api/script.js` (`11.53 KB` gzip measured) and tracks custom events via `window.rybbit.event(name, props)`.

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | `a7s-privacy.js` (`data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Automatic on History API route changes |
| `window.rybbit.identify(userId)` | Skip PII — keep A7s cookieless & attach Stripe/Creem/Waffo webhooks |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Rybbit](/fr/vs/rybbit).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Rybbit to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `window.rybbit?.event(name, props)` call to `window.a7s?.(name, props)` (strip PII).
- Skip `rybbit.pageview()` (A7s tracks SPA routes automatically) and skip `rybbit.identify()`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `app.rybbit.io/api/script.js` (or self-hosted Rybbit script), `rybbit` calls, and Rybbit site-id env vars.
```
