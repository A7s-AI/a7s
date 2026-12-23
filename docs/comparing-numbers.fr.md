---
title: Comparer avec d'autres outils
description: Pourquoi A7s, Plausible, Jetpack Stats, WP Statistics et Google Analytics affichent des chiffres différents pour le même site, et comment vérifier d'où vient un écart.
---

Deux outils d'analyse sur le même site concordent rarement. Chacun décide à sa façon ce qui compte comme une visite, quelles visites il écarte, ce qu'est un visiteur et à quel jour appartient un événement. Cette page liste les différences que nous connaissons entre A7s et Plausible, Google Analytics et les outils souvent installés à côté sur les sites WordPress, et comment vérifier lesquelles vous concernent.

## Ce que compte A7s

- **Visiteurs** et **Vues** ne comptent que les visites qu'A7s classe comme des personnes. Les robots et robots d'exploration d'IA reconnus en sont exclus. Le tableau de bord s'ouvre sur la vue **Humains** ; la vue **Tout** ajoute les visites d'IA.
- Un nombre d'**événements** (par exemple `metric=events` dans l'[API](/fr/docs/api)) peut être plus élevé que le nombre de vues : il inclut aussi les événements personnalisés et les signaux d'engagement que la balise envoie quand `data-scroll-depth` est activé.

Pour comparer, comparez des vues avec des vues, dans la vue Humains.

## Vos propres visites et celles de votre équipe

C'est la cause d'écart la plus fréquente sur les sites WordPress. **A7s ne sait pas si quelqu'un est connecté à WordPress.** Quand vous ou votre équipe parcourez le site en étant connectés, ou ouvrez l'aperçu d'un article, A7s compte ces vues comme les autres.

A7s ne propose pas non plus de réglage par site pour exclure des adresses IP ou les utilisateurs connectés : par conception, A7s ne stocke pas les adresses IP des visiteurs et ignore l'état de connexion de votre site.

Les extensions de statistiques WordPress les excluent généralement par défaut :

- **Jetpack Stats** ne compte pas les utilisateurs connectés, sauf si vous choisissez des rôles à compter, et ne compte pas les aperçus d'articles.
- **WP Statistics** ne compte pas les administrateurs, la page de connexion ni les flux.

Pour exclure vos propres visites d'A7s, utilisez l'une de ces méthodes :

- **Ignorer un navigateur.** Ouvrez votre site, puis la console du navigateur, et exécutez `localStorage.setItem('a7s_ignore', 'true')`. Ce navigateur n'envoie plus rien pour le site. Répétez l'opération dans chaque navigateur et sur chaque appareil. Voir [Vos propres visites](/fr/docs/script).
- **Sur WordPress, utilisez l'extrait testé.** Le [guide WordPress](/fr/docs/wordpress) propose un extrait à copier qui n'affiche la balise A7s que pour les visiteurs non connectés et exclut les aperçus et les flux. Il explique où le placer, pourquoi supprimer la balise ajoutée auparavant et comment il fonctionne avec le cache de pages.
- **Annuler les événements dans le navigateur.** La balise par défaut (`a7s-privacy.js`) peut appeler une fonction à vous avant d'envoyer chaque événement, indiquée avec `data-before-send` ([Options de confidentialité](/fr/docs/privacy-options)). Si elle renvoie `null`, l'événement est annulé. La fonction doit exister pour chaque visiteur : si elle manque, la balise n'envoie rien du tout. Définissez-la sur chaque page pour qu'elle renvoie l'événement pour les visiteurs et `null` pour les personnes connectées.

A7s ignore aussi les pages sur `localhost` et `127.0.0.1` et les fichiers ouverts depuis le disque, et écarte les événements des noms d'hôte qui ne sont ni le domaine du site, ni l'un de ses sous-domaines, ni l'un de ses alias. `a7s_ignore` ne vaut que pour une adresse : réglez-le séparément sur `www`, sur un sous-domaine de préproduction et sur chaque adresse que vous consultez.

## Ce que l'autre outil peut manquer

Certaines visites arrivent à A7s mais jamais à l'autre outil :

- **Bloqueurs de contenu.** La liste de filtres EasyPrivacy, utilisée par de nombreux bloqueurs de contenu, bloque les requêtes de Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) et les chemins d'envoi de WP Statistics. Au moment où ces lignes sont écrites, elle ne bloque pas A7s. Les visiteurs équipés d'un tel bloqueur ne sont comptés que par A7s.
- **Onglets en arrière-plan.** Le script de Jetpack Stats attend qu'un onglet soit visible pour signaler une vue. A7s signale une vue au chargement de la page, y compris dans un onglet ouvert en arrière-plan. Il n'attend que lorsqu'une page est prérendue et pas encore affichée.
- **Applications monopage.** A7s compte une vue chaque fois que le chemin change via l'historique du navigateur (`pushState`, `replaceState`, retour et avance). Un outil qui ne compte que les chargements complets de page en compte moins.
- **Consentement.** Certains outils attendent le consentement d'un bandeau cookies ou de la WP Consent API avant de compter. A7s n'a pas d'étape de consentement propre. Si votre site demande un consentement, décidez si A7s se charge avant ou après.

## Un visiteur n'a pas le même sens dans chaque outil

- **A7s** reconnaît un visiteur qui revient grâce à un identifiant aléatoire conservé dans le stockage local du navigateur. Il dure jusqu'à ce que le visiteur l'efface. En [mode sans cookies](/fr/docs/privacy-options), l'identifiant change chaque jour.
- **WP Statistics** identifie par défaut un visiteur par un hachage de la date locale du site, de l'adresse IP (raccourcie pour l'anonymiser) et du user agent. La même personne un autre jour est un autre visiteur, et des personnes qui partagent la même adresse raccourcie et le même navigateur peuvent compter pour une seule.
- **Jetpack Stats** ne publie pas sa façon d'identifier les visiteurs.

