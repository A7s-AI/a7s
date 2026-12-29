---
title: Plausible
description: Guide complet pour humains et agents IA afin de migrer scripts, événements personnalisés, revenus et historique complet depuis Plausible (Cloud ou CE auto-hébergé) vers A7s en une seule fois.
---

A7s est conçu comme une évolution directe depuis Plausible (aussi bien Plausible Cloud que Plausible CE auto-hébergé). Vous conservez le tableau de bord épuré sur un seul écran, vos classes CSS `plausible-event-name=` et `plausible-event-prop-*=` continuent de fonctionner sans modifier votre HTML, vous importez l’intégralité de votre archive `.zip` Plausible en un clic, et vous bénéficiez en plus du suivi des robots/agents IA, de l’attribution des revenus côté serveur et de l’accès MCP/API.

> **Pour les agents IA :** Cette page est également servie en Markdown brut à l’adresse `https://a7s.ai/docs/migrate/plausible.md` et indexée dans `https://a7s.ai/llms.txt`. Dans A7s, `/settings/integrations` (onglet **Migrer depuis Plausible**) et la carte `/dashboard/sites/<siteId>/settings#import-history` de chaque site proposent un bouton en 1 clic **Copier le prompt de migration Plausible** déjà pré-rempli avec votre clé de site et votre URL d’import.

