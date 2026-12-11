---
title: Installer avec un agent
description: Un prompt pour Claude Code, Codex ou Cursor qui ajoute A7s à votre projet.
---

Un agent de code ajoute A7s à un projet plus vite que vous ne trouverez le bon fichier de mise en page. Collez le prompt ci-dessous dans Claude Code, Codex, Cursor ou tout autre agent qui travaille dans votre dépôt. Remplacez d’abord `SITE_KEY`, sur la première ligne, par votre clé de site ; A7s l’affiche quand vous ajoutez le site.

```text
Ma clé de site A7s est SITE_KEY. Ajoutez la mesure d'audience A7s à ce projet.

1. Trouvez où le <head> de chaque page est produit (par exemple app/layout.tsx dans Next.js, index.html dans une application Vite, le modèle de base d'un site rendu côté serveur) et ajoutez ces deux lignes dans le <head>, une seule fois, dans cet ordre :
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   Le script compte les pages vues tout seul, y compris les changements de route dans les applications monopages. N'ajoutez aucun autre code de pages vues.
2. Si le projet a un parcours de paiement qui se termine sur sa propre page de confirmation ou de remerciement, signalez-y chaque paiement une seule fois :
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   avec le montant réel en unités de la devise (pas en centimes), le code ISO de la devise et l'identifiant de la commande.
3. Si les paiements sont confirmés côté serveur (webhook de paiement), récupérez l'identifiant du visiteur avec window.a7s('visitor', (id) => ...) au début du parcours de paiement, transmettez-le au paiement (par exemple dans ses métadonnées), et faites signaler par le webhook chaque paiement, renouvellement et remboursement comme indiqué sur https://a7s.ai/fr/docs/revenue, avec le même identifiant de commande.
4. Si le site a son propre code serveur ou edge (middleware ou proxy Next.js, Express, Hono, un Cloudflare Worker), signalez les requêtes des clients automatisés comme indiqué sur https://a7s.ai/fr/docs/server-side.
5. Lisez la clé secrète dans la variable d'environnement A7S_SECRET_KEY. Ne la mettez jamais dans le code client ni dans le dépôt ; je définirai la variable moi-même.
6. N'envoyez à A7s ni noms, ni adresses e-mail, ni identifiants d'utilisateur, et ne supprimez pas les autres outils d'analyse.
7. Une fois terminé, listez les fichiers que vous avez modifiés et expliquez-moi comment vérifier que tout fonctionne.
```

## Toute la mise en place depuis une seule adresse

Le prompt ci-dessus s’arrête à la balise et aux revenus. Pour tout le reste, confiez à votre agent le guide, avec la clé de votre site :

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` est écrit pour les agents de code. Il les conduit à travers la balise, les robots IA depuis votre serveur, les événements personnalisés pour les actions qui comptent dans votre produit (l’agent les propose et attend votre accord), les revenus, les entonnoirs (vous recevez un lien par entonnoir et le confirmez dans A7s en un clic), l’import de l’historique de votre ancien outil et le serveur MCP. La page d’installation de chaque site dans A7s copie un prompt qui y renvoie déjà.

## Vérifier le résultat

- L’amorce et la balise figurent dans le `<head>` de chaque page, une seule fois. Une page qui charge la balise deux fois compte chaque vue deux fois.
- La clé de la balise est celle qu’A7s affiche pour ce site.
- La clé secrète se trouve uniquement dans vos variables d’environnement, jamais dans un fichier modifié par l’agent.
- Après le déploiement, ouvrez le site dans un navigateur : la visite apparaît dans le tableau de bord.

Si vous préférez le faire vous-même, suivez le [Démarrage rapide](/fr/docs).
