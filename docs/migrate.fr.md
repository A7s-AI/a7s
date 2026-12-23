---
title: Migrer depuis un autre outil
description: Guides prêts pour humains et agents IA afin de transférer votre site, vos événements personnalisés et votre historique vers A7s, avec vérification en parallèle via API ou MCP.
---

Le passage à A7s est conçu autant pour les humains que pour les agents de code (Claude Code, Antigravity, Codex). Chaque guide ci-dessous comprend un tableau de correspondance des fonctionnalités et un prompt prêt à coller qui migre votre site en **deux étapes sûres** :

1. **En parallèle (double suivi).** L’agent ajoute A7s à côté de votre outil d’analyse actuel et duplique les événements interactifs vers les deux outils. Rien n’est encore supprimé.
2. **Vérification et bascule.** Importez vos données historiques, comparez les chiffres sur quelques jours (manuellement ou automatiquement via le MCP / l’API d’A7s), puis demandez à l’agent de retirer l’ancien outil.

## Pour les agents IA

Chaque page de documentation d’A7s est disponible en Markdown brut en ajoutant `.md` (par exemple `https://a7s.ai/docs/migrate/plausible.md`), et l’index complet lisible par machine se trouve à l’adresse `https://a7s.ai/llms.txt`.

Les agents peuvent également vérifier automatiquement votre migration grâce à un accès analytique en lecture seule :

- **Serveur MCP (`https://a7s.ai/mcp`)** : connectez Claude Code, Antigravity, VS Code ou ChatGPT via OAuth et gérez les clients autorisés dans **Paramètres → Applications connectées** (`/settings/connected-apps`). Voir [Serveur MCP](/fr/docs/mcp).
- **Clés API (`a7s_k_…`)** : créez, consultez ou révoquez les clés API de l’espace de travail dans **Paramètres → Clés API** (`/settings/apikeys`) pour vos scripts, contrôles de parité CI ou clients MCP sans OAuth. Voir [API](/fr/docs/api).

## Choisissez votre outil actuel

- [Plausible](/fr/docs/migrate/plausible) *(inclut l’import d’historique `.zip` / CSV en 1 clic)*
- [Google Analytics 4](/fr/docs/migrate/google-analytics)
- [Umami](/fr/docs/migrate/umami)
- [DataFast](/fr/docs/migrate/datafast)
- [Vercel Web Analytics](/fr/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/fr/docs/migrate/cloudflare-web-analytics)
- [PostHog](/fr/docs/migrate/posthog)
- [Matomo](/fr/docs/migrate/matomo)
- [Fathom Analytics](/fr/docs/migrate/fathom)
- [Simple Analytics](/fr/docs/migrate/simple-analytics)
- [Microsoft Clarity](/fr/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/fr/docs/migrate/baidu-tongji)

## Avant de commencer

Ajoutez votre site dans A7s et copiez sa clé de site publique (elle commence par `s_`). Chaque prompt commence par `My A7s site key is SITE_KEY.` — remplacez `SITE_KEY` avant de le coller dans votre agent. Si vous activez également la [collecte côté serveur](/fr/docs/server-side) pour les robots d’exploration IA ou les webhooks de revenus vérifiés, placez vous-même la clé secrète (`a7s_sk_…`) dans votre environnement serveur ; ne la collez jamais dans un prompt et ne la committez jamais dans git.

## Importer vos données historiques

A7s conserve les totaux quotidiens agrégés sans limite de durée sur toutes les offres et permet d’importer vos données passées directement dans **Paramètres du site → Importer l’historique (ZIP / CSV Plausible)** :

- **Depuis Plausible** : exportez l’archive `.zip` de votre site dans Plausible et déposez le `.zip` complet directement dans A7s. Les 8 tables principales (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) sont décompressées et importées en un clic.
- **Depuis GA4, Umami, Fathom, Matomo ou tout autre outil** : exportez des fichiers CSV quotidiens contenant une colonne `date` (`YYYY-MM-DD`) ainsi que `visitors` / `pageviews` (et en option une colonne de dimension `page`, `source`, `country`, `device`, `browser`, `operating_system`, ou `name` + `events`), puis importez-les sur la même page.
- **Éviter le double comptage pendant le double suivi** : réglez le champ optionnel **Ignorer à partir du** sur le premier jour où A7s a commencé à collecter du trafic en direct. Un nouvel import du même fichier est automatiquement dédupliqué par ClickHouse.
- **Totaux quotidiens sur les jours importés et bascule en un clic vers le direct** : toute période incluant des dates importées utilise automatiquement les totaux quotidiens (estimations journalières cumulées sur les jours importés, déduplication sur les jours en direct, filtres et vue horaire en pause). Dans le bandeau du tableau de bord, cliquez sur **Voir les données en direct dès le …** pour basculer immédiatement sur la plage en direct avec filtres et vue horaire.

## Anticipez de légers écarts pendant le double suivi

Deux outils d’analyse correspondent rarement au visiteur près :

