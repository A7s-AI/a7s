---
title: Umami
description: Un prompt qui fait passer un site d’Umami à A7s, événements et revenus compris.
---

## Importer l’historique Umami (CSV brut découpé en 8 tables ou CSV résumé)

Déposez votre CSV brut `website_event` Umami (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) directement dans **Paramètres du site → `#import-history`** — A7s le découpe automatiquement dans le navigateur en jusqu’à **8 tables journalières** avec déduplication ligne par ligne en mode ajout uniquement.

Umami est chargé par un script servi depuis Umami Cloud ou depuis votre propre serveur, avec un attribut `data-website-id`. Les événements sont envoyés avec `umami.track('name', data)`, ou par des attributs `data-umami-event` sur les liens et les boutons. Les revenus sont un événement qui porte `revenue` et `currency` dans ses données.

| Umami | A7s |
| --- | --- |
| le script Umami | la balise script A7s |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` avec `data-umami-event-plan="pro"` | un gestionnaire de clic qui appelle `a7s('signup', { plan: 'pro' })` |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, avec votre identifiant de commande |
| `umami.identify(…)` | rien : A7s n’identifie pas les personnes |

Umami ne conserve rien dans le navigateur. A7s conserve par défaut un identifiant aléatoire ; si vous voulez garder ce fonctionnement, utilisez le [mode sans cookie](/fr/docs/privacy-options).

## Le prompt

```text
Ma clé de site A7s est SITE_KEY. Faites passer la mesure d'audience de ce projet d'Umami à A7s, en deux étapes. Faites l'étape 1 maintenant, puis arrêtez-vous.

Étape 1, en parallèle :
- Ajoutez ces deux lignes, dans cet ordre, dans le <head> de chaque page, une seule fois, à côté du script Umami :
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
  Le script compte les pages vues tout seul, changements de route compris. N'ajoutez aucun appel de page vue.
- À côté de chaque appel umami.track(name, data), ajoutez window.a7s?.(name, data) avec les mêmes données (chaînes, nombres ou booléens), 16 au plus. Laissez les appels Umami en place.
- Pour les éléments qui portent des attributs data-umami-event, ajoutez un gestionnaire de clic qui appelle window.a7s?.(name, props), en prenant props dans les attributs data-umami-event-*.
- Là où Umami reçoit revenue et currency, ajoutez window.a7s?.('revenue', { amount, currency, orderId }) avec l'identifiant de commande que connaît le code environnant. S'il n'y en a pas, dites-le-moi au lieu d'en inventer un.
- Ne transmettez à A7s ni les données d'umami.identify(), ni adresses e-mail, ni noms.
- À la fin, listez chaque événement que vous avez repris et chaque événement que vous n'avez pas pu reprendre.

Étape 2, seulement quand je le demande : supprimez le script Umami, tous les appels umami.* et tous les attributs data-umami-*, ainsi que les variables d'environnement associées.
```
