---
title: Revenus
description: Signalez les paiements depuis le navigateur ou depuis votre serveur, et voyez ce que rapporte chaque source.
---

Quand vous signalez un paiement, A7s le rattache au visiteur qui a payé, et donc à la source qui l’a amené : un moteur de recherche, un assistant IA, une newsletter, un lien sur un autre site. Les rapports affichent alors les revenus à côté des visiteurs.

Il y a deux façons de signaler un paiement. Le navigateur convient à un parcours de paiement qui se termine sur votre propre page de confirmation. Votre serveur convient aux paiements confirmés par un webhook, aux renouvellements et aux remboursements, et seul votre serveur peut garantir un paiement : n’importe qui peut en envoyer un depuis un navigateur avec la clé de votre site. Dès que votre serveur signale des paiements, ceux qui sont envoyés depuis le navigateur sont ignorés pour ce site. Une commande que le navigateur avait signalée auparavant ne compte qu’une fois, à condition que votre serveur la signale avec le même identifiant de commande.

## Depuis le navigateur

Sur la page qui confirme le paiement, une fois par commande :

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Propriété | Signification |
| --- | --- |
| `amount` | Le montant payé, en unités de la devise : `19.99`, pas `1999`. |
| `currency` | Le code ISO 4217 à trois lettres, en majuscules ou en minuscules : `EUR`, `usd`, `CNY`. |
| `orderId` | Votre identifiant de commande. Facultatif, mais envoyez-le : une page de remerciement rechargée ne compte alors qu’une fois, tout comme une commande que votre serveur signale aussi. |

N’envoyez l’appel qu’une fois le paiement réussi. Un appel sans montant ni devise valides n’est pas envoyé ; avec [`data-debug`](/fr/docs/script), la console du navigateur en donne la raison. Les paiements signalés depuis un navigateur automatisé qui n’est pas un agent IA, comme un test de votre parcours de paiement, ne sont pas comptés.

## Depuis votre serveur

Les paiements confirmés par un webhook, les renouvellements et les remboursements sont envoyés à la même adresse que la [collecte côté serveur](/fr/docs/server-side), avec la clé secrète du site :

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Champ | Signification |
| --- | --- |
| `kind` | `payment`, `renewal` ou `refund`. Obligatoire. |
| `order_id` | Votre identifiant de la commande ou de la facture, 256 caractères au plus. Obligatoire. |
| `amount` | En unités de la devise. Un remboursement peut être envoyé avec l’un ou l’autre signe. Obligatoire. |
| `currency` | Le code ISO 4217 à trois lettres. Obligatoire. |
| `visitor` | L’identifiant de visiteur de l’acheteur, issu du navigateur ; voir plus bas. |
| `t` | Le moment de l’opération, en secondes Unix ; maintenant s’il est absent. Ancienneté maximale : 7 jours. |
| `ip`, `ua` | Sur un site sans cookie, à la place de `visitor` : l’adresse IP et le user agent de l’acheteur. |

Signaler de nouveau le même `kind` et le même `order_id` ne change rien : un webhook reçu deux fois ne pose donc pas de problème, et un remboursement se range à côté de son paiement. Les paiements peuvent partager une requête avec des [événements de robots d’exploration](/fr/docs/server-side). A7s répond `202` en indiquant ce qu’il a conservé, par exemple `{"accepted": 1, "dropped": 0}`.

### Transmettre le visiteur pendant le paiement

Pour un paiement confirmé par votre serveur, A7s ne sait qui a payé que si le navigateur le lui indique. `a7s('visitor')` renvoie l’identifiant de visiteur de ce navigateur :

```js
const visitor = a7s('visitor'); // un identifiant de 32 caractères, ou null sur un site sans cookie
```

`a7s('visitor', (id) => {})` fait de même avec une fonction de rappel, et fonctionne aussi avant le chargement du script grâce à l’[amorce](/fr/docs/script). Transmettez l’identifiant au parcours de paiement, par exemple dans les métadonnées de la commande chez votre prestataire de paiement, et renvoyez-le comme `visitor` quand votre webhook signale le paiement.

Un [site sans cookie](/fr/docs/privacy-options) n’a pas d’identifiant de visiteur. Envoyez à la place l’`ip` et l’`ua` de l’acheteur, relevés au début du parcours de paiement ; A7s retrouve alors la visite, mais seulement le même jour (UTC).

## Attribution des paiements

Un paiement est attribué au premier contact du visiteur, c’est-à-dire à la source et à la page qui l’ont amené la première fois, ainsi qu’à la visite au cours de laquelle il a été effectué. Le premier contact est conservé 90 jours, et jusqu’à 400 jours après chaque paiement, pour que les renouvellements le retrouvent encore. A7s commence à conserver les premiers contacts dès le premier paiement d’un site ; avant cela, un paiement est attribué à la visite au cours de laquelle il a été effectué. Un site conserve les premiers contacts de 5 000 nouveaux visiteurs par jour au plus, et de 50 000 au plus une fois que votre serveur signale des paiements ; le paiement d’un visiteur au-delà de cette limite est attribué à la visite au cours de laquelle il a été effectué.

Un paiement envoyé par votre serveur sans identifiant de visiteur (ou, sur un site sans cookie, sans `ip` ni `ua`) compte dans les totaux, mais n’est attribué à aucune source.

## Devises

Toutes les devises ISO 4217 sont acceptées. Les rapports affichent des dollars américains, convertis au taux de référence de la Banque centrale européenne du jour du paiement. Une devise que la Banque ne cote pas est conservée, mais elle n’a pas de valeur en dollars et n’entre pas dans les totaux en dollars.

## Ce qu’il ne faut pas envoyer

N’utilisez pas une adresse e-mail ou un identifiant client comme identifiant de commande, et n’envoyez jamais de données de carte bancaire, de noms ni d’adresses.

## Connecteurs de paiement natifs (Stripe, Creem, Waffo, Dodo Payments)

Dans **Paramètres du site → Paiements**, connectez **Stripe**, **Creem**, **Waffo Pancake** ou **Dodo Payments** sans code : webhooks signés enregistrés automatiquement, **rétro-synchronisation sur 365 jours** et Live Delivery Inspector. Voir [Intégrations](/fr/docs/integrations).
