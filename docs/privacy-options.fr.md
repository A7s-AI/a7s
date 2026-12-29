---
title: Options de confidentialité
description: Filtrez les URL dans le navigateur, masquez les chemins dynamiques et choisissez comment reconnaître les visiteurs récurrents.
---

## Filtrer les URL avant l’envoi

Le filtrage des URL, le stockage de l’identifiant de visiteur et le consentement se règlent séparément. Même sans cookies, les scripts d’origine `a7s.js` et `a7s-quality.js` peuvent envoyer l’URL complète de la page, avec sa requête et son fragment, ainsi que l’adresse de provenance fournie par le navigateur. Remplacez le script et redéployez le site. Les nouveaux attributs seuls n’agissent pas sur les fichiers d’origine.

Pour mesurer les campagnes, choisissez `standard`. Si vous n’avez besoin ni des campagnes ni des sites référents, choisissez `strict`. Les deux modes conservent l’origine et le chemin, retirent le fragment et comptent la visite même après suppression des paramètres.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**N’ajoutez pas d’attribut `integrity` à cette balise.** Le navigateur compare alors le fichier à une empreinte fixe : après notre prochaine mise à jour, il refuserait le script et vos données s’arrêteraient.

`standard` conserve jusqu’à cinq champs de campagne (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) et seulement l’origine du référent. Les identifiants de clic publicitaire reconnus sont remplacés par un indicateur tel que `gclid=1`. Les autres paramètres, y compris `ref` et `source`, sont supprimés. `strict` retire la requête entière et le référent. Davantage de visites peuvent alors apparaître en accès direct.

Un site de voyages peut ainsi garder le nom de la campagne et retirer le terme de recherche sans perdre la visite.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

Pour retirer toute la requête et le référent, utilisez `data-url-privacy="strict"`. Les filtres s’appliquent aux routes des SPA, aux événements automatiques ou personnalisés et aux revenus. Pour mesurer la qualité du trafic, utilisez `a7s-quality-privacy.js` avec les mêmes attributs.

Conservez uniquement les valeurs UTM que vous maîtrisez. Les chemins et les valeurs autorisées peuvent aussi contenir des données personnelles. Cette balise conserve deux champs UTM, supprime le référent et masque les segments dynamiques de deux chemins.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

La règle `/orders/:id` transforme `/orders/42/items` en `/orders/:id/items`. Elle compare des segments entiers en début de chemin et respecte la casse. Utilisez jusqu’à 32 motifs séparés par des virgules, de 256 caractères chacun au maximum, sans barre oblique finale. Chacun doit avoir un paramètre comme `:id`. Un motif invalide peut bloquer l’envoi.

Pour retirer une propriété ou annuler un événement, définissez une fonction globale synchrone dans votre JavaScript **avant** le script de mesure. Ajoutez `data-before-send="filterA7s"` à la balise. Indiquez uniquement le nom de la fonction, sans parenthèses ni point. Si votre propre code insère la balise, par exemple après le consentement, n’y ajoutez pas non plus `integrity`.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

La fonction reçoit `name`, `url`, `referrer` et `props` après filtrage. Gardez le nom intact. Vous pouvez modifier l’URL absolue de même origine ou les propriétés, puis renvoyer l’événement. L’URL est à nouveau filtrée. Renvoyez `null` ou `false` pour annuler l’envoi.

> **Avertissement :** En cas de fonction absente, d’erreur, de promesse ou de résultat invalide, l’envoi est ignoré silencieusement. **Ne définissez jamais cette fonction uniquement pour les utilisateurs connectés, sinon tous les visiteurs non connectés seront ignorés et le site entier cessera d’être compté.** Définissez-la sur chaque page afin qu’elle renvoie l’événement pour les visiteurs ordinaires et `null` pour les visites à exclure.

## Vérifier les requêtes

Dans l’onglet Réseau du navigateur, inspectez le chargement du script et `/api/event` à la première visite, après un changement de route dans une SPA et lors d’un événement personnalisé. Vérifiez la page (`u`), le référent (`r`), les propriétés (`p`) et l’en-tête HTTP `Referer`. `referrerpolicy="no-referrer"` couvre le chargement du script. Le script de confidentialité omet aussi cet en-tête lors de l’envoi des événements, même avec un proxy de même origine.

La base de statistiques conserve l’hôte et le chemin de la page, les champs UTM disponibles et, pour les référents externes, l’hôte et le chemin éventuellement fourni. L’adresse enregistrée ne contient pas la requête brute. Avec les scripts d’origine ou les événements du serveur, `ref` ou `source` peuvent indiquer la source en l’absence de `utm_source`. Les noms de paramètres publicitaires peuvent influer sur le canal attribué.

Évitez les données personnelles dans les noms d’événements, les propriétés et les URL. Masquez explicitement les chemins sensibles. Filtrez séparément les événements envoyés par votre serveur et les journaux du proxy. Conservez vos contrôles de consentement. Les changements s’appliquent uniquement aux requêtes futures.

## Par défaut : un identifiant de visiteur aléatoire