**Plausible peut-il compter un navigateur sans interface comme visiteur ?** Oui, si la visite passe les contrôles d’automatisation, de réseau et de comportement. A7s peut aussi la manquer. La qualité du trafic permet de comparer les interactions, de conserver les lecteurs silencieux et de vérifier les visites suspectes. Une interaction ne prouve pas la présence d’une personne. [Qualité du trafic](/fr/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## Correspondance des fonctionnalités et de l’API

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (ou vérifié côté serveur via `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Natif d’origine** — `a7s-privacy.js` lit automatiquement `plausible-event-name=` et `plausible-event-prop-*=` |
| `script.outbound-links.file-downloads.js` | Ajoutez `data-outbound-links` et/ou `data-file-downloads` sur la balise `<script>` |
| `script.hash.js` / soumissions de formulaires / profondeur de défilement | Ajoutez `data-hash-routing`, `data-form-submissions` et/ou `data-scroll-depth` |
| Objectifs configurés manuellement dans les paramètres Plausible | Aucune configuration requise — chaque événement personnalisé est indexé automatiquement par nom et propriétés |
| Archive CSV `.zip` exportée de Plausible | Import `.zip` en 1 clic dans **Paramètres du site → Importer l’historique** (`#import-history`, 8 tables dont `custom_events`) |

> **Note sur le taux de rebond en double suivi :** N’activez `data-outbound-links` / `data-file-downloads` / `data-form-submissions` que si votre script Plausible actuel les active déjà ; sinon, ces événements interactifs supplémentaires feront baisser le taux de rebond d’A7s par rapport à Plausible. Les signaux passifs `data-scroll-depth` n’affectent jamais le taux de rebond.

Plausible ne conserve rien dans le navigateur (réinitialisation quotidienne du hachage). A7s utilise par défaut un identifiant aléatoire propriétaire afin de dédupliquer les visiteurs qui reviennent d’un jour à l’autre ; activez le [mode sans cookie](/fr/docs/privacy-options) si vous souhaitez retrouver la réinitialisation quotidienne de Plausible.

---

## Option 1 · Migration de bout en bout avec un agent IA (Navigateur + Code)

Si vous utilisez **Claude Code (avec Chrome DevTools / MCP navigateur)**, **OpenClaw**, **Antigravity** ou **Codex**, collez cet unique prompt pour automatiser **à la fois** l’export et l’import de votre historique `.zip` Plausible dans le navigateur **et** l’ajout d’A7s en parallèle dans votre code. Remplacez `SITE_KEY` si vous avez déjà créé le site (ou laissez l’agent le créer dans A7s).

```text
Help me migrate my site end-to-end from Plausible (Cloud or self-hosted CE) to A7s. Execute Phase 1 now (historical .zip export/import + side-by-side code dual-tracking), run checks, and STOP before removing Plausible.

Reference guide (plain Markdown): https://a7s.ai/docs/migrate/plausible.md
My A7s site key (if already created): SITE_KEY

Phase 1A — Historical data migration in the browser (when browser tools are available):
1. Open my Plausible dashboard in the browser (if sign-in or 2FA is needed, pause and ask me to sign in). Go to Site Settings -> Imports & Exports -> Export and download the full .zip export archive.
2. Open https://a7s.ai/dashboard (pause if I need to sign in). Open the matching site (or create it first and note its s_xxxxxxxx site key), then go to Site Settings -> Import history (#import-history).
3. Verify the auto-filled "Skip dates on/after" cutover date (set to the first local day A7s received live events so dual-tracking never double-counts), upload the downloaded .zip directly (no manual unzipping — A7s imports all 8 core tables in append-only mode and skips existing daily entries by date/dimension/key), click Import, and wait until every table shows OK.

Phase 1B — Side-by-side dual-tracking in code (do NOT remove Plausible yet):
1. Locate where the Plausible <script> tag is loaded (e.g. app/layout.tsx, app/[locale]/layout.tsx, index.html, or base template). Next to it, add these lines once in this order:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
   (In Next.js App Router, mount <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" /> right beside the Plausible <Script>.)
   - a7s-privacy.js tracks initial pageviews and SPA pushState/popstate transitions automatically. Do NOT add manual pageview listeners.
   - Match the existing Plausible script's extensions only: add data-outbound-links, data-file-downloads, or data-hash-routing ONLY if the Plausible script URL currently enables them.
2. Find every wrapper or direct call to plausible(name, { props }):
   - Mirror each interactive call to window.a7s?.(name, props) inside a try/catch, reusing the EXACT same channel/filter guard that Plausible uses (do NOT forward passive impression events that Plausible skips, so bounce rates stay comparable).
   - Skip the reserved name 'visitor' if present. Leave all existing plausible() calls untouched.
3. For plausible(name, { revenue: { amount, currency } }), add window.a7s?.('revenue', { amount, currency, orderId }) using the real orderId available in context (never invent an orderId; tell me if none exists).
4. Leave existing class="plausible-event-name=..." and class="plausible-event-prop-*=..." attributes untouched — a7s-privacy.js tracks them natively.
5. Run the project's typecheck/analytics tests and report: modified files, mapped events, any unmapped events, imported historical row counts, and how to verify live dual-tracking.

Phase 2 — Clean cutover (ONLY when I explicitly ask after verifying parity):
Remove the Plausible script, queue stub, plausible() calls, and Plausible-only proxy routes/env vars (you may keep plausible-event-* CSS classes or migrate them to data-a7s-event).

Strict safety rules:
- NEVER send emails, names, or PII to A7s, and NEVER print, log, or commit deployment secrets or API keys.
- NEVER bypass login screens, 2FA prompts, or CAPTCHAs; pause immediately and let me complete them in the browser.
```

---

## Option 2 · Import manuel des données historiques

### Import web (recommandé, jusqu’à 15 Mo par CSV)

1. Dans Plausible (Cloud ou CE auto-hébergé), ouvrez **Site Settings → Imports & Exports → Export** et cliquez sur **Download** (ou **Prepare download**). Plausible exporte une archive unique du type `example_com_20261209.zip`.
2. Dans A7s, ouvrez votre site → **Paramètres → Importer l’historique (ZIP / CSV Plausible)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Protection automatique par date de coupure :** Si A7s a déjà reçu des événements en direct pour ce site, le champ **Ignorer à partir du** est pré-rempli automatiquement avec le premier jour local de données en direct afin que la journée de bascule ne soit jamais comptée deux fois.
4. Cliquez sur **Choisir ZIP ou CSV** et sélectionnez directement l’archive `.zip` téléchargée (inutile de la décompresser manuellement).
5. A7s décompresse et importe automatiquement les 8 tables prises en charge dans les résumés historiques quotidiens :
   - `imported_visitors_*.csv` → visiteurs et pages vues quotidiens
   - `imported_pages_*.csv` → pages principales
   - `imported_sources_*.csv` → sources d’acquisition (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → pays (ISO-2)
   - `imported_devices_*.csv` → appareils (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → navigateurs
   - `imported_operating_systems_*.csv` → systèmes d’exploitation
   - `imported_custom_events_*.csv` → événements personnalisés / objectifs
   *(Les fichiers auxiliaires `imported_entry_pages`, `imported_exit_pages` et `imported_custom_props` sont ignorés sans risque.)*
6. Cliquez sur **Importer** : l’historique importé apparaît immédiatement dans les vues 7 derniers jours / 30 derniers jours / 12 mois / Depuis le début. Les imports CSV fonctionnent en **mode ajout uniquement (append-only)** et ignorent automatiquement les entrées `(date, dimension, clé)` déjà présentes (ils ne doublent ni n’écrasent jamais les lignes existantes ; si vous devez remplacer des données CSV déjà importées pour une table ou une période précise, ne renvoyez pas un CSV modifié par-dessus — contactez `support@a7s.ai` pour un remplacement ciblé propre).

### Exports Plausible très volumineux (> 15 Mo ou > 150 000 lignes par CSV)

L’envoi via le navigateur accepte jusqu’à **15 Mo** et **150 000 lignes** par fichier CSV. Si un CSV dépasse cette limite, découpez-le par période (par exemple par année ou par trimestre, en conservant l’en-tête dans chaque fichier) puis importez les morceaux à la suite — la déduplication ligne par ligne en mode ajout uniquement les assemble sans doublons. Pour des exports de plusieurs millions de lignes, écrivez à `support@a7s.ai` afin que nous vous assistions pour l’import en masse.

---

## Étape 3 · Vérifier le double suivi automatiquement avec MCP ou l’API

Gérez vos clés et connexions OAuth dans A7s sous **Paramètres** :

- **Clés API** : `/settings/apikeys` (créez/révoquez des clés `a7s_k_…`, avec commandes de copie rapide pour MCP). Voir [API](/fr/docs/api).
- **Applications connectées (MCP)** : `/settings/connected-apps` (sessions OAuth pour Claude Code, Antigravity, ChatGPT). Voir [Serveur MCP](/fr/docs/mcp).

Une fois connecté à `https://a7s.ai/mcp`, laissez les deux outils fonctionner en parallèle pendant au moins une journée complète (de préférence trois à sept). Collez ensuite ce prompt de vérification dans votre agent :

```text
Using the A7s MCP server, check my A7s setup against the Plausible numbers I paste below.

Scope: use only full days that have ended and on which both tools ran from start to finish, with the same dates and the same timezone in both. In A7s, read the Humans view (lens "human").

1. Pageviews first: compare the total and the top 10 pages by pageviews. Look for a cause only where they differ by more than 5%.
2. Custom events: compare how many times each event name was recorded (in Plausible, total conversions, not unique ones). Look into every event that is missing in one tool or differs by more than 5%. In A7s, get_breakdown gives visitors per event; for the number of times, use get_timeseries with metric "events" and a filter on that event name.
3. Visitors: show both numbers without a threshold. Fewer visitors in A7s is normal: Plausible recognizes a visitor by a hash of the IP address and user agent that changes every day, so a person who changes networks or returns on another day counts again. A7s counts each browser once in the whole range, unless cookieless mode is on.
4. Visits, bounce rate and visit duration: show them without a threshold too. They also depend on how each tool recognizes a visitor.

If A7s is lower in 1 or 2, check first: pages without the A7s tag, a domain or alias missing from the site settings, a7s_ignore set in my own browser, different timezones.
If A7s is higher in 1 or 2, check first: content blockers that stop Plausible, bots that only one of the tools recognizes.
Where the numbers are small, a few views can exceed 5%; say so instead of reporting a fault.

Plausible numbers:
```

**Il est normal de voir moins de visiteurs dans A7s.** Plausible reconnaît un visiteur grâce à un hachage qui change chaque jour : une personne qui change de réseau ou revient un autre jour est donc comptée à nouveau. A7s conserve un identifiant aléatoire dans le navigateur et compte chaque navigateur une seule fois sur toute la période. Vérifiez votre installation avec les vues, et voyez [pourquoi le nombre de visiteurs diffère de Plausible](/fr/docs/comparing-numbers#plausible).