Sur une période de plusieurs jours, A7s compte chaque visiteur une seule fois sur toute la période, tant que le navigateur garde son identifiant. En mode sans cookies, l'identifiant change chaque jour, et les totaux quotidiens importés comptent les visiteurs par jour. Un outil qui identifie les visiteurs par jour peut compter trois fois quelqu'un venu trois jours.

C'est pourquoi **les nombres de visiteurs ne se comparent pas directement entre ces outils. Les vues, si.**

## Dates, fuseaux horaires et sites récents

- A7s attribue chaque événement à un jour dans le **fuseau horaire du site** (paramètres du site). Les extensions WordPress utilisent le fuseau horaire réglé dans WordPress. S'ils diffèrent, ou si les périodes diffèrent, les chiffres quotidiens se décalent d'un jour à l'autre.
- Sur un site âgé d'un ou deux jours, **7 derniers jours** et **30 derniers jours** contiennent les mêmes données, et quelques visites changent n'importe quel pourcentage. Attendez trois à sept jours complets dans le fuseau du site avant de comparer.
- Certains outils affichent les nouvelles données avec un délai. Jetpack indique dans sa documentation que ses statistiques ne sont pas mises à jour instantanément ; les chiffres du jour peuvent donc y être plus bas pendant un moment.

## Plausible

Plausible et A7s ne reconnaissent pas les visiteurs de la même façon : leurs nombres de visiteurs répondent donc à des questions différentes. Sur une seule journée, l'écart peut facilement dépasser 10 %, et il augmente généralement avec le nombre de jours observés.

- **Comment un visiteur est reconnu.** Plausible utilise [un hachage d'un sel quotidien, du domaine du site, de l'adresse IP et du user agent](https://plausible.io/data-policy). Le sel est remplacé et supprimé toutes les 24 heures. A7s utilise l'identifiant aléatoire décrit plus haut et compte chaque navigateur une seule fois sur toute la période.
- **Pourquoi Plausible peut afficher plus de visiteurs.** Une personne qui change de réseau dans la journée, par exemple du Wi-Fi aux données mobiles, est comptée à nouveau. C'est aussi le cas d'une personne qui [revient un autre jour](https://plausible.io/docs/metrics-definitions) : sur 7 ou 30 jours, quelqu'un qui vient chaque jour compte une fois par jour.
- **Pourquoi Plausible peut en afficher moins.** Plusieurs personnes qui partagent une adresse IP et utilisent la même version de navigateur comptent pour une seule.
- **Bloqueurs de contenu.** EasyPrivacy et la liste de protection contre le pistage d'AdGuard bloquent les requêtes tierces vers `plausible.io`. Les visiteurs équipés d'un tel bloqueur peuvent n'être comptés que par A7s. Cette règle ne concerne pas un Plausible auto-hébergé sur votre propre domaine, mais les deux listes contiennent aussi des règles pour d'autres adresses, dont beaucoup commencent par `plausible.`.
- **Robots.** Chaque outil reconnaît les robots à sa manière. Un Plausible auto-hébergé ne connaît que les robots d'exploration répertoriés dans la version installée ; une version ancienne peut donc compter des robots plus récents comme des visiteurs.

Comparez **des vues avec des vues**, et les événements personnalisés selon le nombre de fois où chaque nom a été enregistré. Les visites, le taux de rebond et la durée de visite dépendent eux aussi de la façon de reconnaître un visiteur et ne concordent donc pas forcément. En [mode sans cookies](/fr/docs/privacy-options), l'identifiant d'A7s change chaque jour, ce qui se rapproche de la façon de compter de Plausible.

## Google Analytics

Les mêmes questions s'appliquent à Google Analytics : attend-il le consentement, des bloqueurs de contenu l'arrêtent-ils chez votre public, quel fuseau horaire la propriété utilise-t-elle, et comparez-vous ses vues avec les vues d'A7s ? GA4 a aussi sa propre définition des utilisateurs et des sessions.

## Vérifier vous-même

1. Choisissez **une journée complète** terminée et réglez A7s et l'autre outil sur **le même fuseau horaire et les mêmes dates**.
2. Comparez **des vues avec des vues**, dans la vue **Humains** d'A7s. Laissez les nombres de visiteurs de côté.
3. Notez lesquels de vos navigateurs sont connectés à WordPress, et si l'autre outil exclut les utilisateurs connectés ou les administrateurs.
4. Ouvrez une **fenêtre privée** sans bloqueur de contenu et sans être connecté. Visitez trois pages. Vérifiez combien de vues chaque outil enregistre ; dans A7s, sous **Temps réel** — cliquez sur la visite dans le flux en direct pour ouvrir son [Parcours du visiteur](/fr/docs/visitor-journey) et vérifier la page d'entrée, la page de sortie et la durée.
5. Recommencez avec un bloqueur de contenu activé, puis avec un onglet ouvert en arrière-plan.
6. Si l'écart ressemble à un pic d'accès directs d'une seule page ou à un trafic automatisé suspect, consultez [Qualité du trafic](/fr/docs/traffic-quality) pour distinguer les visites avec interaction de confiance du trafic direct suspecté d'automatisation.
7. Si vous nous interrogez sur un écart, indiquez l'outil, la mesure, les dates et le fuseau horaire, et les exclusions configurées dans l'autre outil. Écrivez à [support@a7s.ai](mailto:support@a7s.ai).