Par défaut, le script conserve un identifiant aléatoire dans le stockage local du navigateur, sous le nom `a7s_vid`, pour qu’un visiteur qui revient le lendemain soit compté comme le même visiteur. L’identifiant est créé dans le navigateur et ne dit rien de la personne. A7s ne conserve qu’un hachage irréversible de cet identifiant combiné au site : le même navigateur a donc des identifiants sans rapport entre eux sur deux sites.

C’est grâce à lui que les visiteurs récurrents, les visites sur plusieurs jours et l’attribution des paiements à la première source sont exacts. `a7s('visitor')` renvoie l’identifiant, pour que votre serveur puisse désigner l’acheteur quand il [signale un paiement](/fr/docs/revenue).

## Mode sans cookie

Certains sites ne doivent rien conserver dans le navigateur. Pour eux :

1. Ajoutez `data-cookieless` à la balise :

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. Activez **Sans cookie** dans les paramètres du site, pour qu’un identifiant envoyé par une page qui porte encore l’ancienne balise soit ignoré.

Le script ne stocke alors rien. Un visiteur est reconnu grâce au hachage d’une valeur aléatoire renouvelée chaque jour à minuit UTC, du site, de l’adresse IP et du user agent. L’ancienne valeur quotidienne est détruite : la même personne ne peut donc pas être reliée d’un jour à l’autre, et le hachage ne permet pas de retrouver une adresse.

Ce à quoi vous renoncez : un visiteur qui revient un autre jour compte comme un nouveau visiteur, et un paiement effectué un jour ultérieur est attribué à la visite de ce jour-là. `a7s('visitor')` renvoie `null` : un serveur qui signale des paiements envoie donc à la place l’adresse IP et le user agent de l’acheteur, qui ne correspondent que le même jour.

Si vous envoyez des événements via un [proxy propriétaire de confiance](/fr/docs/script) avec `X-A7s-Proxy-Token` et `X-A7s-Client-IP`, le mode sans cookie retrouve un hachage quotidien salé fondé sur l’adresse IP réelle de chaque visiteur. Seuls les anciens proxys sans jeton (qui omettent `X-A7s-Proxy-Token`) arrivent avec l’adresse du proxy et fusionnent les visiteurs partageant le même user agent.

## Événements qui n’ont pas pu être transmis

Quand une requête échoue ou que notre serveur répond par une erreur, le script renvoie l’événement : après quelques secondes, puis de moins en moins souvent, et sur la prochaine page de votre site si le visiteur est parti. D’ici là, l’événement attend dans le stockage local sous `a7s_q_` suivi de la clé de votre site, avec un maximum de 30 événements pendant 24 heures au plus. Le filtrage des URL, les masques de chemin et votre fonction d’événement lui ont déjà été appliqués. Chaque événement porte un numéro aléatoire : il n’est compté qu’une fois, même s’il arrive deux fois, et il est compté au moment où il s’est produit.

Avec `data-cookieless`, rien n’est écrit dans le navigateur : les événements attendent uniquement dans la page ouverte. Activer `a7s_ignore` supprime aussi les événements en attente.

## Garanties de confidentialité du proxy propriétaire de confiance

- **Géolocalisation uniquement locale — jamais envoyée à des API tierces :** Lorsque votre proxy fournit des en-têtes géographiques explicites valides (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), A7s les utilise en priorité. S’ils sont absents — ou si la région/ville doit être complétée au sein du même pays — A7s résout `X-A7s-Client-IP` localement sur nos serveurs via la base intégrée **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). Les adresses IP des visiteurs ne sont jamais transmises à des API externes de géolocalisation.
- **Aucun stockage d’IP brute et limitation par HMAC irréversible :** En mode proxy, A7s hache les compteurs de limite de débit (IPv4 ou IPv6 `/64`) avec une clé HMAC unidirectionnelle et n’écrit jamais d’adresse IP brute dans les événements d’analyse, les revenus ni les journaux applicatifs. Les journaux d’accès d’un CDN en amont ou de votre propre reverse proxy restent soumis à vos propres règles de conservation.
- **Jetons de proxy stockés uniquement sous forme de hachage :** Le jeton de proxy du site n’est affiché qu’une seule fois lors de sa génération ou rotation. A7s ne conserve en base qu’un hachage irréversible et un court préfixe, jamais le jeton en clair.

## Ce qu’A7s ne conserve jamais

- Les adresses IP. Elles sont utilisées pendant le traitement d’une requête et ne sont pas écrites dans la base de données d’analyse.
- Le texte complet du user agent. Seuls le navigateur, le système d’exploitation et l’appareil qu’on en déduit sont conservés.
- Tout ce qui permettrait de suivre une personne d’un site à l’autre.

## Consentement

A7s n’affiche pas de bannière de consentement. Que votre site doive ou non demander le consentement de ses visiteurs dépend des lois qui lui sont applicables et des autres outils qu’il utilise. Cette page et notre [politique de confidentialité](/fr/privacy) décrivent précisément ce qu’A7s conserve, pour que vous puissiez décider ; en mode sans cookie, le script ne stocke rien du tout dans le navigateur.

## Où sont les données

Les statistiques sont stockées sur des serveurs situés aux États-Unis.
