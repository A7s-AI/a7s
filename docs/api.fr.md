---
title: API
description: Lisez vos statistiques en JSON, avec une clé API ou depuis un tableau de bord public.
---

L’API A7s renvoie en JSON les chiffres de votre tableau de bord : les chiffres clés, les séries temporelles, les pages et sources principales, les systèmes d’IA qui lisent votre site, ce qui se passe en ce moment et les revenus. Toutes les routes sont en lecture seule. Pour interroger un assistant IA plutôt que d’écrire des requêtes, connectez-le au [serveur MCP](/fr/docs/mcp), qui répond avec les mêmes chiffres.

[Qualité du trafic](/fr/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## Obtenir une clé

Dans **Paramètres → Clés API**, choisissez **Créer une clé API**, donnez-lui un nom et copiez la clé. Elle n’est affichée qu’une fois : seul un hachage en est conservé, si bien qu’une clé perdue ne peut plus être affichée ; révoquez-la et créez-en une autre. Le propriétaire, les administrateurs et les membres d’un espace de travail peuvent créer et révoquer des clés ; les lecteurs peuvent voir quelles clés existent.

Une clé appartient à l’espace de travail, pas à la personne qui l’a créée. Elle lit tous les sites de l’espace de travail et rien d’autre, ne peut rien modifier, indique quand elle a servi pour la dernière fois et cesse de fonctionner dès qu’elle est révoquée.

## Authentification

Envoyez la clé comme jeton Bearer :

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

L’`id` d’un site est ce que prend chaque route de statistiques. Il existe deux autres accès, décrits [plus bas](#tableaux-de-bord-publics-et-liens-de-partage) : un site dont le tableau de bord est public se lit sans aucune authentification, et un lien de partage ouvre les sites qu’il couvre.

## Statistiques

Chaque route de statistiques a la forme

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

et répond `{ "data": …, "meta": … }`. `meta` indique quelles dates ont été lues et comment (voir [Réponses](#réponses)).

### Chiffres clés

`top` : visiteurs, pages vues, visites IA, part de l’IA dans le trafic, visiteurs envoyés par les assistants IA et revenus, avec les mêmes chiffres pour la période précédente.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Champ | Signification |
| --- | --- |
| `visitors` | Les personnes uniques. |
| `pageviews` | Les pages vues par des humains. |
| `aiVisits` | Les requêtes des robots d’exploration IA, des assistants IA qui lisent une page pour quelqu’un et des agents IA. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, de 0 à 1. |
| `aiReferredVisitors` | Les personnes uniques arrivées depuis un assistant IA. |
| `revenueUsd` | Les paiements et les renouvellements, moins les remboursements, en dollars américains. |

Les moteurs de recherche, les outils SEO et les autres robots ne comptent jamais dans ces chiffres.

### Séries temporelles

`timeseries` : un point par heure, par jour ou par mois, avec les humains et les visites IA côte à côte.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` indique ce que compte la série des humains : `visitors` (par défaut), `pageviews`, `events`, `aiReferredVisitors` ou `revenueUsd`. `interval` vaut `hour` (jusqu’à 31 jours), `day` (jusqu’à 1 100 jours) ou `month` ; par défaut, des heures pour un ou deux jours, des jours jusqu’à un an, des mois au-delà. Chaque point est de la forme `{ "t": …, "human": …, "ai": … }`.

### Valeurs principales

`breakdown` : les valeurs d’une dimension, de la plus grande à la plus petite : pages, sources, pays, campagnes, agents IA les plus présents, etc.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` est l’une des [dimensions](#filtres). `limit` accepte de 1 à 1 000 lignes (100 par défaut), `offset` saute des lignes pour obtenir la page suivante, `search` garde les valeurs qui contiennent un texte, et `orderBy` trie par `visitors`, `pageviews` ou `aiVisits`. Chaque ligne contient `key`, `visitors`, `pageviews`, `aiVisits` et `revenueUsd` ; les revenus sont attribués selon le premier contact du visiteur qui paie, et n’existent que pour les sources, les canaux, les pages d’entrée et les pays.

### Lecteurs IA

`ai-readers` : les clients automatisés qui lisent le site, une ligne par agent avec son éditeur, sa classe (`ai_crawler`, `ai_fetch`, `ai_agent`, ou `bot` pour les autres robots, listés en dernier), ses visites, les pages qu’il a lues et la date de son dernier passage.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### En ce moment

`realtime` : les humains et les clients IA actifs au cours des cinq dernières minutes, et les trente dernières minutes, minute par minute.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Pour savoir d’où venaient les humains des trente dernières minutes ou ce qu’ils ont lu, interrogez `breakdown` ou `ai-readers` avec `period=realtime`.

### Revenus

`revenue` : les revenus selon la provenance initiale des visiteurs qui paient, avec les commandes et les remboursements.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` vaut `source` (par défaut), `channel`, `page` (la page d’entrée) ou `country`. Voir [Revenus](/fr/docs/revenue) pour savoir comment les paiements sont signalés et attribués.

## Périodes

Les dates sont des jours dans le fuseau horaire du site, bornes comprises. Indiquez une `period` nommée, ou bien `from` et `to` :

| Paramètre | Valeur |
| --- | --- |
| `period` | `today`, `yesterday`, `24h` (d’hier 00:00 à maintenant), `month` (depuis le 1er du mois), `year` (depuis le 1er janvier), ou un nombre de jours se terminant aujourd’hui : `7d`, `30d`, `90d`… Par défaut, `30d`. |
| `from`, `to` | Des dates au format `YYYY-MM-DD`, à 3 660 jours d’écart au plus. |
| `period=realtime` | Les trente dernières minutes, pour `breakdown` et `ai-readers`. |

Tant qu’une période est en cours, la période à laquelle elle est comparée s’arrête à la même heure de la journée : à 10 h 30, `today` est comparé à la veille jusqu’à 10 h 30. `meta.previousRange.until` indique où elle s’arrête.

## Périmètre

`lens` choisit ce qui est compté, et chaque chiffre garde son sens :

| `lens` | Compte |
| --- | --- |
| `all` (par défaut) | les humains et l’IA |
| `human` | les humains seulement ; `aiVisits` vaut 0 |
| `ai` | l’IA seulement ; les chiffres sur les humains valent 0 |

## Filtres

`filter` restreint ce qui est compté, sous la forme `dimension:operator:value`, et peut être répété :

```
filter=country:is:US&filter=page:is_not:/admin
```

Les filtres sur des dimensions différentes doivent tous être satisfaits ; plusieurs filtres `is` sur une même dimension acceptent n’importe laquelle de leurs valeurs. Les valeurs sont comparées exactement, casse comprise. Les opérateurs sont `is` et `is_not`.

| Dimension | Valeurs |
| --- | --- |
| `source` | D’où viennent les humains : `Google`, `ChatGPT`, `Direct`, ou le domaine de provenance. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign` | Le `utm_campaign` avec lequel une visite est arrivée. |
| `page` | Un chemin, comme `/pricing`. |
| `country` | Un code à deux lettres, comme `US`. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `os` | Des noms comme `Chrome` ou `iOS`. |
| `agent` | Un client IA ou un robot, comme `GPTBot`. |
| `event` | `pageview` ou le nom d’un [événement personnalisé](/fr/docs/custom-events). |

Un paiement ne porte que sa source, son canal, sa page d’entrée et son pays : avec un filtre sur toute autre dimension, les revenus valent `null`.

## Réponses

Les réponses sont en JSON. À partir de 1 Kio, elles prennent en charge `Accept-Encoding: br` (préféré) et `gzip` — envoyez `Accept-Encoding: br, gzip` (ou utilisez `curl --compressed`) pour réduire le volume transféré sur les répartitions volumineuses et les séries temporelles.

Les réponses réussies sont brièvement mises en cache pour accélérer les lectures répétées : `Cache-Control` autorise une réutilisation côté client pendant 30 secondes pour les requêtes authentifiées (et `no-store` pour les liens de partage protégés par mot de passe). Côté serveur, les routes temps réel se rafraîchissent sous 10 secondes, les plages incluant la journée en cours sous 15 à 60 secondes, et les plages historiques clôturées ainsi que les vues Search Console / Cloudflare restent en cache plus longtemps tout en étant invalidées automatiquement après de nouveaux imports ou synchronisations. Les répartitions de qualité du trafic sont toujours revalidées sans renvoyer d’instantané obsolète.

Chaque réponse portant sur une période indique, dans `meta` :

| Champ | Signification |
| --- | --- |
| `source` | `events` quand les chiffres viennent des événements bruts, avec des nombres exacts de visiteurs uniques ; `daily` quand ils viennent des totaux quotidiens, où les nombres de visiteurs uniques sont des estimations à environ 0,5 % près. |
| `dailyOnly` | `true` quand la période commence avant les plus anciens événements bruts complets du site (en raison de la rétention ou d’un historique importé). Une telle période se lit uniquement dans les totaux quotidiens : les filtres, les campagnes et les points horaires sont refusés. |
| `rawFrom` | La première date locale (`YYYY-MM-DD`) disposant d’événements bruts complets — selon la rétention, une rétention antérieure plus courte ou des totaux quotidiens importés avant le suivi en direct — ou `null` lorsque les événements bruts couvrent tout l’historique. |
| `dailyReason` | Optionnel ; présent quand `source` vaut `daily`, omis pour `events`. `retention` (hors fenêtre de rétention de l’offre), `pre_live` (avant les premiers événements bruts complets, ex. historique importé) ou `long_range` (plage sans filtre de plus de 31 jours lue via les totaux quotidiens pour plus de rapidité). |
| `hasRevenue` | `false` pour un site qui n’a jamais signalé de revenus, afin que les revenus puissent être omis plutôt qu’affichés à 0 $. |

La durée de conservation des événements bruts dépend de l’offre ; voir [Offres et limites](/fr/docs/plans-and-limits). Les totaux quotidiens sont conservés sans limite, quelle que soit l’offre. Au-delà de 31 jours sans filtre, les requêtes passent automatiquement par les totaux quotidiens (`dailyReason: "long_range"`) ; ajouter un filtre revient aux événements bruts exacts. Pour les dates importées d’un autre outil, les estimations journalières sont cumulées par jour tandis que les jours en direct sont dédupliqués sur la période.

## Tableaux de bord publics et liens de partage

Quand le tableau de bord d’un site est public, chaque route de statistiques répond sans authentification, à partir de l’identifiant du site :

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Les revenus restent hors du tableau de bord public tant que son propriétaire ne choisit pas de les afficher aussi : d’ici là, les champs de revenus valent `null`, `meta.hasRevenue` vaut `false`, et la route des revenus répond `revenue_hidden`. Les paiements ne sont pas non plus comptés comme des événements, et un filtre sur l’événement `revenue` répond `revenue_hidden` : le nombre de commandes reste donc lui aussi privé. Un tableau de bord public n’est pas listé par `/api/sites`, et le rendre de nouveau privé le ferme immédiatement.

Un lien de partage ouvre un site, ou tous les sites d’un espace de travail, à des personnes sans compte, que le tableau de bord soit public ou non. Passez son jeton sous la forme `?share=a7s_share_…` ou comme jeton Bearer. Un lien peut demander un mot de passe, envoyé dans `X-Share-Password`, et peut masquer les revenus, de la même façon que ci-dessus. Un lien cesse de fonctionner quand il est révoqué.

## Erreurs

Un refus a toujours la même forme :

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` est stable, pour les programmes ; `message` s’adresse aux personnes ; `parameter` nomme le paramètre en cause, s’il y en a un.

| Statut | Codes | Quand |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Un paramètre est inconnu, répété ou non accepté ; le message précise lequel. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Un filtre, une répartition par campagne ou des points horaires sur des dates que seuls les totaux quotidiens couvrent. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | Aucun identifiant pour un site qui n’est pas public, ou des identifiants non valides. |
| 403 | `revenue_hidden` | Ces identifiants ne donnent pas accès aux revenus. |
| 404 | `site_not_found` | Ce site n’existe pas, ou vos identifiants ne permettent pas de le lire. |
| 429 | `rate_limited` | Trop de requêtes ; `Retry-After` indique quand réessayer. |
| 503 | `unavailable` | Les statistiques sont momentanément indisponibles ou surchargées ; `Retry-After`, s’il est présent, indique quand réessayer. |
| 504 | `query_timeout` | La question a pris plus de 15 secondes ; raccourcissez la période ou retirez des filtres. |

Les paramètres inconnus sont refusés plutôt qu’ignorés : un filtre mal saisi ne peut donc pas renvoyer discrètement des chiffres non filtrés.

## Limites de débit

| Élément | Limite |
| --- | --- |
| Requêtes par clé API | 60 sur toute période de 10 secondes et 600 par heure, en commun avec le serveur MCP |
| Requêtes par adresse cliente | 600 par minute, avec ou sans authentification |
| Répartitions avec `search` par adresse cliente | 60 par minute, en plus de la limite ci-dessus |
| Questions à un même tableau de bord public ou à ses liens de partage | 4 à la fois, quelques-unes de plus en attente ; au-delà, `429` avec `Retry-After` |
| Tentatives de mot de passe sur un lien de partage | 10 en 10 minutes par adresse, et 100 par heure par lien |
| Lignes | Jusqu’à 1 000 par réponse de répartition ou de revenus, 500 lecteurs IA |

## Points de terminaison supplémentaires & comparaisons (GSC, Cloudflare, DoW)

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — métriques de session (scroll et temps actif inclus).
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search Console et 4 radars SEO.
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — edge Cloudflare et crawlers IA.
- `compare=previous|dow|yoy`, `interval=hour|day|week|month`, opérateurs `is`, `is_not`, `contains`, `is_not_contains` et les 21 dimensions (`utm_*`, `entry_page`, `exit_page`, `region`, `city`, `browser_version`, `os_version`, `prop_key`).

## Badge SVG en direct et API publique de version

Tout site disposant d’un tableau de bord public propose un badge SVG en direct sans identifiants :

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Paramètres : `theme=dark|light` et `metric=auto|live|30d`.

Version publique en production (CalVer, sans authentification, CORS activé) :

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
