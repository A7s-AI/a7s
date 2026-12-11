---
title: Sites et espaces de travail
description: Comment s’articulent les sites, les domaines alias, les espaces de travail, les périmètres de sites et de revenus par membre, les liens de partage et les outils du tableau de bord.
---

## Espaces de travail

Un espace de travail regroupe des sites et les personnes qui y travaillent. Votre compte comprend un espace de travail gratuit (chaque compte peut détenir un seul espace de travail gratuit ; passer à une offre payante permet d’en créer jusqu’à dix dont vous êtes propriétaire), et vous pouvez être membre d’autant d’autres espaces que vous le souhaitez. L’offre, ses limites, les intégrations, les clés API et la facturation appartiennent à l’espace de travail, pas à une personne.

Invitez des personnes par e-mail depuis les paramètres des membres de l’espace de travail. Une invitation occupe une place jusqu’à ce qu’elle soit acceptée ou retirée.

| Rôle | Ce qu’il peut faire |
| --- | --- |
| Propriétaire | Tout, y compris gérer les propriétaires et supprimer l’espace de travail |
| Administrateur | Accès complet à tous les sites, aux revenus, aux intégrations, aux clés API, aux membres, aux invitations et à la facturation |
| Membre | Consulter les statistiques et modifier les paramètres de site, les entonnoirs et les liens de partage sur les **sites attribués** ; ne peut pas créer/supprimer de sites, inviter de membres, gérer la facturation ni modifier les intégrations de l’espace de travail |
| Lecteur | Accès en lecture seule aux statistiques sur les **sites attribués** ; ne peut ni modifier les paramètres ni inviter de membres |

Une invitation peut attribuer le rôle Administrateur, Membre ou Lecteur. Le rôle de Propriétaire se transmet ; il ne s’obtient pas par invitation.

### Périmètre de sites et visibilité des revenus par membre

Lors de l’invitation ou de la modification d’un **Membre** ou d’un **Lecteur**, les propriétaires et administrateurs choisissent :

- **Périmètre de sites :** soit **Tous les sites** (y compris les futurs sites), soit une liste explicite de sites attribués.
- **Visibilité des revenus :** désactivée par défaut pour les non-administrateurs. Lorsqu’elle est désactivée, les indicateurs de revenus, les colonnes d’attribution, les panneaux de paiement, les exports, les liens de partage créés par ce membre et les réponses MCP liées aux revenus masquent automatiquement les chiffres financiers.

## Sites

Un site correspond à un domaine principal, avec les paramètres suivants :

- **Domaine**, par exemple `example.com`. Les visites des sous-domaines comme `blog.example.com` comptent pour le même site. Un `www.` initial est retiré, et chaque domaine ne peut être ajouté qu’une fois par espace de travail.
- **Domaines alias.** Liste facultative, séparée par des virgules, de domaines supplémentaires (comme `old.example.com` ou un domaine régional) dont le trafic est regroupé dans ce même site et qui partagent la même clé de site. L’association Google Search Console, Cloudflare et GA4 reconnaît également les domaines alias configurés.
- **Nom**, affiché dans le tableau de bord.
- **Fuseau horaire.** Dans les rapports, les journées vont de minuit à minuit dans ce fuseau. Un changement s’applique à partir de ce moment ; les jours déjà comptés gardent leur date.
- **Sans cookie.** Voir [Options de confidentialité](/fr/docs/privacy-options).
- **Tableau de bord public.** Lorsqu’il est activé, le tableau de bord du site est consultable sans connexion (avec des interrupteurs indépendants pour les panneaux Revenus, Search Console et Cloudflare).

Les **liens de partage** donnent aux parties prenantes un accès en lecture seule au tableau de bord d’un site sans compte — **3** avec l’offre gratuite, **20** sans marque avec Indie et **100** sans marque avec Pro. Les liens prennent en charge une protection par mot de passe en option (fragment de jeton `#auth=` pour que les secrets n’apparaissent jamais dans les journaux serveur), le masquage des revenus et l’intégration en iframe épuré `?embed=true`.

Chaque site possède deux clés :

- La **clé de site** (`s_…`) va dans la balise script. Elle est publique.
- La **clé secrète** (`a7s_sk_…`) sert à la [collecte côté serveur](/fr/docs/server-side). Elle n’est affichée qu’une seule fois. Vous pouvez la renouveler dans les paramètres du site ; l’ancienne cesse immédiatement de fonctionner.

Pour essayer le script sur votre propre ordinateur, ajoutez un site avec le domaine `localhost` et ajoutez `data-debug` sur la balise script.

Supprimer un site supprime toutes ses statistiques, ses entonnoirs et ses liens de partage. Cette action est irréversible.

## Flux du tableau de bord et entonnoirs

Le tableau de bord de chaque site reste sur une seule page rapide et comprend :

- **Entonnoirs de conversion :** définissez des entonnoirs multi-étapes basés sur des pages vues ou des événements personnalisés (**1** par site en Gratuit, **illimités** en Indie et Pro) avec les taux d’abandon entre chaque étape.
- **Graphiques interactifs :** cliquez et faites glisser sur le graphique principal pour zoomer directement sur une plage de dates personnalisée, ou comparez avec la période précédente, le **même jour de la semaine** (`compare=dow`) ou l’année précédente.
- **Actualisation automatique :** tous les panneaux du tableau de bord s’actualisent ensemble en arrière-plan : toutes les 30 secondes en temps réel, chaque minute pour aujourd’hui et les dernières 24 heures, et toutes les 5 minutes pour les périodes plus longues qui incluent aujourd’hui. Une période terminée ne change plus, elle n’est donc pas actualisée. Vous pouvez la mettre en pause à tout moment depuis la barre d’outils.
- **Raccourcis :** appuyez sur `⌘K` (ou `Ctrl+K`) pour basculer entre sites, périodes et actions, ou sur `?` pour afficher tous les raccourcis clavier.
- **Demander à l’IA (Ask AI) :** cliquez sur **Demander à l’IA** dans la barre d’outils du tableau de bord pour exporter un dossier de diagnostic Markdown en direct de 19 sections (avec clé API en lecture seule et commandes `curl` en option), prêt à être collé dans ChatGPT, Claude ou Cursor. Voir [Serveur MCP](/fr/docs/mcp).

## Limites des offres

L’offre gratuite comprend **5 sites**, **100 000 pages vues humaines par mois** et **1 place** ; Indie offre **15 sites** et **2 places** ; Pro démarre à **50 sites** et **5 places** (et passe à un nombre illimité de sites et de places à partir de 10 M+). Voir [Offres et limites](/fr/docs/plans-and-limits). Tout ajout de site ou toute invitation au-delà de la limite est refusé jusqu’à ce que l’espace de travail passe à une offre supérieure.
