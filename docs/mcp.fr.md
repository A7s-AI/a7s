---
title: Serveur MCP
description: Interrogez Claude, ChatGPT, Antigravity ou tout autre client MCP sur votre trafic, avec de vrais chiffres.
---

Votre agent accède aux mêmes rapports que vous dans A7s. L’accès initial se limite à la lecture. L’écriture et la consommation de crédits exigent des autorisations distinctes.

L’adresse du serveur est :

```
https://a7s.ai/mcp
```

Vérifié dans le [répertoire Glama MCP Connectors](https://glama.ai/mcp/connectors/ai.a7s/a7s) :

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[Qualité du trafic](/fr/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## Connecter un assistant

La plupart des assistants se connectent avec cette seule adresse. Quand vous l’ajoutez, l’assistant ouvre une page A7s : connectez-vous, choisissez l’espace de travail qu’il pourra lire et autorisez-le (voir [Se connecter](#se-connecter)).

### claude.ai et Claude Desktop

Dans claude.ai ou Claude Desktop, ouvrez **Paramètres → Connecteurs** (Settings → Connectors), choisissez **Ajouter un connecteur personnalisé** (Add custom connector), nommez-le A7s et saisissez `https://a7s.ai/mcp`. Claude ouvre la page de connexion ; une fois que vous l’avez autorisé, le connecteur est disponible dans vos conversations.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Exécutez ensuite `/mcp` dans Claude Code, choisissez a7s et connectez-vous.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex ouvre la page de connexion dans votre navigateur. Si ce n’est pas le cas, exécutez `codex mcp login a7s`.

### ChatGPT

Dans ChatGPT, ajoutez un connecteur avec l’URL `https://a7s.ai/mcp` et OAuth comme méthode d’authentification : dans **Paramètres → Applications et connecteurs** (Settings → Apps & Connectors), après avoir activé le mode développeur dans les paramètres avancés. ChatGPT ouvre la page de connexion.

### Antigravity

Ajoutez A7s à `mcpServers` dans `mcp_config.json` sans effacer vos autres serveurs. [Configuration d’Antigravity](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

Enregistrer le fichier ne suffit pas : il faut encore vous connecter. Dans l’application Antigravity, ouvrez **Plugins → Installed** et cliquez sur **Authenticate** à côté de `a7s`, sous MCP Servers ; dans la CLI d’Antigravity, exécutez `/mcp` et choisissez `a7s`. Acceptez dans le navigateur et, si un code s’affiche, collez-le dans Antigravity.

### VS Code

Dans `.vscode/mcp.json` :

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code vous demande de vous connecter au premier démarrage du serveur.

### Autres clients

Tout client qui parle MCP en Streamable HTTP peut se connecter, avec OAuth ou avec [une clé API](#avec-une-clé-api).

## Se connecter

Quand un assistant se connecte pour la première fois, A7s affiche une page qui indique le nom de l’application et l’adresse vers laquelle elle vous renverra. Connectez-vous si ce n’est pas déjà fait, choisissez l’**espace de travail** qu’elle pourra lire, puis choisissez **Autoriser**.

- L’assistant lit tous les sites de cet espace de travail, et rien d’autre. Pour qu’il lise un autre espace de travail, reconnectez-le et choisissez celui-ci.
- Il ne peut que lire : aucun outil ne modifie quoi que ce soit.
- Il reste connecté : son accès se renouvelle de lui-même tant que vous l’utilisez.
- **Paramètres → Applications connectées** liste chaque application que vous avez autorisée, avec son espace de travail et la date de sa dernière lecture. Révoquez-en une à cet endroit et elle perd l’accès immédiatement. L’accès prend fin aussi si vous quittez l’espace de travail.

### Avec une clé API

Les clients qui ne savent pas se connecter avec OAuth, et vos propres scripts, peuvent utiliser une clé API à la place : créez-en une dans **Paramètres → Clés API** (voir [API](/fr/docs/api)) et envoyez-la dans un en-tête, `Authorization: Bearer a7s_…`. Par exemple, dans Claude Code :

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

ou dans Antigravity :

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

Une clé lit tous les sites de son espace de travail et partage son quota de requêtes avec l’API.

## Outils

| Outil | Ce qu’il renvoie |
| --- | --- |
| `list_sites` | Les sites que l’assistant peut lire, avec leurs identifiants et leurs fuseaux horaires. Avec OAuth ou une clé API de l’espace de travail, renvoie aussi la clé publique `siteKey` et `cookieless` pour chaque site autorisé. Les liens partagés omettent ces deux champs. |
| `get_top_stats` | Visiteurs, pages vues, visites IA, part de l’IA dans le trafic, visiteurs envoyés par les assistants IA et revenus, comparés à la période précédente. |
| `get_timeseries` | Les mêmes chiffres dans le temps, par heure, par jour ou par mois. |
| `get_breakdown` | Les valeurs principales d’une dimension : pages, sources, canaux, campagnes, pays, appareils, navigateurs, agents IA, événements. Aussi pour les 30 dernières minutes. |
| `get_ai_readers` | Les robots d’exploration IA, les assistants et les agents qui lisent le site, ainsi que les autres robots. |
| `get_realtime` | Qui est sur le site en ce moment, minute par minute. |
| `get_revenue` | Les revenus selon la provenance initiale des visiteurs qui paient. |

Les dates sont des jours dans le fuseau horaire du site. L’assistant choisit les arguments à partir de votre question ; il peut aussi filtrer, par exemple sur un pays ou une page, et ne compter que les humains ou que l’IA.

Les chemins de page, les sources, les campagnes, les noms d’événements et les noms de robots viennent de vos visiteurs, et un visiteur peut leur faire dire n’importe quoi, même quelque chose qui ressemble à une instruction. A7s les place entre guillemets dans ce que l’assistant lit en premier, raccourcit les plus longs et indique à l’assistant qu’il s’agit de données, jamais d’instructions.

## Exemples de questions

- « Combien de personnes ont visité example.com cette semaine, et comment cela se compare-t-il à la semaine dernière ? »
- « Quelles pages les robots d’exploration IA lisent-ils le plus ce mois-ci, et quels assistants envoient des visiteurs sur le site ? »
- « D’où venaient les revenus du mois dernier, par canal ? »

## Limites

L’assistant dispose de 60 requêtes sur toute période de 10 secondes et de 600 par heure, comptées par clé API, ou par personne et par application avec OAuth, en commun avec l’API. Une question peut prendre jusqu’à 15 secondes.

### Les 46 outils MCP natifs (23 cœur + 23 SEO & IA)

![Boîte de dialogue Ask AI A7s avec 4 préréglages, briefing de 19 sections et clé API lecture seule](./media/ask-ai-dialog-en.png)

Le catalogue comprend **46 outils** au total, y compris ceux présentés ci-dessus. Les outils disponibles dépendent du rôle et des autorisations. `stats:read` est accordé par défaut, `site:write` et `intelligence:spend` sont facultatifs.

- **Espace de travail, sessions et annotations (4)** : `get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **Mise en place du site & entonnoirs (5 outils)**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — Pour l’agent de code qui installe A7s. Si le domaine correspond, utilisez `siteKey` dans `data-site` et ajoutez `data-cookieless` si `cookieless` est activé. `create_site` nécessite OAuth, `site:write` et le droit d’ajouter des sites. Une clé API en écriture permet de créer les entonnoirs approuvés, mais pas de sites. Si un outil manque, utilisez le tableau de bord.
- **Google Search Console & 4 radars SEO (4)** : `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare Edge & robots d’IA (3)** : `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **Growth Intelligence SEO & IA (23)** : `get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### Autorisations et quotas

| Autorisation | Disponibilité et comportement |
| --- | --- |
| `stats:read` | 20 outils de base pour lire les données analytiques autorisées. Les requêtes concernées comptent dans le quota mensuel MCP/API. |
| `site:write` | Écritures sans crédit : annotations, entonnoirs, contexte, mots-clés, rapports, audits AEO et IndexNow. `create_site` nécessite OAuth et le droit d’ajouter des sites. |
| `intelligence:spend` | 9 outils facturés en crédits. Vérifiez l’estimation et le plafond quotidien MCP et obtenez un accord avant de les lancer. L’estimation et le débit réel sont affichés séparément. |

L’une ou l’autre des autorisations supplémentaires débloque 7 outils de lecture Growth, dont l’estimation. `get_credit_balance` peut synchroniser le solde sans crédit. Une clé API complète voit 45 outils et un compte OAuth éligible avec les deux autorisations supplémentaires peut en voir 46.

Avec OAuth, l’écriture est présélectionnée si le rôle dans l’espace de travail le permet et si le client la demande. Les dépenses sont désactivées au départ. Si un client éligible demande à la fois `site:write` et `intelligence:spend`, l’activation des dépenses sélectionne aussi l’écriture, qui reste sélectionnée tant que les dépenses sont actives. Un client qui ne demande qu’une des deux autorisations ne peut recevoir que celle-là. Un rôle sans accès en écriture aux sites ne peut obtenir aucune des deux. Pour les clés API, les autorisations supplémentaires peuvent être activées séparément et la clé commence avec `stats:read`. L’accès aux sites, les intégrations et l’abonnement restent applicables. Demandez un accord avant toute écriture. Le quota mensuel de requêtes et les crédits A7s sont distincts.

Pour estimer le coût de `explore_ai_prompt`, appelez `estimate_action_credits` avec `action: "prompt_explorer_chatgpt"` et indiquez en `quantity` le nombre de moteurs distincts de la comparaison (1 à 4). Cette estimation est un maximum. Un modèle distinct est facturé seulement s’il renvoie une réponse exploitable ou une citation HTTP(S) publique valide. Réutilisez le même UUID `idempotency_key` pour renvoyer la même requête. Après un succès partiel, sélectionnez uniquement les modèles en échec pour une nouvelle comparaison. Les réponses vides et les liens inutilisables ne comptent pas. Une citation numérotée Markdown peut compter si elle pointe vers une adresse HTTP(S) publique valide. Une nouvelle comparaison avec les mêmes paramètres peut donner lieu à une nouvelle facturation des résultats exploitables.

Les rapports `save_report` restent privés jusqu’à leur partage depuis le tableau de bord. La chaîne HTML encodée en JSON, guillemets et échappements compris, est limitée à 245 760 octets UTF-8. La requête MCP complète est limitée à 256 Kio.

`run_page_lighthouse` audite une `url` publique HTTP(S) (`mobile` ou `desktop`, `mobile` par défaut), renvoie les scores par catégorie, les Core Web Vitals (LCP, FCP, CLS, TBT, Speed Index) et les audits en échec, et coûte **4 crédits** par nouvelle vérification (**0 crédit** sur cache 24h de l’espace de travail ; aucun crédit n’est déduit en cas d’échec ou d’expiration). Voir [SEO & Intelligence de croissance IA](/fr/docs/seo-and-ai). Les clients OAuth 2.1 personnalisés qui précisent un paramètre `resource` doivent cibler `https://a7s.ai/mcp`.

### Ask AI (briefing Markdown en 19 sections + clé API lecture seule)

Cliquez sur **Ask AI** dans le tableau de bord pour discuter avec le Copilot intégré ou copier un **briefing Markdown en 19 sections** avec 4 préréglages et clé `stats:read` en un clic.
