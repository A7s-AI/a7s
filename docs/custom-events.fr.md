---
title: Événements personnalisés
description: Comptez les inscriptions, les téléchargements et d’autres actions avec a7s().
---

Les pages vues sont comptées automatiquement. Tout ce que vous voulez compter d’autre, vous le nommez et l’envoyez :

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Envoyez l’événement là où l’action réussit : une fois l’inscription acceptée, pas au clic sur le bouton. Les appels faits avant le chargement du script nécessitent l’amorce présentée dans [La balise script](/fr/docs/script).

## Noms et propriétés

- Un nom compte au plus 64 caractères ; au-delà, il est tronqué. Utilisez partout le même nom pour la même action, et ne le changez plus : un événement renommé repart de zéro.
- `pageview` et `revenue` sont réservés. Les paiements passent par [Revenus](/fr/docs/revenue).
- Un événement peut porter jusqu’à 16 propriétés. Les valeurs peuvent être des chaînes, des nombres ou des booléens ; elles sont envoyées sous forme de texte de 256 caractères au plus, et les autres valeurs sont ignorées.
- Ne mettez jamais de données personnelles dans un nom ou une propriété : ni noms, ni adresses e-mail, ni numéros de téléphone, ni identifiants de compte. A7s n’en a pas besoin, et les [conditions d’utilisation](/fr/terms) l’interdisent.

Les événements sont comptés par nom, séparément pour les humains et pour l’IA, et chaque rapport peut être filtré par événement.

## Exemples

Un bouton en React :

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Un formulaire qui ne signale la réussite qu’une fois la demande acceptée par le serveur :

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Facturation

Les événements personnalisés ne sont pas décomptés de votre offre. Chaque mois civil (UTC), un espace de travail peut enregistrer en événements personnalisés jusqu’à dix fois son quota mensuel de pages vues. Au-delà, A7s n’enregistre plus d’événements personnalisés jusqu’au début du mois suivant ou jusqu’à ce qu’une offre supérieure relève la limite ; les pages vues et les paiements continuent d’être enregistrés. Voir [Offres et limites](/fr/docs/plans-and-limits).
