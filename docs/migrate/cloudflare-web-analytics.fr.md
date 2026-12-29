---
title: Cloudflare Web Analytics
description: Remplacez le beacon de Cloudflare par A7s, et comptez les robots d’exploration IA en périphérie du réseau.
---

Cloudflare Web Analytics repose sur un script de mesure, le beacon `static.cloudflareinsights.com/beacon.min.js`, avec un jeton `data-cf-beacon`. Pour les sites placés derrière le proxy de Cloudflare, il peut aussi être injecté automatiquement ; dans ce cas, rien n’en figure dans votre code. Il n’a pas d’événements personnalisés : il n’y a donc rien à reprendre.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| le script beacon | la balise script A7s |
| injection automatique pour les sites derrière le proxy | rien à injecter : ajoutez la balise, puis désactivez l’injection dans Cloudflare au moment de basculer |
| pages vues | pages vues, applications monopages comprises |

Les chiffres de trafic que Cloudflare donne pour une zone comptent toutes les requêtes : humains, robots d’exploration et fichiers statiques confondus. A7s compte les humains avec le script et l’IA avec la [collecte côté serveur](/fr/docs/server-side). Si votre site passe par Cloudflare, l’exemple de Worker de cette page signale les robots d’exploration IA directement en périphérie du réseau.

Le beacon ne conserve rien dans le navigateur. A7s conserve par défaut un identifiant aléatoire ; si vous voulez garder ce fonctionnement, utilisez le [mode sans cookie](/fr/docs/privacy-options).

## Le prompt

```text
Ma clé de site A7s est SITE_KEY. Faites passer la mesure d'audience de ce projet de Cloudflare Web Analytics à A7s, en deux étapes. Faites l'étape 1 maintenant, puis arrêtez-vous.

Étape 1, en parallèle :
- Ajoutez ces deux lignes, dans cet ordre, dans le <head> de chaque page, une seule fois :
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
  Le script compte les pages vues tout seul, changements de route compris. N'ajoutez aucun appel de page vue.
- Laissez en place toute balise beacon.min.js existante. S'il n'y en a aucune dans le code, dites-le-moi : Cloudflare l'injecte probablement, et je vérifierai dans le tableau de bord.
- À la fin, listez les fichiers que vous avez modifiés.

Étape 2, seulement quand je le demande : supprimez la balise beacon.min.js et son jeton. Rappelez-moi de désactiver l'injection automatique dans le tableau de bord Cloudflare si elle était active.
```
