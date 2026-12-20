---
title: SEO & Intelligence de croissance IA
description: Auditez l’accès des robots IA, lancez des audits Live Lighthouse asynchrones avec Core Web Vitals et Copy Fix Prompt, et explorez la démo en lecture seule.
---

Chaque site dans **A7s Analytics** dispose de deux modes dans sa barre supérieure : **Analytics** pour le trafic en direct, les parcours visiteurs, les entonnoirs et les revenus, et **SEO & AI** pour l’explorabilité technique, le suivi des positions, la visibilité IA et la vitesse des pages.

Vous souhaitez explorer le flux complet avant de vous connecter ? Ouvrez la [démo SEO & AI en lecture seule](/fr/share/demo/seo-ai) pour `demo.a7s.ai`.

## Six modules dans SEO & AI

Passez en mode **SEO & AI** depuis la barre supérieure d’un site, ou ouvrez le menu déroulant adjacent pour accéder directement à un module. A7s mémorise la dernière sous-page SEO & AI ouverte pour chaque site.

| Module | Chemin | Contenu |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | Mentions de marque, part de citations et suivi sur les moteurs IA. |
| **Keywords & SEO** | `.../seo` | Recherche de mots-clés, SERP en direct, concurrents et profil de backlinks. |
| **Rank Tracking** | `.../rank-tracking` | Positions Google quotidiennes et à la demande avec suivi des AI Overviews. |
| **AEO & Speed** | `.../audit` | Règles robots IA (`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** & Core Web Vitals, et IndexNow. |
| **Reports & Memory** | `.../reports` | Mémoire persistante du site et rapports HTML partageables. |
| **Copilot** | `.../chat` | Assistant de croissance IA plein écran reliant analytique, Search Console, Cloudflare et outils SEO. |

## Navigation rapide et raccourcis

Accédez rapidement à **AEO & Speed** et **Live Lighthouse** depuis plusieurs endroits du tableau de bord :

- **Sélecteur de mode & menu** : Cliquez sur **SEO & AI** pour rouvrir votre dernière sous-page, ou ouvrez le menu pour choisir l’un des six modules ou le raccourci épinglé **Live Lighthouse Audit** (`.../audit#lighthouse`).
- **Palette de commandes (`⌘K`)** : Recherchez `lighthouse`, `speed`, `aeo`, `cwv` ou `rank tracking` pour ouvrir directement la section voulue.
- **Ancres de section sur AEO & Speed** : Accédez directement à `#ai-bots` (**AI Crawlers**), `#lighthouse` (**Live Lighthouse**), `#findings` (**Findings**) ou `#indexnow` (**IndexNow & GSC**).
- **Liens contextuels** : Présents dans la liste **Sites**, l’écran d’attente du premier événement, les panneaux **AI Traffic** et **Cloudflare**, ainsi que sur les cartes Lighthouse de **Copilot**.

## Audits Live Lighthouse asynchrones

Ouvrez **AEO & Speed → Live Lighthouse** (`#lighthouse`) pour auditer toute page publique de votre site en mode **Mobile** ou **Desktop**.

### Exécution asynchrone et persistance

- **Suivi en arrière-plan** : Le lancement crée une tâche asynchrone interrogée toutes les 2,5 secondes (jusqu’à ~2,5 minutes côté navigateur, avec 130 secondes accordées aux pages plus lentes). Changer d’onglet n’annule pas l’audit en cours.
- **Sauvegarde par site** : Les résultats terminés sont enregistrés par site ; un rechargement affiche immédiatement les derniers scores Mobile/Desktop, Core Web Vitals, problèmes et horodatage.

### Crédits, cache 24 heures et permissions

- **Vérifications AEO gratuites** : Les explorations AEO standard (`robots.txt`, `/llms.txt`, données structurées, hygiène technique) et les envois IndexNow coûtent **0 crédit**.
- **Coût Live Lighthouse** : Une nouvelle vérification Live Lighthouse consomme **4 crédits**.
- **Cache 24 heures** : Relancer la même URL avec la même stratégie sous **24 heures** dans le même espace de travail utilise le cache pour **0 crédit**.
- **Aucun débit en cas d’échec** : Si la page expire, bloque les tests automatisés ou si le service d’audit est momentanément occupé ou indisponible, **aucun crédit n’est déduit**.
- **Membres en lecture seule** : Les lecteurs peuvent consulter les audits enregistrés et copier les prompts de correction, mais ne peuvent pas lancer d’analyses payantes ni modifier les réglages. Consultez [Offres et limites](/fr/docs/plans-and-limits) pour les quotas mensuels de crédits.

## Core Web Vitals et problèmes exploitables

Chaque résultat Live Lighthouse enrichi affiche :

- **Scores par catégorie** : Performance, Accessibility, Best Practices et SEO (0–100).
- **Bandeau Core Web Vitals** avec statut (**Good**, **Needs improvement**, **Poor**) :
  - **LCP** : Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP** : Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS** : Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT** : Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index** : Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **Liste de problèmes priorisés** : Audits en échec classés par gravité (**Critical** et **Warning**) avec gains estimés en temps et en octets ainsi que les ressources concernées.

## Flux Copy Fix Prompt

Transformez les résultats Lighthouse en correctifs ciblés avec votre agent de code :

1. Lancez ou ouvrez un audit **Live Lighthouse** enregistré dans **AEO & Speed**.
2. Cliquez sur **Copy Fix Prompt** pour copier un prompt structuré couvrant tous les problèmes prioritaires, utilisez **Preview** pour le vérifier avant copie, ou copiez un prompt pour un seul problème depuis sa ligne.
3. Collez-le dans **Claude Code**, **Codex** ou **Cursor** afin que l’agent identifie la cause racine et applique des corrections minimales.
4. Déployez puis relancez un audit après expiration du cache pour vérifier l’amélioration.

Votre agent peut aussi appeler `run_page_lighthouse` via le [serveur MCP](/fr/docs/mcp) (requiert `intelligence:spend`, 4 crédits, 0 crédit en cas de cache 24h dans l’espace de travail).

## Démo officielle en lecture seule

La démo publique officielle (`/fr/share/demo`) inclut une vitrine **SEO & AI** en lecture seule à l’adresse [/fr/share/demo/seo-ai](/fr/share/demo/seo-ai) :

- Basculez entre les six modules via `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports` ou `?tab=chat` (et `#lighthouse` sur l’onglet `audit`).
- La consultation des données simulées `demo.a7s.ai`, le changement d’onglet et la copie des Fix Prompts fonctionnent librement sans compte ; les actions en direct invitent à se connecter sur votre propre site.
- Cette vitrine est strictement réservée au site officiel `/share/demo` : les liens partagés des clients n’exposent pas SEO & AI, et `?embed=true` est désactivé sur `/share/demo/seo-ai`.

## Documentation associée

- [Intégrations](/fr/docs/integrations) : Connectez Google Search Console et Cloudflare pour enrichir SEO & AI avec les clics organiques et les robots en bordure.
- [Serveur MCP & Ask AI](/fr/docs/mcp) : Utilisez `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse` et 43 autres outils natifs depuis votre agent.
- [Offres et limites](/fr/docs/plans-and-limits) : Quotas mensuels de crédits SEO & AI par offre.
