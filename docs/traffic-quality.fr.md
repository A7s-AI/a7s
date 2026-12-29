---
title: Qualité du trafic
description: Examinez les pics de trafic direct et comparez les visites avec et sans interaction depuis la page d’entrée.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) vérifie l’automatisation des navigateurs, les robots connus, les réseaux des centres de données et les comportements inhabituels. [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) exclut aussi les robots connus. Une visite automatisée qui imite un navigateur ordinaire et franchit ces contrôles peut apparaître parmi les visiteurs des deux services. La vue par défaut d’A7s peut aussi l’inclure. La qualité du trafic permet de comparer les visites selon les interactions observées.

## Qualité du trafic

Pour mesurer la qualité du trafic, remplacez `a7s-privacy.js` par `a7s-quality-privacy.js`. En mode compatible, remplacez `a7s.js` par `a7s-quality.js`. Conservez la clé, les attributs, la file d’attente et les contrôles de consentement. Adaptez la route du proxy si nécessaire. Ne chargez qu’un seul script.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

La première page vue est comptée sans attendre une interaction. Pour arrêter la collecte des signaux, revenez au script correspondant sans mesure de qualité. Les données existantes expirent avec les données brutes. [Confidentialité des URL](/fr/docs/privacy-options)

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

La première page vue est comptée immédiatement. Au plus un signal supplémentaire par page est envoyé dans les 30 premières minutes, sans contenu des touches ni coordonnées. Sa conservation suit celle des données brutes. Il ne change ni durée, ni rebond, ni quota. Avec [`data-cookieless`](/fr/docs/privacy-options), rien n’est stocké dans le navigateur. Les visites du groupe « Automatisation présumée » comptent toujours dans le quota humain. Le revenu filtré vaut `null`.

## Visites arrivées en nombre

Certains programmes ouvrent les pages d’un site l’une après l’autre en se présentant chaque fois comme un nouveau visiteur, souvent avec Google comme source. D’autres envoient au même moment beaucoup de visiteurs sur les mêmes quelques pages. La ligne **Visites peut-être automatisées**, en haut de **Qualité du trafic**, les compte. Elle fonctionne avec toutes les versions du script et apparaît dès que de telles visites existent. À partir de 5 % des visiteurs, une mention sous le nombre de visiteurs y mène.

**Chacun sur une page différente.** Ces visites sont marquées lorsque tout ceci est vrai :

- Au moins 10 visiteurs sur ordinateur venus du même moteur de recherche, ou au moins 20 d’une autre source, sont arrivés dans les mêmes dix minutes avec le même pays et le même système d’exploitation.
- Au moins 90 % d’entre eux ont ouvert des pages différentes.
- Au plus 10 % ont fait autre chose qu’ouvrir cette page. Ceux-là ne sont jamais marqués.

**Beaucoup sur les mêmes quelques pages.** De nombreux visiteurs arrivent directement et au même moment, du même pays et avec le même système d’exploitation, et ouvrent sans cesse les mêmes quelques pages. Ils sont marqués lorsque presque aucun ne fait quoi que ce soit et que d’autres indices désignent un programme. Nous ne précisons pas ici ces indices ni ces seuils, pour que les programmes ne puissent pas les contourner. Si un tel visiteur a ouvert plusieurs pages, toutes sont marquées.

**Le sens de « aucune action » dépend de votre script.** Avec la qualité du trafic activée, A7s voit les clics, les touchers, les touches et la molette. Sans elle, A7s sait seulement quelles pages ont été ouvertes et que personne n’a déclenché d’événement personnalisé. Des personnes qui ont lu une page puis sont parties peuvent en faire partie : ce nombre est un indice.

**Le nombre de visiteurs ne change pas.** Nous jugeons un groupe, sans rien prouver sur un visiteur précis, et les données d’origine restent intactes. Les pages vues marquées **ne sont pas facturées** et ne comptent pas pour les paliers de visiteurs. Choisissez **Masquer ces visites** pour voir le tableau de bord sans elles. Dans l’API : `filter=quality:is_not:batch`. Les tableaux de bord partagés et publics n’affichent pas cette ligne.

Les marques apparaissent environ 45 minutes après la visite et peuvent être retirées si le visiteur fait autre chose le même jour. **Automatisation présumée** est un autre critère, qui examine les visites directes une par une. Une visite peut relever des deux.

Avons-nous marqué de vraies personnes ? Écrivez à [support@a7s.ai](mailto:support@a7s.ai) avec le site et la date.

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
