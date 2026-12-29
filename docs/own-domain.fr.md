---
title: Charger A7s depuis votre propre domaine
description: Servez le script et recevez les événements à une adresse à vous, avec un enregistrement DNS et sans serveur.
---

Certains réseaux n’atteignent pas `a7s.ai`. Les visiteurs qui s’y trouvent ouvrent votre site, mais A7s n’en sait rien. Avec une adresse à vous, comme `s.example.com`, le script et les événements passent par votre domaine : toute personne qui peut ouvrir votre site peut être comptée. A7s gère l’adresse et son certificat. Vous ajoutez un enregistrement DNS.

## Ceci ou un proxy

|  | Domaine personnel (cette page) | [Votre propre proxy](/fr/docs/script) |
| --- | --- | --- |
| Ce que vous configurez | Un enregistrement CNAME | Une route sur votre serveur, Worker ou framework, et un jeton |
| Adresse | Un sous-domaine, comme `s.example.com` | Des chemins de votre site, comme `example.com/js/…` |
| Qui s’en occupe | A7s | Vous |
| À choisir si | Vous voulez que cela marche sans entretien. Cela convient à la plupart des sites | Vous ne pouvez pas ajouter d’enregistrement DNS, ou les requêtes doivent rester sur le même hôte |

Il vous faut l’un des deux, pas les deux. Si vos événements passent déjà par un proxy, laissez-le tel quel.

## Configurer

1. Ouvrez **Paramètres → Charger A7s depuis votre propre domaine**. L’adresse est déjà remplie : `s.` suivi de votre domaine. Changez la première partie si vous utilisez déjà ce nom.
2. Choisissez **Configurer** et reportez l’enregistrement affiché chez votre fournisseur DNS.
3. Laissez la page ouverte ou revenez plus tard. Elle vérifie seule, obtient le certificat et vous dit quand l’adresse est prête. Cela prend en général quelques minutes une fois l’enregistrement visible.
4. Remplacez la balise de script de votre site par la nouvelle.

## Ajouter l’enregistrement DNS

L’enregistrement est le même partout : type `CNAME`, nom `s`, valeur `cname.a7s.ai`. Seuls les noms des champs changent.

| Fournisseur | Où | Champ du nom | Champ de la valeur |
| --- | --- | --- | --- |
| Cloudflare | DNS → Enregistrements → Ajouter un enregistrement | Nom : `s` | Cible : `cname.a7s.ai`, statut du proxy **Avec proxy** (nuage orange) |
| OVHcloud | Domaine → Zone DNS → Ajouter une entrée | Sous-domaine : `s` | Cible : `cname.a7s.ai.` (avec le point final) |
| GoDaddy | Domaine → DNS → Ajouter un enregistrement | Nom : `s` | Valeur : `cname.a7s.ai` |
| Namecheap | Domain List → Manage → Advanced DNS | Host : `s` | Target : `cname.a7s.ai` |
| Amazon Route 53 | Zones hébergées → Créer un enregistrement | Nom de l’enregistrement : `s` | Valeur : `cname.a7s.ai` |

Saisissez seulement `s` comme nom, pas l’adresse complète : la plupart des fournisseurs ajoutent votre domaine. Ce nom ne doit pas avoir d’autre enregistrement. Si `s` est pris, choisissez une autre première partie dans A7s.

## Remplacer la balise

Une fois l’adresse prête, les pages **Paramètres** et **Installation**, les instructions pour agents de code et le serveur MCP donnent la balise avec votre adresse :

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://s.example.com/js/a7s-privacy.js" onerror="…"></script>
```

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

Copiez la balise depuis les paramètres, car sa partie `onerror` est plus longue qu’ici. Si votre adresse ne répond pas, cette partie charge le script depuis `a7s.ai`. La visite n’est comptée qu’une fois. L’ancienne balise fonctionne toujours : rien ne presse et aucune donnée n’est perdue. Dans l’[extrait WordPress](/fr/docs/wordpress), remplacez `https://a7s.ai` dans l’adresse du script par la vôtre. Si votre site envoie une Content-Security-Policy, autorisez votre adresse dans `script-src` et `connect-src`.

En JSX (React, Next.js), omettez l’attribut `onerror`. Il ne sert qu’à charger le script depuis `a7s.ai` quand l’adresse propre au site ne répond pas.

## En cas de problème

| Les paramètres indiquent | Que faire |
| --- | --- |
| L’enregistrement DNS n’est pas encore visible | Comparez le type, le nom et la valeur. Certains fournisseurs mettent des heures. |
| Votre domaine n’autorise pas le certificat | Les enregistrements CAA limitent qui peut émettre des certificats. Ajoutez-en un avec le tag `issue` pour chacune de ces valeurs, ou supprimez les enregistrements CAA : `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, `ssl.com`. |
| La protection de votre domaine bloque les visiteurs | Désactivez le mode Under Attack de Cloudflare, ou ajoutez pour l’adresse une règle de configuration avec le niveau de sécurité **Essentially Off**. Vérifiez aussi les règles de pare-feu, anti-robots et de limitation. |
| Autre chose répond | Le nom pointe encore vers un autre serveur. Remplacez cet enregistrement ou choisissez un autre nom. |

## Retirer l’adresse

1. Dans la balise de votre site, remplacez votre adresse par `a7s.ai`, puis publiez.
2. Choisissez **Retirer l’adresse** dans les paramètres et confirmez. Les pages qui s’en servent encore n’envoient plus de données.
3. Supprimez l’enregistrement DNS.

## Bon à savoir

- L’adresse doit être un sous-domaine du domaine du site. Le domaine lui-même, `www` et les adresses utilisées par votre site sont refusés, car l’enregistrement rendrait le site inaccessible.
- Les sites d’un même espace de travail et du même domaine peuvent partager une adresse. Des espaces différents ne le peuvent pas.
- Une adresse sans son enregistrement DNS est retirée au bout de 7 jours. Vous pourrez la configurer à nouveau.
- A7s continue de vérifier l’adresse. Si elle tombe, le tableau de bord et les paramètres le signalent, et les nouveaux codes d’installation utilisent `a7s.ai` en attendant.
- Les bloqueurs de contenu peuvent aussi bloquer par chemin. Cette fonction concerne les réseaux qui n’atteignent pas `a7s.ai`.
