---
title: Installer avec un agent
description: Un prompt pour Claude Code, Codex ou Antigravity qui ajoute A7s à votre projet.
---

Collez cette consigne dans Claude Code, Codex ou Antigravity. Remplacez les deux occurrences de `SITE_KEY` par la clé publique (`s_…`) affichée sur la page d’installation du site. En mode sans cookie ou avec un proxy, reprenez la balise configurée sur cette page. L’agent peut effectuer l’installation de base sans accès à Internet.

```text
Ma clé de site A7s est SITE_KEY. Ajoutez la mesure d'audience A7s à ce projet.

1. Trouvez où le <head> de chaque page est produit (par exemple app/layout.tsx dans Next.js, index.html dans une application Vite, le modèle de base d'un site rendu côté serveur) et ajoutez ces deux lignes dans le <head>, une seule fois, dans cet ordre :
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   N’ajoute pas d’attribut integrity à cette balise. Le script est mis à jour et les navigateurs refuseraient alors de le charger.
   Utilisez le script configuré. Conservez les réglages de confidentialité, les masques de chemin, la fonction de filtrage et la politique de provenance. Pour la version de confidentialité, changez l’URL et les attributs.
   Le script compte les pages vues tout seul, y compris les changements de route dans les applications monopages. N'ajoutez aucun autre code de pages vues.
   Conservez la CSP, les vérifications du consentement et les attributs personnalisés. Si la documentation est inaccessible, installez et vérifiez uniquement la balise, puis indiquez les étapes omises.
2. Pour les paiements, lisez d’abord https://a7s.ai/fr/docs/revenue.md. Choisissez une seule méthode par commande. Privilégiez un connecteur natif, sinon un webhook personnalisé. À défaut des deux, signalez une seule fois le paiement confirmé avec son montant réel, sa devise et son identifiant de commande.
3. Ne retardez jamais le paiement. Lisez window.a7s?.('visitor') de façon synchrone dans le navigateur avec try/catch. Ajoutez a7s_visitor_id aux métadonnées uniquement pour un identifiant valide de 32 caractères hexadécimaux minuscules. Sinon, omettez ce champ et continuez immédiatement. N’attendez jamais de fonction de rappel.
4. Ignorez cette étape sur les sites statiques. Pour les robots, lisez d’abord https://a7s.ai/fr/docs/server-side.md et intégrez l’exemple adapté à votre environnement au middleware existant. Sans modèle, laissez le serveur en l’état et expliquez pourquoi.
5. Lisez la clé secrète dans la variable d'environnement A7S_SECRET_KEY. Ne la mettez jamais dans le code client ni dans le dépôt ; je définirai la variable moi-même.
6. N'envoyez à A7s ni noms, ni adresses e-mail, ni identifiants d'utilisateur, et ne supprimez pas les autres outils d'analyse.
7. Une fois terminé, listez les fichiers que vous avez modifiés et expliquez-moi comment vérifier que tout fonctionne.
```

## Toute la mise en place depuis une seule adresse

Pour la configuration complète, utilisez le guide en ligne. Remplacez `SITE_KEY` par la clé publique ou supprimez `?site=SITE_KEY` pour que l’agent vous aide à trouver ou à ajouter le site. Pour un site sans cookie, ajoutez `&cookieless=1` à l’URL qui contient votre clé.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

Le guide en anglais demande à l’agent de répondre dans votre langue et d’obtenir votre accord avant d’ajouter des événements personnalisés. MCP est facultatif. Avec les outils nécessaires, l’agent peut ajouter des sites et créer les entonnoirs approuvés. Sinon, il vous donne des liens de confirmation dans A7s. Vos outils d’analyse restent actifs.

## Vérifier le résultat

- L’amorce et la balise figurent dans le `<head>` de chaque page, une seule fois. Une page qui charge la balise deux fois compte chaque vue deux fois.
- La clé de la balise est celle qu’A7s affiche pour ce site.
- La clé secrète se trouve uniquement dans vos variables d’environnement, jamais dans un fichier modifié par l’agent.
- Après le déploiement, ouvrez le site dans un navigateur : la visite apparaît dans le tableau de bord.

Si vous préférez le faire vous-même, suivez le [Démarrage rapide](/fr/docs).

## Démarrer un nouveau projet de zéro ?

Si vous n’avez pas encore de site et souhaitez que votre agent de code crée un nouveau produit de zéro, utilisez [A7s Builder (open-source MIT)](https://builder.a7s.ai/fr/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=fr) ([GitHub](https://github.com/A7s-AI/a7s-builder) · Guide agent : `https://builder.a7s.ai/start.md`). Il intègre d’emblée Cloudflare Workers, D1, R2, les paiements et le suivi A7s.
