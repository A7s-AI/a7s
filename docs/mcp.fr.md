---
title: Serveur MCP d’analytics web pour Claude Code, Codex et Cursor
navTitle: Serveur MCP
description: Serveur MCP distant officiel d’A7s pour les statistiques web. Interrogez Claude Code, Codex, Cursor ou ChatGPT sur le trafic, les robots d’IA, les revenus, les entonnoirs et Google Search Console.
---

Le serveur MCP distant officiel d’A7s permet à Claude Code, Codex, Grok Build (anciennement Cursor), ChatGPT et d’autres outils d’IA d’interroger vos statistiques web : trafic humain et robots d’IA, revenus par source, entonnoirs et données Google Search Console. Connectez-vous à `https://a7s.ai/mcp` via OAuth ou une clé API, sans aucun serveur local à exécuter.

L’adresse du serveur MCP est :

```text
https://a7s.ai/mcp
```

<div id="connecter-un-assistant"></div>

## Connecter MCP

La plupart des assistants se connectent avec cette seule adresse. Lorsque vous l’ajoutez, l’assistant ouvre une page d’autorisation A7s : connectez-vous, choisissez l’espace de travail auquel il peut accéder, puis cliquez sur **Autoriser (Allow)** (voir [Connexion et autorisations](#se-connecter)).

### Pas encore de compte ou de site A7s ?

- **Compte gratuit lors de la connexion** : lors de votre première connexion, A7s vous redirige vers la page de connexion (`/auth/login`). Connectez-vous avec Google ou un code de vérification par e-mail pour créer automatiquement un compte gratuit — A7s vous renvoie ensuite vers l’écran de consentement OAuth pour choisir votre espace de travail et cliquer sur **Autoriser (Allow)**.
- **Ajouter et installer votre site depuis le chat** : une fois connecté, demandez à votre IA *« Ajoute mon site à A7s et installe le suivi »*. Avec OAuth `site:write` et un rôle autorisé à ajouter des sites, l’agent appelle `create_site`, suit `https://a7s.ai/agent.md` pour installer la balise, puis vérifie avec `get_install_status` après déploiement que les événements arrivent bien.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Exécutez ensuite `/mcp` dans Claude Code, choisissez `a7s` et connectez-vous.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex ouvre la page de connexion dans votre navigateur. Si ce n’est pas le cas, exécutez `codex mcp login a7s`.

### Orca

Ajoutez A7s une seule fois dans Orca et tous les agents de cet ordinateur ou de ce serveur Orca distant partagent la connexion ([documentation MCP Orca](https://www.orca.dev/docs/agents/mcp-servers)) :

1. Ouvrez **Settings → MCP servers**, cliquez sur **Add a server** puis choisissez **Custom server**.
2. Collez `https://a7s.ai/mcp` et cliquez sur **Add**.
3. Cliquez une fois sur **Sign in** dans Orca pour terminer l’authentification OAuth.

Exécutez `orca mcp list --json` pour vérifier les serveurs configurés sur l’hôte. Pour activer ces serveurs pour un bot Orca, activez **Your MCP servers** dans les réglages **Tools** du bot.

Vous pouvez aussi [ouvrir l’assistant de croissance A7s (version chinoise) dans Orca](https://share.orca.dev/bots/share/4bb81783633a41858c4f40d10f5092cb). Lors de l’importation, autorisez-le à utiliser les outils `a7s`. Dans les réglages des outils de l’assistant, connectez-vous à votre propre compte A7s, puis envoyez `帮我看看网站` (« Analyse mon site »). Si les données suffisent, l’assistant suggère une action. À vous de décider de la suite. Vous pouvez activer séparément les rapports hebdomadaires et les vérifications quotidiennes.

### Grok Build (anciennement Cursor)

Cursor a été renommé **Grok Build** le 30 novembre 2026 ([annonce](https://grok.com/news/cursor-is-now-grok-build), [documentation MCP Grok Build](https://docs.grok.com/build/agents-window/mcp)). L’Agents Window lit `.cursor/mcp.json` (projet) ou `~/.cursor/mcp.json` (global), et la TUI Grok Build lit également `.cursor/mcp.json` par compatibilité (ou utilisez `grok mcp add`) :

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

Grok Build se connecte via OAuth lors de la connexion au serveur.

<div id="claudeai-et-claude-desktop"></div>

### Claude (claude.ai et Claude Desktop)

Dans claude.ai ou Claude Desktop, ouvrez **Paramètres → Connecteurs** (Settings → Connectors), choisissez **Ajouter un connecteur personnalisé** (Add custom connector), nommez-le **A7s** et saisissez `https://a7s.ai/mcp`. Claude ouvre la page de connexion ; une fois l’accès autorisé, les outils sont disponibles dans vos conversations.

### ChatGPT

Dans ChatGPT sur le web, ouvrez [Plugins](https://chatgpt.com/plugins), sélectionnez le bouton « + » puis **Add custom MCP server**. Nommez-le **A7s**, saisissez `https://a7s.ai/mcp` comme **Server URL** et choisissez **OAuth**. Consultez l’avertissement de sécurité, sélectionnez **Create as a plugin**, puis installez-le. Dans une conversation, tapez `@` et choisissez A7s. Voir le [guide OpenAI des serveurs MCP personnalisés](https://developers.openai.com/api/docs/guides/custom-mcp-server).

### Antigravity

Ajoutez A7s à `mcpServers` dans `mcp_config.json` sans supprimer vos autres serveurs ([configuration MCP Antigravity](https://antigravity.google/docs/ide/mcp)) :

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

Enregistrer le fichier ne suffit pas : il faut encore vous connecter. Dans l’application Antigravity, ouvrez **Plugins → Installed** et cliquez sur **Authenticate** à côté de `a7s` sous MCP Servers ; dans la CLI Antigravity, exécutez `/mcp` et choisissez `a7s`. Acceptez dans le navigateur et, si un code s’affiche, collez-le dans Antigravity.

### VS Code

Dans `.mcp.json` à la racine de votre espace de travail (ou dans `~/.copilot/mcp-config.json` pour le partager entre tous vos espaces de travail) :

```json
{
  "mcpServers": {
    "a7s": {
      "type": "http",
      "url": "https://a7s.ai/mcp",
      "tools": ["*"]
    }
  }
}
```

VS Code vous demande de vous connecter lors du premier démarrage du serveur. L’ancien format `.vscode/mcp.json` est obsolète et sera retiré en février 2027 — voir la [référence de configuration MCP de VS Code](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

<div id="autres-clients"></div>

### Autres clients (OpenClaw, agents personnalisés)

Tout client MCP utilisant Streamable HTTP peut se connecter via OAuth 2.1 ou avec [une clé API](#avec-une-clé-api).

Vérifié dans le [répertoire Glama MCP Connectors](https://glama.ai/mcp/connectors/ai.a7s/a7s) :

[![Connecteur MCP A7s.ai (A7s Analytics)](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

<div id="se-connecter"></div>
<div id="autorisations-et-quotas"></div>

## Connexion et autorisations

MCP et l’[API HTTP](/fr/docs/api) lisent exactement les mêmes chiffres que le tableau de bord. Les clés API commencent avec `stats:read` ; en OAuth, les options d’écriture et de consommation de crédits apparaissent séparément sur l’écran de consentement.

| Autorisation | Disponibilité et comportement |
| --- | --- |
| `stats:read` | Base : 20 outils essentiels pour consulter les données autorisées (trafic, sessions, entonnoirs, état d’installation, revenus, GSC, Cloudflare et annotations). Les requêtes concernées comptent dans le quota mensuel MCP/API. |
| `site:write` | Écritures à 0 crédit : annotations, entonnoirs, contexte, mots-clés, rapports, audits AEO et IndexNow (`create_annotation` compte toujours dans le quota mensuel de requêtes). En OAuth, active aussi `create_site` si le membre a le droit d’ajouter des sites. |
| `intelligence:spend` | 9 outils facturés en crédits. Vérifiez l’estimation et le plafond quotidien MCP puis obtenez un accord avant exécution. L’estimation et le débit réel sont affichés séparément. |

L’une ou l’autre des autorisations supplémentaires débloque 7 outils de lecture Growth (dont l’estimation) ainsi que `get_credit_balance`, qui peut synchroniser le solde à 0 crédit. Une clé API complète voit 45 outils et un compte OAuth éligible avec les deux autorisations peut en voir jusqu’à 46.

Avec OAuth, l’écriture est présélectionnée si le rôle dans l’espace de travail le permet et si le client la demande. Les dépenses sont désactivées au départ. Si un client éligible demande à la fois `site:write` et `intelligence:spend`, l’activation des dépenses sélectionne aussi l’écriture, qui reste cochée tant que les dépenses sont actives. Un client qui ne demande qu’une des deux autorisations ne peut recevoir que celle-là. Un rôle sans accès en écriture aux sites ne peut obtenir aucune des deux. Les clés API démarrent avec `stats:read` et permettent d’activer chaque autorisation supplémentaire séparément. L’accès aux sites, les intégrations et l’abonnement restent applicables. Demandez à votre agent de solliciter votre accord avant toute écriture. Le quota mensuel de requêtes et les crédits A7s sont deux budgets distincts.

Pour estimer le coût de `explore_ai_prompt`, appelez `estimate_action_credits` avec `action: "prompt_explorer_chatgpt"` et indiquez en `quantity` le nombre de moteurs distincts (1–4). Cette estimation est un maximum. Chaque modèle distinct n’est facturé que s’il renvoie une réponse exploitable ou une citation HTTP(S) publique valide. Réutilisez le même UUID `idempotency_key` lors d’un renvoi de la même requête. Après un succès partiel, sélectionnez uniquement les modèles en échec pour une nouvelle comparaison. Les réponses vides et les liens inutilisables ne comptent pas. Une citation Markdown numérotée compte si elle pointe vers une adresse HTTP(S) publique valide. Une nouvelle comparaison avec les mêmes paramètres peut entraîner une nouvelle facturation des résultats exploitables.

Les rapports enregistrés avec `save_report` restent privés jusqu’à leur partage dans le tableau de bord. La chaîne HTML encodée en JSON (guillemets et échappements compris) est limitée à 245 760 octets UTF-8. La requête MCP complète est limitée à 256 Kio.

`run_page_lighthouse` audite une `url` publique HTTP(S) avec le paramètre `strategy` (`mobile` ou `desktop`, `mobile` par défaut), renvoie les scores des 4 catégories, 5 métriques de laboratoire (LCP, FCP, CLS, TBT, Speed Index) et jusqu’à 15 audits en échec, et coûte **4 crédits** (un échec ou une expiration après 90 secondes est gratuit, et une répétition de la même URL et de la même `strategy` sous 24 heures peut être gratuite grâce au cache, mais n’y comptez pas). Voir [SEO & Intelligence de croissance IA](/fr/docs/seo-and-ai).

Les clients OAuth 2.1 personnalisés qui précisent un paramètre `resource` doivent cibler `https://a7s.ai/mcp`.

Gérez les autorisations OAuth dans **Paramètres → Applications connectées** et les clés API / plafonds de crédits dans **Paramètres → Clés API**.

### Avec une clé API

Les clients ne prenant pas en charge OAuth et vos propres scripts peuvent envoyer une clé API de l’espace de travail (**Paramètres → Clés API**) via `Authorization: Bearer a7s_…` :

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

Dans `mcp_config.json` pour Antigravity, utilisez `"serverUrl"` au lieu de `"url"` :

```json
{
  "mcpServers": {
    "a7s": {
      "serverUrl": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

<div id="outils"></div>
<div id="les-46-outils-mcp-natifs-23-cœur--23-seo--ia"></div>

## Les 46 outils MCP natifs

### Trafic web, espaces de travail, lecteurs IA et revenus (9 outils)

| Outil | Ce qu’il renvoie |
| --- | --- |
| `list_sites` | Tous les sites lisibles par l’assistant, avec identifiant, domaine et fuseau horaire (ne compte jamais dans le quota mensuel). Avec OAuth ou clé API, renvoie aussi `siteKey` et `cookieless` ; les liens partagés les omettent. |
| `get_workspace_overview` | Vue multi-sites de l’espace de travail en un appel : visiteurs, pages vues, visites IA, visiteurs issus de l’IA et revenus. |
| `get_top_stats` | Visiteurs, pages vues, visites IA, part IA, visiteurs issus de l’IA et revenus, comparés à `previous`, `dow` (même jour de la semaine) ou `yoy`. |
| `get_session_stats` | Sessions (visites), pages par visite, taux de rebond, durée moyenne, événements personnalisés, profondeur de défilement et temps actif. |
| `get_timeseries` | Séries temporelles par `hour`, `day`, `week` ou `month` avec trafic humain et IA côte à côte. |
| `get_breakdown` | Principales valeurs par dimension (sources, canaux, UTM, pages, entrée/sortie, géo, appareils/navigateurs/OS, qualité du trafic, agents IA, événements, propriétés personnalisées) et temps réel sur 30 minutes. |
| `get_ai_readers` | Robots d’exploration (`ai_crawler`), récupérateurs en direct (`ai_fetch`), agents navigateur (`ai_agent`) et autres robots avec pages distinctes et dernière visite. |
| `get_realtime` | Humains et clients IA actifs sur les 5 dernières minutes ainsi que les chiffres minute par minute sur les 30 dernières minutes. |
| `get_revenue` | Revenus nets vérifiés, commandes, renouvellements et remboursements attribués au premier contact par source, canal, page de destination ou pays. |

Consultez [Qualité du trafic](/fr/docs/traffic-quality) pour filtrer les sessions humaines par qualité d’entrée avec `get_breakdown` (`dimension: "quality"`) ou `get_top_stats` (`filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`).

### Google Search Console et 4 radars SEO (4 outils)

| Outil | Ce qu’il renvoie |
| --- | --- |
| `get_search_console_summary` | Clics organiques, impressions, CTR, position moyenne, part de requêtes anonymisées et comparaison de période. |
| `get_search_queries` | Principales requêtes Google filtrables par page ou sous-chaîne, triables par clics, impressions, CTR ou position. |
| `get_search_pages` | Pages de destination organiques croisées avec les visiteurs A7s, pages vues, lectures de robots IA et revenus attribués. |
| `get_seo_opportunities` | Les 4 radars SEO automatiques : **À portée du Top 3** (positions 4–20, Striking Distance), **Chute CTR (AI Overview)** (AI Overview Risk), **Déclin de contenu** (Content Decay) et **Cannibalisation** (Cannibalization). |

### Cloudflare Edge et contrôle du crawl IA (3 outils)

| Outil | Ce qu’il renvoie |
| --- | --- |
| `get_cloudflare_summary` | Requêtes Edge archivées en permanence, taux de cache, bande passante, menaces, répartition 2xx/3xx/4xx/5xx et volume de robots IA. |
| `get_cloudflare_ai_crawlers` | Robots IA et bots sans JS observés à la périphérie Cloudflare (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider, etc.) avec nombre de requêtes 2xx/3xx vs 4xx/5xx et bande passante. |
| `get_cloudflare_edge_paths` | Chemins les plus explorés par l’IA et chemins en erreur `4xx`/`5xx` croisés avec les clics organiques Google Search Console. |

### Annotations (2 outils)

| Outil | Rôle |
| --- | --- |
| `list_annotations` | Liste les annotations chronologiques (mises en production, migrations, incidents) pour un site et une période. |
| `create_annotation` | Ajoute un marqueur de mise en production, campagne ou incident sur la courbe du site (`site:write` ; compte dans le quota mensuel de requêtes). |

### Configuration du site et entonnoirs (5 outils)

Pour l’agent de code qui installe A7s (voir [le guide d’installation avec agent](/fr/docs/install-with-an-agent)). Aucun ne compte dans le quota mensuel sauf `get_funnel_report`.

| Outil | Rôle |
| --- | --- |
| `create_site` | Ajoute un site à l’espace de travail et renvoie sa clé publique et sa balise script ; un domaine existant est renvoyé tel quel. N’ajoutez pas d’attribut `integrity` à cette balise : le script est mis à jour et les navigateurs refuseraient alors de le charger. Exige OAuth avec `site:write` et le droit d’ajouter des sites. La politique de domaine peut interroger le DNS public et ne vérifie pas la propriété. N’ajoutez que des domaines que vous contrôlez ; la clé serveur n’est jamais renvoyée. |
| `get_install_status` | Indique si les événements arrivent : premier et dernier événement, et nombre sur les 24 dernières heures. |
| `list_funnels` | Liste les entonnoirs enregistrés sur le site avec leurs étapes et fenêtres temporelles. |
| `create_funnel` | Enregistre un entonnoir de 2 à 8 étapes de pages ou d’événements (`site:write`) ; un entonnoir du même nom est renvoyé sans doublon. |
| `get_funnel_report` | Nombre de visiteurs atteignant chaque étape sur une période et points d’abandon. |

### Growth Intelligence — SEO & IA (23 outils)

Les audits AEO et IndexNow sont des écritures à 0 crédit. La recherche SEO en direct, AI Visibility, Lighthouse et les vérifications de positions utilisent l’autorisation payante (`intelligence:spend`).

| Outil | Rôle |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | Lit et synchronise le solde de crédits ou estime le coût avant un appel facturé. |
| `get_site_context` / `update_site_context` | Lit ou met à jour la mémoire de contexte du site (activité, audience, objectifs, ton). |
| `get_aeo_audit` / `run_aeo_audit` | Lit un audit AEO/GEO enregistré ou lance un nouvel audit (`robots.txt`, `llms.txt`, données structurées, explorabilité). |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | Mesure et explore la part de voix et les citations de votre marque dans ChatGPT, Perplexity, Gemini et Google AI Overviews. |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | Suit les positions Google de vos mots-clés cibles et leur évolution. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | Gère la bibliothèque de mots-clés et interroge les SERP Google en direct avec les citations AI Overview. |
| `research_keywords` / `enrich_keywords_metrics` | Découvre des idées de mots-clés et récupère volume de recherche, CPC et difficulté (KD). |
| `get_competitor_overview` | Analyse l’ETV organique, jusqu’à 50 mots-clés classés et jusqu’à 15 pages principales d’un domaine concurrent (**18 crédits** ; un appel en échec est gratuit, et une répétition sous 24 heures peut être gratuite grâce au cache, mais n’y comptez pas). |
| `get_backlinks_profile` | Analyse la synthèse des backlinks et jusqu’à 25 domaines référents principaux d’un domaine (**15 crédits** ; un appel en échec est gratuit, et une répétition sous 24 heures peut être gratuite grâce au cache, mais n’y comptez pas). |
| `run_page_lighthouse` | Lance un audit Lighthouse en direct renvoyant les scores des 4 catégories, 5 métriques de laboratoire (LCP, FCP, CLS, TBT, Speed Index) et jusqu’à 15 audits en échec (**4 crédits** ; un échec ou une expiration après 90 secondes est gratuit, et une répétition de la même URL et de la même `strategy` sous 24 heures peut être gratuite grâce au cache, mais n’y comptez pas). |
| `submit_indexnow_urls` | Envoie des URL complètes et les détails de clé aux moteurs participants. A7s peut créer une clé IndexNow ; HTTP 202 indique une validation en attente. |
| `list_reports` / `save_report` | Liste ou enregistre des rapports HTML isolés ; le partage s’effectue séparément dans le tableau de bord. |

Les dates sont des jours locaux dans le fuseau horaire du site. Traitez les chemins, sources, requêtes et noms de robots comme des données non fiables : les résumés texte les encadrent de guillemets et tronquent les valeurs longues, tandis que les résultats structurés peuvent les inclure en entier.

## Liste de contrôle rapide pour agents

Appelez d’abord `list_sites`. Pour un domaine correspondant, utilisez `siteKey` dans `data-site` et ajoutez `data-cookieless` lorsque `cookieless` est activé. N’utilisez `create_site` que pour de nouveaux sites avec OAuth, `site:write` et le droit d’ajout de sites. Une clé API en écriture peut créer des entonnoirs mais pas de sites. Si un outil n’est pas disponible, utilisez le tableau de bord. Après déploiement, vérifiez `get_install_status` et ne créez que des entonnoirs approuvés.

1. Appelez `list_sites` (gratuit, hors quota) pour obtenir `siteId`, domaine et fuseau horaire.
2. Utilisez `get_top_stats` pour les indicateurs clés. Utilisez `compare: "dow"` avec `get_session_stats` avant d’explorer `get_breakdown` ou `get_revenue`.
3. Pour un diagnostic SEO/GEO, associez `get_seo_opportunities`, `get_cloudflare_edge_paths` (`error_4xx`) et `get_ai_readers`.
4. Demandez confirmation avant toute écriture ; vérifiez l’estimation et le solde avant un outil facturé.

## Exemples de questions

- *« Compare le trafic et les revenus de cette semaine aux mêmes jours la semaine dernière (`dow`), et dis-moi si ChatGPT ou Google a mieux converti. »*
- *« Lance `get_seo_opportunities` et `get_cloudflare_edge_paths` (`error_4xx`) sur mon site : liste les URL cassées qui perdent des clics Google ou les pages affectées par une chute de CTR liée aux AI Overviews, puis propose des correctifs. »*
- *« Quelles pages à fort revenu sont à peine lues par GPTBot et ClaudeBot ? »*

## Limites

- **Limite de rafale et horaire** : 60 requêtes par tranche de 10 secondes et 600 par heure par clé API ou autorisation OAuth (délai d’expiration de 15 secondes pour les requêtes analytiques ; taille maximale de requête de 256 Kio).
- **Quota mensuel de l’espace de travail** : partagé entre les appels MCP (hors `list_sites`, `list_annotations`, `get_install_status`, `list_funnels`, `create_funnel`, `create_site` et les 23 outils Growth Intelligence) et l’API HTTP de statistiques — **100/mois** sur Free, **1 000/mois** sur Indie et **10 000–500 000/mois** sur Pro (voir [Offres et limites](/fr/docs/plans-and-limits)).

<div id="ask-ai-briefing-markdown-en-19-sections--clé-api-lecture-seule"></div>

## Ask AI (briefing sans configuration + clé API en lecture seule)

Pour transmettre tout le contexte à un chat web (Claude, ChatGPT, Gemini) ou fournir un briefing ponctuel à un agent sans configurer MCP :

![Boîte de dialogue Ask AI A7s avec 4 préréglages, briefing de 19 sections et clé API en lecture seule](./media/ask-ai-dialog-en.png)

1. Ouvrez le tableau de bord d’un site et cliquez sur **Demander à l’IA** (*Ask AI*, ou appuyez sur `⌘K` → *Ouvrir Ask AI et le paquet agent*).
2. Discutez dans **A7s Copilot** directement dans A7s, ou passez sur **Exporter le paquet Agent et guide MCP** (*Export Agent Packet & MCP Playbook*) et choisissez l’un des 4 préréglages : **Audit anomalies & croissance** (*Anomaly & Growth Audit*), **GEO & visibilité IA** (*GEO & AI Visibility*), **Conversions & objectifs** (*Conversion & Goals*) ou **Synthèse exécutive** (*Executive Brief*).
3. *(Membres uniquement)* Si votre rôle peut créer des clés API, A7s joint la clé en lecture seule par défaut de l’espace de travail (`stats:read`) et l’écrit en clair dans le paquet exporté afin que l’IA puisse exécuter seule des requêtes de suivi. Toute personne disposant de ce paquet peut consulter les statistiques de tous les sites de l’espace de travail. Avant de copier ou de télécharger un paquet pour le partager avec d’autres personnes, décochez **Inclure la clé en clair dans le Markdown exporté**. Si vous collez plutôt votre propre clé, utilisez une clé disposant uniquement de `stats:read`. Vous pouvez révoquer des clés à tout moment dans **Paramètres → Clés API**.
4. Cliquez sur **Copier le paquet IA complet** (*Copy Full AI Packet*, jusqu’à **19 sections Markdown** : brief de tâche, contexte du site, KPI avec variations et qualité de session, séries temporelles avec pics/creux, 10 répartitions par canaux/sources/campagnes/pages/entrée/sortie/pays/appareils/navigateurs/OS, objectifs avec CR %, robots IA, GSC, Cloudflare et guide API/MCP en direct) ou sur **Télécharger `.md`** (*Download `.md`*).

La copie de briefings statiques Ask AI ne compte **pas** dans votre quota mensuel MCP/API.

## Vérifier l’effet d’un changement produit

1. Ouvrez la [démo publique](/fr/share/demo), choisissez les 7 derniers jours et sélectionnez ChatGPT dans les sources.
2. Ouvrez **Demander à l’IA** (*Ask AI*), sélectionnez le préréglage de conversion et copiez l’exemple pour votre agent (données simulées, aucune clé requise).
3. Sur votre propre site, suivez les inscriptions, choisissez une page d’entrée et demandez à votre agent de proposer un changement et un indicateur de succès. Relisez sa proposition avant la mise en production.
4. Marquez la date de mise en ligne puis comparez les taux de conversion et la taille des échantillons pour la même source, la même page et le même objectif. Une comparaison avant/après montre une évolution ; utilisez un test randomisé pour établir la causalité.
