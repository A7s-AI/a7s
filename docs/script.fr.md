---
title: La balise script
description: Ce que fait le script A7s (< 2 Ko), les attributs qu’il lit et la fonction a7s().
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

La deuxième ligne est la balise (`< 2 Ko` compressé en gzip) : placez-la dans le `<head>` de chaque page que vous voulez compter. Avec `defer`, le navigateur affiche d’abord la page. La première ligne, une amorce, est facultative. Elle conserve les appels à `a7s()` que votre code effectue avant le chargement du script, et le script les envoie après sa première page vue.

## Ce qu’il fait

- Il envoie une page vue au chargement d’une page, puis à chaque changement de chemin effectué via l’API History du navigateur, comme le font les applications monopages. Une nouvelle chaîne de requête ou un nouveau `#` sur le même chemin ne constitue pas une nouvelle page (sauf si vous activez `data-hash-routing`). Une page prérendue par le navigateur n’est comptée qu’au moment où quelqu’un la regarde.
- Il conserve un identifiant aléatoire dans le stockage local du navigateur, pour qu’un visiteur qui revient ne soit compté qu’une fois. [Options de confidentialité](/fr/docs/privacy-options) explique son rôle et comment le désactiver.
- Il définit `a7s()` pour vos propres événements, pour les paiements et pour l’identifiant de visiteur.
- Il n’envoie rien depuis `localhost`, `127.0.0.1` ni les autres adresses locales, sauf si la balise porte `data-debug`.

Chaque événement est une petite requête contenant l’adresse de la page, l’adresse de provenance, la largeur de la fenêtre, le fait que le navigateur se déclare ou non automatisé, et l’identifiant de visiteur. Le pays, le navigateur, le système d’exploitation, l’appareil et la source de la visite sont déterminés de notre côté. L’adresse IP n’est pas conservée.

## Attributs

| Attribut | Signification |
| --- | --- |
| `data-site` | La clé du site. Obligatoire. |
| `data-cookieless` | Ne rien conserver dans le navigateur. À utiliser avec le réglage Sans cookie du site ; voir [Options de confidentialité](/fr/docs/privacy-options). |
| `data-debug` | Envoyer aussi depuis `localhost`, et afficher chaque événement dans la console du navigateur. |
| `data-api` | Envoyer les événements à cette adresse plutôt qu’à A7s, pour un proxy sur votre propre domaine. Voir plus bas. |
| `data-outbound-links` | Enregistre automatiquement les clics sur les liens externes `http(s)` en tant qu’événement `outbound` avec `{ url }`. |
| `data-file-downloads` | Enregistre automatiquement les clics sur les liens de fichiers téléchargeables courants (PDF, ZIP, CSV, DMG, etc.) en tant que `file_download` avec `{ url }`. |
| `data-scroll-depth` | Envoie un événement `engagement` conditionné à la visibilité (`{ scroll_depth, engagement_time_ms }`) lorsque le visiteur quitte la page ou change de vue. Exclu du calcul du taux de rebond. |
| `data-hash-routing` | Compte les changements d’ancre `#` comme des pages vues (pour les applications monopages routées par hash). |
| `data-form-submissions` | Enregistre automatiquement les soumissions de `<form>` natifs en tant que `form_submit` avec `{ form }` (en utilisant `data-a7s-form`, `id`, `name` ou le chemin). |

Vous pouvez aussi suivre des clics directement en HTML sans écrire de JavaScript grâce à `data-a7s-event="signup"` (avec les attributs facultatifs `data-a7s-prop-<key>="value"`) — ou via des classes existantes `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, où `+` devient un espace.

## La fonction a7s()

```js
a7s('signup');                                                          // un événement personnalisé
a7s('signup', { plan: 'pro' });                                         // avec des propriétés
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // un paiement
a7s('visitor');                                                         // l'identifiant de visiteur de ce navigateur
a7s('visitor', (id) => {});                                             // idem, même avant le chargement du script
```

[Événements personnalisés](/fr/docs/custom-events) et [Revenus](/fr/docs/revenue) décrivent ces appels.

Sans l’amorce, `a7s` n’existe qu’une fois le script exécuté. Appelez alors la fonction sous la forme `window.a7s?.()`, après l’événement `load` de la page, pour que rien n’échoue si un bloqueur de contenu a arrêté le script :

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

En TypeScript, déclarez-la une fois, par exemple dans `a7s.d.ts` :

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Vos propres visites

Pour exclure vos propres visites des chiffres, ouvrez votre site, puis la console du navigateur, et exécutez :

```js
localStorage.setItem('a7s_ignore', 'true');
```

Dès lors, ce navigateur n’envoie plus rien pour le site. Supprimez l’entrée pour être de nouveau compté.

## Un proxy sur votre propre domaine

Certains bloqueurs de contenu arrêtent les requêtes vers les services d’analyse. Avec `data-api`, le script envoie ses événements à une adresse de votre propre domaine, par exemple `data-api="/a7s/event"`. Cette adresse doit transmettre chaque requête à `https://a7s.ai/api/event`, avec le corps inchangé et l’en-tête `User-Agent` du navigateur, dont A7s a besoin pour distinguer les humains des clients automatisés.

A7s voit alors l’adresse IP de votre proxy au lieu de celle de chaque visiteur. Cela a trois conséquences : la limite de 600 événements par minute depuis une même adresse vers un même site s’applique à tous vos visiteurs ensemble (1 200 par minute si votre proxy est un Cloudflare Worker, dont A7s compte l’adresse séparément pour chaque site), le pays de chaque visite reste vide, et le comptage sans cookie ne peut plus distinguer les visiteurs dont les navigateurs envoient le même user agent, ce qui les fusionne.

## Événements conservés

Un événement n’est conservé que si la page appartient au site : son domaine principal, l’un de ses sous-domaines ou tout **domaine alias** configuré (dans Paramètres du site → Général). Une copie de votre balise sur un domaine sans rapport ne compte rien.

Les navigateurs équipés d’un bloqueur de contenu peuvent arrêter le script ; ces visites ne sont alors pas comptées. La [collecte côté serveur](/fr/docs/server-side) et [l’intégration Cloudflare](/fr/docs/integrations#cloudflare) ne sont pas affectées par les bloqueurs et capturent proprement les robots d’exploration IA automatisés ainsi que les événements serveur vérifiés.
