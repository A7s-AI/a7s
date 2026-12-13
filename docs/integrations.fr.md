---
title: Intégrations
description: Connectez Google Search Console, Cloudflare, Google Analytics 4 et Waffo, Stripe, Creem ou Dodo Payments — manuellement ou en un seul prompt pour un agent IA dans le navigateur.
---

Connectez vos sources de données externes une seule fois dans **Paramètres → Intégrations** (`/settings/integrations`) et associez-les à tous les sites de votre espace de travail. Chaque connecteur utilise strictement des identifiants en lecture seule ou des webhooks vérifiés.

| Intégration | Accès | Ce que cela débloque | Synchronisation et historique |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`, `openid`, `email`) | Clics, impressions, CTR, position, requêtes et pages principales, radars d’opportunités SEO | 30 jours en quelques secondes ; rattrapage automatique sur 16 mois en ~2 à 3 min ; actualisation quotidienne (délai Google de 24 à 48 h) |
| [Cloudflare](#cloudflare) | Jeton API en lecture seule (`Zone:Read`, `Analytics:Read`) | Trafic edge, taux de cache, chemins 4xx/5xx, visites vérifiées de robots et d’agents IA | Synchronisation toutes les 6 h ; l’offre Free archive définitivement 24 h de robots / 30 j d’edge ; les offres payantes rattrapent jusqu’à 365 j d’edge + 7 j de robots |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`, `openid`, `email`) | Visiteurs, pages vues, sources, pays, appareils et pages d’atterrissage historiques | Import en un clic avec date de coupure automatique afin de ne jamais compter deux fois les données A7s en direct |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Webhooks vérifiés + clés API de production (RSA sans secret pour Waffo ; webhook automatique pour Waffo et Dodo) | Revenus nets, nouvelles ventes vs renouvellements, remboursements et revenus attribués par source | Webhooks en temps réel + inspecteur de livraisons en direct + rattrapage sur 365 jours et rapprochement toutes les 6 h |

> **Pour les agents IA :** Cette page est également servie en Markdown brut à l’adresse `https://a7s.ai/docs/integrations.md` et indexée dans `https://a7s.ai/llms.txt`. Dans l’application A7s, `/settings/integrations` propose aussi un encart **Copier le prompt agent** déjà pré-rempli avec les domaines des sites et les URL de paramètres de votre espace de travail.

## Connecter automatiquement avec un agent IA

Si vous utilisez **Claude Code (avec Chrome DevTools / MCP navigateur)**, **OpenClaw**, **Antigravity**, **Codex** ou tout autre agent IA capable de piloter un navigateur, vous pouvez lui confier toute la configuration en un seul prompt. Copiez le prompt ci-dessous, collez-le dans votre agent, et intervenez uniquement si votre navigateur vous demande de vous connecter ou de valider une double authentification (2FA).

