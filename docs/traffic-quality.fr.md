---
title: Qualité du trafic
description: Examinez les pics de trafic direct et comparez les visites avec et sans interaction depuis la page d’entrée.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) vérifie l’automatisation des navigateurs, les robots connus, les réseaux des centres de données et les comportements inhabituels. [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) exclut aussi les robots connus. Une visite automatisée qui imite un navigateur ordinaire et franchit ces contrôles peut apparaître parmi les visiteurs des deux services. La vue par défaut d’A7s peut aussi l’inclure. La qualité du trafic permet de comparer les visites selon les interactions observées.

## Qualité du trafic · a7s-quality.js

Activez la qualité du trafic dans les options de suivi du site. Dans la balise actuelle, remplacez uniquement `a7s.js` par `a7s-quality.js`. Conservez la clé publique, les règles de consentement et les attributs. Chargez un seul script. Pour un proxy interne, déployez le modèle actualisé pour `/js/a7s-quality.js` et conservez `data-api`. La version enrichie pèse moins de 3 Ko avec gzip et la version standard moins de 2 Ko.

```html
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s-quality.js"></script>
```

## Comprendre les critères

Choisissez une période couverte par les données brutes. Sous le graphique, ouvrez Qualité du trafic et sélectionnez un groupe pour voir les visites à partir de la première page. Cliquez à nouveau pour retirer le filtre. Un visiteur peut figurer dans plusieurs groupes. Une action sur la deuxième page conserve la première page et son origine.

Le nombre de visites mesurées figure au-dessus des groupes. Le taux d’interaction se calcule sur ces seules visites. Avec 40 visites avec interaction, 10 sans et 50 sans mesure, cela donne 40 % du total et 80 % des visites mesurées.

| Qualité du trafic | Comprendre les critères |
| --- | --- |
| Interaction de confiance · `trusted` | Au moins une page a reçu une interaction de confiance. |
| Aucune interaction observée · `quiet` | Toutes les pages ont été mesurées. Aucune saisie observée ni suspicion particulière. Une personne peut lire sans agir. |
| Automatisation présumée · `suspected` | Plusieurs indices inhabituels concordent. Vérifiez les pages d’entrée. |
| Non mesuré · `unknown` | Aucune interaction observée et au moins une page sans mesure, ou aucune page vue. Les totaux importés ne permettent pas de filtrer les sessions. |

A7s observe les pressions de touches, actions du pointeur, contacts tactiles et mouvements de molette reconnus par le navigateur. Un mouvement du pointeur doit atteindre deux pixels CSS. Un simple défilement ne suffit pas. [WebDriver](https://www.w3.org/TR/webdriver2/#actions) peut aussi produire des événements de confiance. Pour une visite directe sur ordinateur, il faut une seule page mesurée, aucune interaction ni événement personnalisé ordinaire et 30 minutes d’inactivité. Il faut aussi un chemin typique de robot, un document initial en 404 ou 410, quatre dimensions de fenêtre nulles ou dix visites similaires sur au moins six chemins profonds distincts pendant une heure UTC, avec le même hôte, le même pays et les mêmes versions de navigateur et de système.

La première page vue est comptée immédiatement. Au plus un signal supplémentaire par page est envoyé dans les 30 premières minutes, sans contenu des touches ni coordonnées. Sa conservation suit celle des données brutes. Il ne change ni durée, ni rebond, ni quota. Avec [`data-cookieless`](/fr/docs/privacy-options), rien n’est stocké dans le navigateur. Les visites suspectes comptent toujours dans le quota humain. Le revenu filtré vaut `null`.

## [API](/fr/docs/api) · [MCP](/fr/docs/mcp)

Utilisez `dim=quality` ou `get_breakdown` avec `dimension: "quality"`. Les opérateurs `is` et `is_not` sélectionnent les sessions complètes. Utilisez l’identifiant du site dans l’URL du tableau de bord et votre clé API.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
