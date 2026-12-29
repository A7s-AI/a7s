---
title: PostHog
description: Un prompt qui fait passer la mesure d’audience d’un site de PostHog à A7s.
---

PostHog est chargé avec `posthog-js` ou son extrait, et démarré avec `posthog.init('phc_…', { … })`. Il enregistre les pages vues et, avec l’autocapture, les clics et les modifications de formulaires ; vos propres événements passent par `posthog.capture(name, properties)`.

PostHog fait aussi de l’analyse produit, du replay de sessions, des feature flags et des expérimentations, ce que ne fait pas A7s. Si vous utilisez l’une de ces fonctions, gardez PostHog pour cela et ne déplacez que la mesure d’audience : pages vues, sources et événements clés.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | la balise script A7s |
| `$pageview`, capturé automatiquement | pages vues, envoyées automatiquement, applications monopages comprises |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| autocapture des clics et des saisies | rien d’automatique ; ajoutez un appel `a7s()` là où vous en avez besoin |
| `posthog.identify(…)`, groupes, propriétés de personne | rien : A7s n’identifie pas les personnes |
| `capture()` depuis une bibliothèque serveur | pas d’équivalent côté serveur : envoyez l’événement depuis la page que la personne voit ensuite |
| un événement d’achat avec un montant | `a7s('revenue', { amount, currency, orderId })` |

## Le prompt

```text
Ma clé de site A7s est SITE_KEY. Ajoutez A7s à côté de PostHog dans ce projet, pour la mesure d'audience. Faites l'étape 1 maintenant, puis arrêtez-vous.

Étape 1, en parallèle :
- Ajoutez ces deux lignes, dans cet ordre, dans le <head> de chaque page, une seule fois :
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
  Le script compte les pages vues tout seul, changements de route compris. N'ajoutez aucun appel de page vue.
- À côté de chaque appel posthog.capture(name, properties) côté navigateur qui correspond à un événement clé (inscription, achat, passage à une offre supérieure, etc.), ajoutez window.a7s?.(name, props) avec 16 de ses propriétés au plus (chaînes, nombres ou booléens). Ignorez les événements qui ne servent qu'à l'analyse produit, et laissez en place tous les appels PostHog.
- Pour les achats, ajoutez window.a7s?.('revenue', { amount, currency, orderId }) avec le montant réel en unités de la devise et l'identifiant de commande.
- Ne transmettez à A7s ni données d'identify(), ni propriétés de personne, ni adresses e-mail, ni noms.
- À la fin, listez chaque événement que vous avez repris et chaque événement que vous avez ignoré.

Étape 2, seulement quand je le demande : supprimez la capture des pages vues de PostHog (capture_pageview) si je garde PostHog pour autre chose, ou supprimez complètement PostHog sinon.
```
