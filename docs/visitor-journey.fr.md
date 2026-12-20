---
title: Parcours du visiteur
description: Ouvrez les sessions d'un visiteur anonyme pour voir quand il est arrivé, d'où, quelles pages il a lues, par où il est entré et sorti et combien de temps a duré la visite.
---

Le **parcours du visiteur** montre un visiteur anonyme à la fois : chacune de ses sessions, les pages et événements dans l'ordre et les paiements qui lui sont attribués. Utilisez-le pour vérifier une visite précise derrière un chiffre, comme une vente, un abandon dans un entonnoir ou quelqu'un présent sur le site en ce moment.

## L'ouvrir

Le parcours s'ouvre depuis une personne, pas depuis une liste. Vous devez être connecté en tant que membre de l'espace de travail.

- **Temps réel** : choisissez **Temps réel** dans le sélecteur de dates. Dans le flux en direct en bas de la carte, cliquez sur une ligne correspondant à une personne. Les lignes des robots d'exploration et agents d'IA n'ouvrent pas de parcours.
- **Revenus** : dans le panneau des revenus, cliquez sur l'icône de personne au bout d'une commande attribuée à un visiteur.
- **Entonnoirs** : dans le diagnostic d'un entonnoir, cliquez sur l'un des visiteurs d'exemple qui ont abandonné.

Il n'existe pas de liste de tous les visiteurs ou de toutes les sessions.

## Ce qu'il affiche

En haut :

- pays et ville, navigateur, système d'exploitation et type d'appareil ;
- la source de sa première et de sa dernière visite ;
- le nombre de sessions, de vues et d'événements personnalisés et, si vous pouvez voir les revenus, les revenus attribués au visiteur.

Pour chaque session, la plus récente d'abord :

- **Début** : la date et l'heure de début de la session.
- **Durée** : le temps entre la première et la dernière page ou le dernier événement de la session. Quand rien ne peut être mesuré dans la session, par exemple une seule page sans autre événement, elle affiche **—** : le temps passé sur la dernière page d'une visite n'est pas mesuré. Si la balise a `data-scroll-depth`, la session affiche aussi le temps d'activité signalé par ces pages.
- **Entrée → sortie** : le chemin de la première et de la dernière page vue dans la session.
- **Référent** : le site d'où venait le visiteur, tel qu'il a été reçu. La balise par défaut (`a7s-privacy.js`) n'envoie que l'origine du site référent, par exemple `www.google.com`, jamais la page. Une session sans référent affiche **—**.
- Les pages, événements personnalisés et paiements de la session dans l'ordre, chacun avec son heure.

Toutes les heures sont affichées dans le fuseau horaire du site, que le parcours indique en haut. Modifiez-le dans les paramètres du site.

Le parcours remonte 30 jours avec l'offre Free, 365 jours avec Indie et 90 jours avec Pro, et liste les 250 derniers événements du visiteur sur cette période. S'il en a davantage, le parcours le signale. Les événements plus anciens sont omis, mais les pages d'entrée et de sortie, les durées et les totaux portent toujours sur chaque session entière. En cas de troncature, la source de la première visite affichée en haut repose sur le plus ancien événement (ou la plus ancienne commande) de la liste.

## Ce qu'il n'affiche pas

- **Aucune adresse IP.** A7s ne stocke pas les adresses IP des visiteurs.
- **Aucun user agent complet.** Seulement le navigateur, le système d'exploitation et le type d'appareil qui en sont déduits.
- **Aucun nom, e-mail ni identifiant de compte collecté par A7s.** Un visiteur est un identifiant aléatoire conservé dans son navigateur, affiché sous forme de code court comme `#3F2A1`. Le même navigateur a des identifiants sans lien sur deux sites différents. Les chemins et les propriétés des événements personnalisés s'affichent tels que votre site les envoie : n'y mettez pas de données personnelles. [Options de confidentialité](/fr/docs/privacy-options) explique comment masquer des chemins.
- **Aucun paramètre de requête.** Les pages sont stockées sous forme de chemins.
- **Pas pour les invités.** Les tableaux de bord publics et les liens de partage n'affichent aucune donnée par visiteur, et le flux en direct n'y ouvre pas de parcours.

Sur les sites en [mode sans cookies](/fr/docs/privacy-options), l'identifiant change chaque jour : un parcours couvre donc au plus une journée.

## Robots et IA

Le parcours ne contient que les visites comptées comme des personnes. Les robots et robots d'exploration d'IA reconnus n'en font pas partie, pas plus qu'ils ne font partie des **Visiteurs** et des **Vues**.