```text
Help me connect my A7s workspace integrations in the browser.

Reference doc (read-only Markdown): https://a7s.ai/docs/integrations.md
Workspace Integrations hub: https://a7s.ai/settings/integrations

Workflow:
1. Open https://a7s.ai/settings/integrations in the browser. If I am not signed in to A7s, pause and ask me to sign in first. Inspect the workspace's sites and which integrations are already connected.
2. Google Search Console:
   - Click "Connect Google Search Console".
   - If Google asks to pick an account, sign in, or complete 2FA, pause and let me do it.
   - Approve the read-only Search Console permission. Returning to A7s automatically binds matching workspace sites and kicks off a 16-month backfill.
   - Check the Workspace sites table: if any site still needs a manual property selection, pick the matching property and apply.
3. Cloudflare (Edge & AI Crawlers):
   - Open Cloudflare's pre-filled read-only API token template (Zone:Read + Analytics:Read, all zones):
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - If Cloudflare asks to sign in or pass a security check, pause and let me complete it.
   - Click "Continue to summary" -> "Create Token", copy the generated token, paste it into A7s's Cloudflare token field on /settings/integrations (or directly on /dashboard/sites/<siteId>/settings#cloudflare if a site belongs to a second Cloudflare account), and submit.
   - Close the Cloudflare token tab immediately after saving.
4. Google Analytics 4 (optional historical import):
   - Click "Connect Google Analytics" on /settings/integrations#ga4 and complete Google's read-only authorization.
   - For each site that has GA4 history to import, open /dashboard/sites/<siteId>/settings#ga4-import, confirm the auto-matched GA4 property and the auto-filled "Skip dates on/after" cutover date (so live A7s days are not double-counted), and click "Import GA4 history".
5. Payment Revenue (Waffo Pancake / Stripe / Creem / Dodo Payments):
   - For Waffo Pancake: on /settings/integrations#payments click "Add Waffo account" and enter your Merchant ID + Production Private Key once to auto-match all Waffo stores across your workspace, auto-register webhooks, and backfill 365 days of revenue history; or for zero-key webhook-only mode, open each site's /dashboard/sites/<siteId>/settings#payments -> Waffo tab, click "Enable Waffo webhook (no secret needed)" (A7s verifies signatures with Waffo's built-in RSA public key), and register that URL in Waffo for `order.completed`, `subscription.payment_succeeded`, and `refund.succeeded`.
   - For Dodo Payments: open each site's /dashboard/sites/<siteId>/settings#payments -> Dodo Payments tab, paste your Live API Key and save — A7s auto-registers the webhook, saves the Standard Webhooks `whsec_` signing secret, and backfills 365 days of history (or use webhook-only mode with `payment.succeeded` and `refund.succeeded`).
   - For Stripe / Creem: open each site's /dashboard/sites/<siteId>/settings#payments, paste your Live API Key (Stripe prefilled read-only template: https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read) for instant 365-day backfill & 6h sync, and register the generated webhook URL + signing secret for real-time updates.
   - If my app's repository is open, read `window.a7s?.('visitor')` synchronously in the browser, catching errors. Merge only a valid 32-character lowercase hex ID into metadata as `a7s_visitor_id`, validating that field on the server. Otherwise omit it. Never wait for analytics or let it interrupt checkout.
6. Verify live data:
   - Open each connected site's dashboard. Switch the date picker to "Last 7 days" or "Last 30 days" when checking Google Search Console (Google delays GSC data by 24–48 hours).
   - Report back a concise summary of every site and integration connected, plus anything left for me to finish.

Strict safety rules:
- NEVER print, echo, log, or commit any Cloudflare API token, Stripe key, or webhook signing secret in chat output or files.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and ask me to complete them in the browser.
```

## Google Search Console

La connexion de Google Search Console importe directement dans le tableau de bord de chaque site les clics organiques, les impressions, le CTR moyen, la position moyenne, les principales requêtes, les principales pages d’atterrissage ainsi que quatre radars d’opportunités SEO (**Impressions élevées / faible CTR**, **À portée du Top 3**, **Requêtes en baisse** et **Cannibalisation**).

### Configuration manuelle

1. Ouvrez `/settings/integrations` (ou **Paramètres → Google Search Console** d’un site précis à `/dashboard/sites/<siteId>/settings#gsc`).
2. Cliquez sur **Connecter Google Search Console**.
3. Sélectionnez le compte Google propriétaire de vos propriétés Search Console vérifiées et approuvez les autorisations en lecture seule (`https://www.googleapis.com/auth/webmasters.readonly`, ainsi que `openid` et `email` uniquement pour identifier et afficher le compte Google connecté — aucun droit d’écriture ou de gestion Search Console n’est demandé).
4. Dès votre retour dans A7s, tous les sites correspondants de votre espace de travail (y compris ceux configurés avec des **domaines alias**) sont associés automatiquement et démarrent leur synchronisation immédiatement.
5. Si un site appartient à un second compte Google, cliquez sur **Connecter un autre compte Google**. Vous pouvez également déplier **Importer des sites depuis Search Console** pour créer des sites A7s directement à partir de vos propriétés Search Console vérifiées.