- **Humains vs IA** : A7s sépare les visiteurs humains des robots d’exploration IA, des lecteurs automatisés, des agents et des autres bots. D’autres outils ignorent totalement le trafic IA ou mélangent les navigateurs sans tête aux visiteurs humains.
- **Visiteurs uniques sur 7 à 30 jours** : les outils sans cookie (comme Plausible) réinitialisent le hachage visiteur chaque jour à minuit. A7s utilise par défaut un identifiant aléatoire propriétaire afin de dédupliquer les visiteurs qui reviennent sur plusieurs jours. Même sur une seule journée, les nombres de visiteurs peuvent différer de plus de 10 %, et l’écart augmente généralement avec le nombre de jours ; ce sont les vues qui devraient être proches. Voir [pourquoi le nombre de visiteurs diffère de Plausible](/fr/docs/comparing-numbers#plausible). En [mode sans cookie](/fr/docs/privacy-options), A7s change lui aussi d’identifiant chaque jour.
- **Parité du taux de rebond** : ne dupliquez jamais vers A7s des événements passifs d’affichage ou d’impression que votre ancien outil ignorait — les événements personnalisés interactifs comptent comme de l’engagement aussi bien dans Plausible que dans A7s.

## Import d’historique en un clic (GA4, Plausible, Umami, Fathom, Simple Analytics, Matomo)

Dans **Paramètres du site** (`#ga4-import` et `#import-history`), A7s importe l’historique des outils majeurs avec date de bascule automatique et déduplication ligne par ligne en mode ajout uniquement (ignore les entrées `(date, dimension, clé)` déjà présentes sans les écraser) :

- **Google Analytics 4** : import Google OAuth en 1 clic (jusqu’à 2 ans et 7 dimensions) ou upload de CSV GA4 (ignore les commentaires `#`, convertit `YYYYMMDD` et les noms de pays).
- **Plausible** : déposez directement l’archive `.zip` complète (les 8 tables principales sont importées automatiquement).
- **Umami** : déposez un seul CSV brut `website_event` (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_name`) — A7s l’agrège et le découpe automatiquement dans le navigateur en jusqu’à 8 tables journalières ; les CSV résumés sont aussi pris en charge.
- **Fathom, Simple Analytics et Matomo** : import CSV direct (séparateurs `,` et `;`, `uniques`, `nb_uniq_visitors`, `pathname`, noms de pays).

### Playbook exécutable par un Agent IA (Claude Code, Codex, Antigravity)

1. Détectez l’outil existant dans le dépôt et lisez `https://a7s.ai/fr/docs/migrate/<provider>.md`.
2. **Phase 1A** : importez l’historique via `/fr/dashboard/sites/<siteId>/settings#ga4-import` (GA4) ou `#import-history` (Plausible/Umami/Fathom/Simple Analytics/Matomo) ; mettez en pause en cas de connexion, 2FA ou CAPTCHA.
3. **Phase 1B** : ajoutez le script A7s en parallèle sans supprimer l’ancien outil, répliquez les événements interactifs dans un `try/catch` (sans PII), lancez les tests et **attendez validation**.
4. **Phase 2 (uniquement après accord explicite)** : vérifiez la parité après 24–72 h via MCP (`https://a7s.ai/mcp`) puis retirez l’ancien outil.

### Plus d’outils (comparatifs 2026 et guides de migration)

**Lightweight & Privacy**

- [Pirsch Analytics](/fr/docs/migrate/pirsch) · [comparatif](/fr/vs/pirsch)
- [Swetrix](/fr/docs/migrate/swetrix) · [comparatif](/fr/vs/swetrix)
- [Cabin Analytics](/fr/docs/migrate/cabin) · [comparatif](/fr/vs/cabin)
- [GoatCounter](/fr/docs/migrate/goatcounter) · [comparatif](/fr/vs/goatcounter)
- [Clicky Web Analytics](/fr/docs/migrate/clicky) · [comparatif](/fr/vs/clicky)
- [Statcounter](/fr/docs/migrate/statcounter) · [comparatif](/fr/vs/statcounter)
- [Ahrefs Web Analytics](/fr/docs/migrate/ahrefs-web-analytics) · [comparatif](/fr/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/fr/docs/migrate/seline) · [comparatif](/fr/vs/seline)
- [OpenPanel](/fr/docs/migrate/openpanel) · [comparatif](/fr/vs/openpanel)
- [Vemetric](/fr/docs/migrate/vemetric) · [comparatif](/fr/vs/vemetric)
- [Rybbit](/fr/docs/migrate/rybbit) · [comparatif](/fr/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/fr/docs/migrate/mixpanel) · [comparatif](/fr/vs/mixpanel)
- [Amplitude](/fr/docs/migrate/amplitude) · [comparatif](/fr/vs/amplitude)
- [Hotjar (Contentsquare)](/fr/docs/migrate/hotjar) · [comparatif](/fr/vs/hotjar)
- [Piwik PRO](/fr/docs/migrate/piwik-pro) · [comparatif](/fr/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/fr/docs/migrate/peec-ai) · [comparatif](/fr/vs/peec-ai)
- [Otterly.AI](/fr/docs/migrate/otterly-ai) · [comparatif](/fr/vs/otterly-ai)
- [Profound](/fr/docs/migrate/profound) · [comparatif](/fr/vs/profound)
- [Semrush AI Visibility](/fr/docs/migrate/semrush) · [comparatif](/fr/vs/semrush)

**China & Asia**

- [51.la (51LA)](/fr/docs/migrate/51la) · [comparatif](/fr/vs/51la)
