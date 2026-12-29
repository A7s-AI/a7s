---
title: Seline
description: Guide et prompt en deux étapes pour migrer de Seline vers A7s avec événements, robots IA et attribution de revenus.
---

## Importer l’historique et migrer

Exportez vos CSV quotidiens depuis Seline et importez-les dans **Paramètres du site → `#import-history`**. A7s détecte automatiquement les colonnes, protège la date de bascule et ignore les entrées existantes ligne par ligne (ajout uniquement).

Seline loads `seline.js` from `cdn.seline.com` (`1.88 KB` gzip measured) and tracks events via `seline.track(name, data)` and `data-sln-event`.

| Seline | A7s |
| --- | --- |
| Seline script (`cdn.seline.com/seline.js`, `data-token`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (PII) | Skip PII — connect Stripe/Creem/Waffo webhooks natively in A7s |

Besoin de zéro stockage navigateur ? Voir les [options de confidentialité](/fr/docs/privacy-options) et le comparatif complet [A7s vs Seline](/fr/vs/seline).

## Le prompt pour votre agent

```text
My A7s site key is SITE_KEY. Move this project's analytics from Seline to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `seline.track(name, props)` call to `window.a7s?.(name, props)` (strip any email/name PII from props).
- Beside `data-sln-event` attributes, add `data-a7s-event`.
- Do NOT mirror `seline.setUser()` with emails or personal data — A7s stays cookieless and attributes revenue natively via Stripe/Creem/Waffo webhooks.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `cdn.seline.com/seline.js`, `@seline-analytics/web` imports, `seline.*()` calls, and `data-sln-*` attributes.
```