### Périodes et rattrapage historique

- **Délai Google de 24 à 48 h :** Google Search Console ne publie pas les données du jour même. Sélectionner **Aujourd’hui** sur le tableau de bord n’affiche donc généralement aucune ligne Search Console ; passez sur **7 derniers jours**, **30 derniers jours** ou une période plus longue.
- **Rattrapage automatique sur 16 mois :** L’association initiale récupère les 30 derniers jours en quelques secondes, puis rattrape automatiquement le reste de l’historique (dans la limite des 16 mois conservés par Google) en arrière-plan pendant les 2 à 3 minutes suivantes.
- **Synchronisation continue :** Les sites connectés s’actualisent automatiquement chaque jour, ou à tout moment lorsque vous cliquez sur **Synchroniser**.

## Cloudflare

La connexion de Cloudflare offre à A7s une visibilité au niveau edge sur le trafic qui n’exécute jamais JavaScript : robots d’exploration IA vérifiés (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended`, etc.), robots des moteurs de recherche, taux de cache, bande passante et chemins d’erreur `4xx`/`5xx`.

### Configuration manuelle

1. Ouvrez `/settings/integrations` et descendez jusqu’à **Cloudflare**, ou ouvrez **Paramètres → Cloudflare** d’un site (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Cliquez sur **Créer un jeton en lecture seule** — cela ouvre le modèle officiel pré-rempli de Cloudflare avec strictement deux autorisations en lecture seule sur toutes les zones (`Zone:Read` et `Zone Analytics:Read`) :
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s ne peut modifier aucun enregistrement DNS, aucune règle de pare-feu, aucun Worker ni aucun paramètre de zone.
3. Dans Cloudflare, cliquez sur **Continue to summary** → **Create Token** → **Copy**.
4. Collez le jeton dans A7s et cliquez sur **Connecter le jeton**. Les sites correspondants de votre espace de travail sont associés automatiquement et lancent aussitôt leur première synchronisation.
5. **Plusieurs comptes Cloudflare :** Si le domaine d’un site se trouve dans un autre compte Cloudflare, ouvrez **Paramètres → Cloudflare** (`#cloudflare`) de ce site et collez directement un jeton en lecture seule supplémentaire — A7s prend en charge plusieurs jetons Cloudflare par espace de travail.

### Périodes et limites selon l’offre Cloudflare

- **Zones Free :** L’API GraphQL de Cloudflare conserve **24 heures** de journaux adaptatifs de robots/erreurs et **30 jours** d’agrégats edge quotidiens sur les offres Free. A7s capture un instantané toutes les 6 heures et archive toutes les données définitivement dans ClickHouse, afin que vos périodes longues se remplissent en continu à partir du jour de connexion.
- **Zones Pro / Business / Enterprise :** À la connexion, A7s rattrape automatiquement jusqu’à **365 jours** de trafic edge et jusqu’à **7 jours** de répartition adaptative des robots IA et des chemins `4xx`/`5xx`, puis continue d’archiver toutes les 6 heures.

## Google Analytics 4

Importez votre historique de trafic depuis Google Analytics 4 afin que vos graphiques long terme conservent des années de tendances passées aux côtés des données A7s en direct.

### Configuration manuelle

1. Ouvrez `/settings/integrations#ga4` et cliquez sur **Connecter Google Analytics** (autorisations en lecture seule : `https://www.googleapis.com/auth/analytics.readonly`, ainsi que `openid` et `email` uniquement pour identifier et afficher le compte Google connecté — aucun droit d’écriture ou de gestion GA4 n’est demandé).
2. Ouvrez le site dans lequel vous souhaitez importer à l’adresse `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Confirmez la propriété GA4 associée automatiquement (A7s vérifie à la fois votre domaine principal et les **domaines alias** configurés).
4. Vérifiez la plage de dates et **Ignorer à partir du** :
   - A7s détecte automatiquement le premier jour pour lequel il dispose déjà de données natives du tracker sur ce site et pré-remplit **Ignorer à partir du** avec cette date de coupure, en réglant par défaut la plage d’import sur les 2 années qui précèdent immédiatement.
   - Tout jour égal ou postérieur à la date de coupure est ignoré afin que les mesures A7s en direct ne soient jamais comptées deux fois.
5. Cliquez sur **Importer l’historique GA4**. Les imports sont idempotents : relancer la même plage remplace les lignes GA4 précédentes pour ces jours sans créer de doublons.

Pour remplacer aussi `gtag.js` par le script A7s dans le code de votre site, suivez [Migrer depuis Google Analytics 4](/fr/docs/migrate/google-analytics). Vous migrez plutôt depuis Plausible ? Suivez [Migrer depuis Plausible](/fr/docs/migrate/plausible) pour profiter de l’import `.zip` en un clic et d’un prompt de migration complet pour agent IA.

## Waffo, Stripe, Creem, Dodo Payments

Connectez directement votre prestataire de paiement pour qu’A7s enregistre automatiquement les paiements vérifiés, les renouvellements d’abonnement et les remboursements — sans écrire de code webhook côté serveur. Chaque connecteur inclut un **rattrapage historique sur 365 jours**, un **rapprochement automatique toutes les 6 heures**, une **protection contre les clés de test** et un **inspecteur de livraisons webhook en direct** dans les paramètres du site.

### Configuration rapide de Waffo Pancake (recommandée)

Waffo Pancake propose deux modes de configuration :

- **Option 1 · Synchronisation multi-boutiques de l’espace de travail (webhook auto + rattrapage 365 jours) :**
  1. Ouvrez `/settings/integrations#payments` et cliquez sur **Ajouter un compte Waffo**.
  2. Saisissez votre **Merchant ID** (`MER_…`) et votre **clé privée API de production** (stockée chiffrée au repos en AES-256-GCM ; utilisée pour le rattrapage GraphQL en lecture seule et l’enregistrement du webhook).
  3. A7s découvre toutes les boutiques rattachées à ce marchand, associe automatiquement les sites de votre espace de travail, enregistre le webhook de production et rattrape jusqu’à **365 jours** de paiements réussis (distingués avec précision entre nouveaux achats et renouvellements via `periodNumber`) et de remboursements, en plus des synchronisations de rapprochement toutes les 6 heures.
- **Option 2 · Mode webhook seul sans secret (aucune clé privée requise) :**
  1. Ouvrez `/dashboard/sites/<siteId>/settings#payments` pour un site et passez à l’onglet **Waffo**.
  2. Cliquez sur **Activer le webhook Waffo (sans secret)** — A7s vérifie automatiquement `X-Waffo-Signature: t=...,v1=...` à l’aide de la clé publique RSA officielle de production de Waffo.
  3. Collez l’URL générée dans Waffo Store Webhooks et cochez `order.completed`, `subscription.payment_succeeded` et `refund.succeeded`.

### Configuration rapide de Dodo Payments (webhook auto + rattrapage 365 jours)

1. Ouvrez `/dashboard/sites/<siteId>/settings#payments` et sélectionnez **Dodo Payments**.
2. Collez votre **clé API de production** (depuis Dodo Payments Dashboard → Developer → API Keys) et cliquez sur **Enregistrer et connecter**.
3. A7s enregistre automatiquement son point de terminaison webhook dans Dodo Payments pour `payment.succeeded` et `refund.succeeded`, récupère et chiffre le secret de signature **Standard Webhooks** (`whsec_…`), puis lance un **rattrapage historique sur 365 jours** et un rapprochement toutes les 6 heures.
4. *(Mode webhook seul en option)* Cliquez sur **Générer l’URL du webhook**, enregistrez-la dans Dodo Payments pour `payment.succeeded` et `refund.succeeded`, puis collez le secret de signature `whsec_…` dans A7s.

### Configuration de Stripe et Creem

1. Ouvrez **Paramètres → Revenus de paiement** d’un site à l’adresse `/dashboard/sites/<siteId>/settings#payments`.
2. Sélectionnez **Stripe** ou **Creem**.
3. Collez une **clé API de production** pour déclencher instantanément un **rattrapage historique sur 365 jours** et un rapprochement toutes les 6 heures (pour Stripe, utilisez le lien pré-rempli de clé restreinte en lecture seule ci-dessous ; si votre clé Stripe inclut aussi `webhook_write`, A7s enregistre automatiquement le webhook et stocke son secret de signature) :
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Pour les webhooks en temps réel (s’ils ne sont pas enregistrés automatiquement), copiez l’URL webhook unique de votre site :
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Enregistrez-la dans le tableau de bord de votre prestataire pour les événements ci-dessous, puis enregistrez le secret de signature dans A7s :

| Fournisseur | Événements à abonner | Vérification de signature | Rattrapage API |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **Aucun secret requis** (clé publique RSA officielle intégrée) | 365 jours + synchro auto toutes les 6 h (webhook auto via le centre d’intégrations) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Secret de signature webhook (`whsec_…`) | 365 jours + synchro auto toutes les 6 h via clé restreinte de production |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Secret de signature webhook (`whsec_…`, `creem-signature`) | 365 jours + synchro auto toutes les 6 h via clé API de production |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks (`whsec_…`, enregistré automatiquement avec la clé API) | 365 jours + synchro auto toutes les 6 h (webhook auto via clé API de production) |

> **Astuce Stripe :** Abonnez-vous uniquement à `charge.succeeded` et `charge.refunded`. Lorsque les données et permissions de factures/Checkout correspondantes sont disponibles, l’ajout de la clé restreinte en lecture seule aide également à identifier les renouvellements et à compléter l’attribution des paiements (les remboursements lisent directement les métadonnées Charge/Refund).

5. Consultez l’inspecteur **Livraisons webhook récentes** juste en dessous des paramètres du connecteur pour vérifier en temps réel les contrôles de signature, les montants enregistrés et les attributions réussies.

### Attribuer les revenus aux sources de trafic

Au début du paiement, lisez une seule fois l’identifiant du visiteur dans le navigateur. Ajoutez les champs renvoyés aux métadonnées existantes et poursuivez immédiatement le paiement.

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

Pour envoyer des événements de paiement personnalisés côté serveur ou des appels de revenus côté navigateur, consultez [Revenus](/fr/docs/revenue).

## Dépannage

- **Search Console est vide sur « Aujourd’hui » :** Google publie les statistiques Search Console avec un délai de 24 à 48 heures. Passez la période du tableau de bord sur **7 derniers jours** ou **30 derniers jours** (l’état vide propose également des boutons de sélection en un clic).
- **Cloudflare Free n’affiche que les jours récents :** L’offre Free de Cloudflare ne conserve que 24 heures de journaux adaptatifs de robots en périphérie. Laissez l’intégration connectée : A7s archive toutes les 6 heures, si bien que votre historique s’enrichit durablement à partir du jour de connexion.
- **Le domaine d’un site n’a pas été associé automatiquement :** Ajoutez vos anciens domaines ou domaines secondaires dans **Paramètres → Général → Domaines alias** du site, ou sélectionnez manuellement la propriété/zone dans le menu déroulant.
- **Révoquer l’accès :** Vous pouvez dissocier un site ou déconnecter n’importe quel compte à tout moment depuis `/settings/integrations` (ce qui supprime immédiatement les identifiants stockés dans A7s). Vous pouvez aussi révoquer l’accès Google OAuth dans les paramètres de sécurité de votre compte Google ou supprimer les jetons API dans Cloudflare et Stripe.
