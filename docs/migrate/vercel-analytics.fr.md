---
title: Vercel Web Analytics
description: Un prompt qui fait passer un site de Vercel Web Analytics à A7s.
---

Vercel Web Analytics provient du paquet `@vercel/analytics` : un composant `<Analytics />` dans la mise en page racine, et `track(name, properties)` pour les événements personnalisés, dans le navigateur ou sur le serveur.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` de `@vercel/analytics` | la balise script A7s dans la mise en page racine |
| `track('Signup', { plan: 'pro' })` dans le navigateur | `a7s('Signup', { plan: 'pro' })` |
| `track()` de `@vercel/analytics/server` | pas d’équivalent côté serveur : envoyez l’événement depuis la page que la personne voit ensuite |
| `beforeSend` pour masquer des pages | la balise uniquement sur les pages que vous voulez compter |

Speed Insights (`@vercel/speed-insights`) mesure les performances, ce que ne fait pas A7s ; gardez-le si vous l’utilisez.

Vercel Web Analytics ne conserve rien dans le navigateur. A7s conserve par défaut un identifiant aléatoire ; si vous voulez garder ce fonctionnement, utilisez le [mode sans cookie](/fr/docs/privacy-options).

Si le site tourne sur Vercel, l’exemple Next.js de [Collecte côté serveur](/fr/docs/server-side) signale les robots d’exploration IA qui n’exécutent jamais JavaScript.

## Le prompt

```text
Ma clé de site A7s est SITE_KEY. Faites passer la mesure d'audience de ce projet de Vercel Web Analytics à A7s, en deux étapes. Faites l'étape 1 maintenant, puis arrêtez-vous.

Étape 1, en parallèle :
- Ajoutez ces deux lignes, dans cet ordre, dans le <head> de la mise en page racine, une seule fois, à côté de <Analytics /> :
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
  Le script compte les pages vues tout seul, changements de route compris. N'ajoutez aucun appel de page vue.
- À côté de chaque appel track(name, properties) de @vercel/analytics côté navigateur, ajoutez window.a7s?.(name, properties) avec les mêmes propriétés. Laissez les appels en place.
- Pour les appels track() de @vercel/analytics/server, trouvez la page que la personne voit après cette action et proposez-y un appel a7s(). N'ajoutez pas d'appels côté serveur.
- N'envoyez à A7s ni adresses e-mail, ni noms, ni identifiants d'utilisateur.
- Ne touchez pas à @vercel/speed-insights.
- À la fin, listez chaque événement que vous avez repris et chaque événement que vous n'avez pas pu reprendre.

Étape 2, seulement quand je le demande : supprimez <Analytics />, tous les appels track() et le paquet @vercel/analytics.
```
