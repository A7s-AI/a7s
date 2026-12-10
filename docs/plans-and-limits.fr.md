---
title: Offres et limites
description: Ce que comprend chaque offre, ce qui est décompté, et ce qui se passe quand un espace de travail dépasse son volume.
---

Démarrez gratuitement avec l’analytique web et IA, passez à **Indie** pour l’attribution des revenus, Search Console complet et des limites plus élevées, ou évoluez vers **Pro** pour un fort trafic, des données brutes illimitées et l’archivage Cloudflare.

| Offre | Par mois | Par an | Pages vues humaines / mois | Sites | Places | Événements bruts conservés |
| --- | --- | --- | --- | --- | --- | --- |
| Gratuit | 0 $ | 0 $ | 100 000 | 5 | 1 | 30 jours |
| Indie | 9 $ | 90 $ | 500 000 | 15 | 2 | 365 jours |
| Pro · 2 M | 19 $ | 190 $ | 2 000 000 | 50 | 5 | Illimité |
| Pro · 5 M | 29 $ | 290 $ | 5 000 000 | 100 | 10 | Illimité |
| Pro · 10 M | 49 $ | 490 $ | 10 000 000 | Illimité | Illimité | Illimité |
| Pro · 20 M | 79 $ | 790 $ | 20 000 000 | Illimité | Illimité | Illimité |
| Pro · 50 M | 129 $ | 1 290 $ | 50 000 000 | Illimité | Illimité | Illimité |
| Pro · 100 M | 199 $ | 1 990 $ | 100 000 000 | Illimité | Illimité | Illimité |

Une année coûte le prix de dix mois. Les prix sont en dollars américains. Les offres payantes sont des abonnements, facturés d’avance ; ils se renouvellent tant que vous ne les résiliez pas, ce que vous pouvez faire à tout moment dans les paramètres de facturation de l’espace de travail.

## Fonctionnalités et quotas API par offre

| Capacité | Gratuit | Indie | Pro |
| --- | --- | --- | --- |
| Requêtes MCP & API HTTP / mois | 100 | 1 000 | 10 000 – 500 000 |
| Clés API actives | 1 | 5 | Illimité |
| Liens de partage | 3 (avec badge) | 20 (sans badge) | 100 (sans badge) |
| Entonnoirs par site | 1 | Illimité | Illimité |
| Google Search Console | 30 jours, 5 000 lignes/jour, top 5 par radar | 16 mois, 25 000 lignes/jour, 4 radars complets | 16 mois, 25 000 lignes/jour, 4 radars complets |
| Connecteurs de revenus (Stripe, Creem, Waffo, Dodo Payments) | — | Inclus | Inclus |
| Archivage permanent Cloudflare & contrôle 4xx/5xx | — | — | Inclus |
| Crédits mensuels SEO & IA | 100 crédits d’essai (à la connexion GSC) | 1 800 / mois | 4 000 – 40 000 / mois |

## Ce qui est décompté

Seules les pages vues par des humains sont décomptées de l’offre : les pages vues qu’A7s classe comme humaines, additionnées sur un mois civil en UTC pour tous les sites de l’espace de travail.

Les visites des robots d’exploration IA, des assistants, des agents et des autres robots apparaissent dans vos rapports et ne sont jamais facturées. Les événements personnalisés non plus. Pour que le service reste équitable, les visites IA et les événements personnalisés ont chacun une limite mensuelle de dix fois les pages vues de l’offre : un espace de travail sur l’offre gratuite peut enregistrer jusqu’à 1 million de visites d’IA et de robots par mois civil (UTC) et, séparément, jusqu’à 1 million d’événements personnalisés. Quand un espace de travail atteint l’une de ces limites, A7s cesse d’enregistrer ce type d’événement jusqu’au début du mois suivant ou jusqu’à ce qu’une offre supérieure relève la limite. Les pages vues par des humains et les paiements continuent d’être enregistrés, et les propriétaires et administrateurs de l’espace de travail reçoivent un seul e-mail.

Les appels d’outils MCP (hors `list_sites`) et les requêtes de l’API HTTP partagent le quota mensuel d’API de l’espace de travail (mois civil UTC). Le tableau de bord web, les tableaux publics, les liens de partage et les exports Markdown Ask AI ne sont pas décomptés.

## En cas de dépassement

Quand un espace de travail a utilisé 80 % de ses pages vues du mois, ses propriétaires et administrateurs reçoivent un e-mail. Les dépasser n’arrête rien et ne coûte rien de plus ; ils reçoivent alors un autre e-mail. Si l’espace de travail n’est pas passé à une offre supérieure sous sept jours, A7s cesse de collecter de nouveaux événements pour ses sites jusqu’au changement d’offre ou au début du mois suivant, et ils en sont informés. Une offre supérieure que les pages vues du mois dépassent déjà dispose à son tour de sept jours. Les statistiques déjà collectées restent consultables.

Les sites, places, liens de partage, clés API et entonnoirs sont des limites strictes : toute création au-delà est refusée jusqu’à libérer une place ou passer à une offre supérieure. Chaque compte peut détenir un seul espace de travail gratuit ; passer à une offre payante permet d’en créer davantage (jusqu’à dix au total).

## Données conservées

Les événements bruts permettent de filtrer et de combiner les rapports comme vous le souhaitez. Avec l’offre gratuite, ils sont conservés 30 jours, 365 jours (1 an) avec Indie et sans limite avec Pro. Les totaux quotidiens sont conservés sans limite de durée, quelle que soit l’offre : les périodes plus anciennes affichent toujours les visiteurs, les pages vues, les sources et les pages jour par jour. Si un espace de travail passe à une offre inférieure, les événements bruts plus anciens que la nouvelle durée de conservation sont supprimés.

## Essai et remboursements

Il n’y a pas d’essai à part : l’offre gratuite est sans limite de durée et sans carte bancaire. Le premier paiement d’un espace de travail est intégralement remboursé si vous le demandez dans les 14 jours ; écrivez à [support@a7s.ai](mailto:support@a7s.ai).
