---
title: Options de confidentialité
description: Ce que le script conserve dans le navigateur, le mode sans cookie, et ce qu’A7s ne conserve jamais.
---

## Par défaut : un identifiant de visiteur aléatoire

Par défaut, le script conserve un identifiant aléatoire dans le stockage local du navigateur, sous le nom `a7s_vid`, pour qu’un visiteur qui revient le lendemain soit compté comme le même visiteur. L’identifiant est créé dans le navigateur et ne dit rien de la personne. A7s ne conserve qu’un hachage irréversible de cet identifiant combiné au site : le même navigateur a donc des identifiants sans rapport entre eux sur deux sites.

C’est grâce à lui que les visiteurs récurrents, les visites sur plusieurs jours et l’attribution des paiements à la première source sont exacts. `a7s('visitor')` renvoie l’identifiant, pour que votre serveur puisse désigner l’acheteur quand il [signale un paiement](/fr/docs/revenue).

## Mode sans cookie

Certains sites ne doivent rien conserver dans le navigateur. Pour eux :

1. Ajoutez `data-cookieless` à la balise :

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Activez **Sans cookie** dans les paramètres du site, pour qu’un identifiant envoyé par une page qui porte encore l’ancienne balise soit ignoré.

Le script ne stocke alors rien. Un visiteur est reconnu grâce au hachage d’une valeur aléatoire renouvelée chaque jour à minuit UTC, du site, de l’adresse IP et du user agent. L’ancienne valeur quotidienne est détruite : la même personne ne peut donc pas être reliée d’un jour à l’autre, et le hachage ne permet pas de retrouver une adresse.

Ce à quoi vous renoncez : un visiteur qui revient un autre jour compte comme un nouveau visiteur, et un paiement effectué un jour ultérieur est attribué à la visite de ce jour-là. `a7s('visitor')` renvoie `null` : un serveur qui signale des paiements envoie donc à la place l’adresse IP et le user agent de l’acheteur, qui ne correspondent que le même jour.

Si vous envoyez aussi les événements via un [proxy sur votre propre domaine](/fr/docs/script), chaque visite arrive avec l’adresse du proxy, et le comptage sans cookie fusionne les visiteurs dont les navigateurs envoient le même user agent.

## Ce qu’A7s ne conserve jamais

- Les adresses IP. Elles sont utilisées pendant le traitement d’une requête et ne sont pas écrites dans la base de données d’analyse.
- Le texte complet du user agent. Seuls le navigateur, le système d’exploitation et l’appareil qu’on en déduit sont conservés.
- Les chaînes de requête, à l’exception de `utm_source`, `utm_medium` et `utm_campaign`.
- Tout ce qui permettrait de suivre une personne d’un site à l’autre.

## Consentement

A7s n’affiche pas de bannière de consentement. Que votre site doive ou non demander le consentement de ses visiteurs dépend des lois qui lui sont applicables et des autres outils qu’il utilise. Cette page et notre [politique de confidentialité](/fr/privacy) décrivent précisément ce qu’A7s conserve, pour que vous puissiez décider ; en mode sans cookie, le script ne stocke rien du tout dans le navigateur.

## Où sont les données

Les statistiques sont stockées sur des serveurs situés aux États-Unis.
