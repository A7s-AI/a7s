---
title: Google Analytics 4
description: Un prompt qui fait passer un site de GA4 à A7s, événements et achats compris.
---

## Importer l’historique GA4 en un clic (OAuth ou CSV)

Ouvrez **Paramètres du site → `#ga4-import`**, connectez Google Analytics 4 via OAuth en lecture seule (`analytics.readonly`, ainsi que `openid` et `email` uniquement pour identifier et afficher le compte Google connecté — sans aucun droit d’écriture ni de gestion GA4) et importez jusqu’à **2 ans** d’historique journalier avec date de bascule automatique. L’import de fichiers CSV GA4 est également pris en charge dans `#import-history`.

GA4 est chargé par l’extrait `gtag.js` (`googletagmanager.com/gtag/js?id=G-…`) ou via Google Tag Manager. Les événements sont envoyés avec `gtag('event', …)`, et les achats sont l’événement `purchase`, avec `value`, `currency` et `transaction_id`.

| GA4 | A7s |
| --- | --- |
| l’extrait `gtag.js` | la balise script A7s |
| pages vues, envoyées automatiquement | pages vues, envoyées automatiquement, applications monopages comprises |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID et propriétés utilisateur | rien : A7s n’identifie pas les personnes |
| mesure améliorée (défilements, clics sortants, téléchargements) | rien d’automatique ; ajoutez un appel `a7s()` là où vous en avez besoin |

## Le prompt

```text
Ma clé de site A7s est SITE_KEY. Faites passer la mesure d'audience de ce projet de Google Analytics 4 à A7s, en deux étapes. Faites l'étape 1 maintenant, puis arrêtez-vous.

Étape 1, en parallèle :
- Ajoutez ces deux lignes, dans cet ordre, dans le <head> de chaque page, une seule fois, à côté du code GA4 existant :
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
  Le script compte les pages vues tout seul, changements de route compris. N'ajoutez aucun appel de page vue.
- À côté de chaque appel gtag('event', name, params), ajoutez window.a7s?.(name, props), où props reprend les mêmes paramètres (chaînes, nombres ou booléens), 16 au plus. Laissez les appels gtag en place.
- À côté de gtag('event', 'purchase', ...), ajoutez window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }).
- Ne transmettez à A7s ni user_id, ni adresses e-mail, ni noms, ni autres données personnelles.
- Si GA4 passe par Google Tag Manager, ne modifiez pas le conteneur. Indiquez-moi plutôt quelles balises et quels déclencheurs je dois examiner.
- À la fin, listez chaque événement que vous avez repris et chaque événement que vous n'avez pas pu reprendre.

Étape 2, seulement quand je le demande : supprimez gtag.js, l'ID de mesure GA4, tous les appels gtag(), ainsi que les paquets et les variables d'environnement propres à GA4.
```

## Après la bascule

Les réglages qui se trouvent dans l’interface de Google, comme les événements clés, les audiences ou l’association avec Google Ads, n’ont pas d’équivalent dans votre code : l’agent ne peut pas les reprendre. Si Google Tag Manager ne servait qu’à GA4, supprimez aussi son extrait à l’étape 2.

## Import historique GA4 en 1 clic (OAuth) & événements automatiques

Ouvrez **Paramètres → Intégrations**, connectez **Google Analytics 4** en lecture seule via OAuth et importez votre historique quotidien avec protection anti-doublon. `a7s-privacy.js` prend aussi en charge `data-outbound-links`, `data-file-downloads`, `data-scroll-depth` et `data-form-submissions`.
