---
title: Integrationen
description: Verbinden Sie Google Search Console, Cloudflare, Google Analytics 4 sowie Waffo, Stripe, Creem oder Dodo Payments — manuell oder mit einem einzigen Prompt für einen Browser-KI-Agenten.
---

Verbinden Sie externe Datenquellen einmalig unter **Einstellungen → Integrationen** (`/settings/integrations`) und ordnen Sie sie allen Websites in Ihrem Workspace zu. Jeder Connector verwendet strikt schreibgeschützte Zugangsdaten oder verifizierte Webhooks.

| Integration | Zugriff | Was freigeschaltet wird | Synchronisierung & Historie |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth (`webmasters.readonly`, `openid`, `email`) | Klicks, Impressionen, CTR, Position, Top-Suchanfragen & -Seiten, SEO-Chancen-Radars | 30 Tage in Sekunden; automatischer 16-Monats-Backfill in ~2–3 Min.; tägliche Aktualisierung (24–48 Std. Google-Verzögerung) |
| [Cloudflare](#cloudflare) | Read-only-API-Token (`Zone:Read`, `Analytics:Read`) | Edge-Traffic, Cache-Hit-Rate, 4xx/5xx-Pfade, verifizierte KI-Crawler- & Agenten-Zugriffe | Sync alle 6 Std.; Free archiviert 24 Std. Crawler / 30 Tage Edge dauerhaft; kostenpflichtige Tarife laden bis zu 365 Tage Edge + 7 Tage Crawler nach |
| [Google Analytics 4](#google-analytics-4) | Google OAuth (`analytics.readonly`, `openid`, `email`) | Historische Besucher, Seitenaufrufe, Quellen, Länder, Geräte & Zielseiten | Ein-Klick-Import mit automatischem Stichtag, damit Live-Daten von A7s nie doppelt gezählt werden |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | Verifizierte Webhooks + Live-API-Schlüssel (RSA ohne Secret bei Waffo; Auto-Webhook bei Waffo & Dodo) | Nettoumsatz, Neu- vs. Verlängerungsverkäufe, Erstattungen & quellenattribuierter Umsatz | Echtzeit-Webhooks + Live-Auslieferungsinspektor + 365-Tage-Backfill & 6-Std.-Abgleich |

> **Für KI-Agenten:** Diese Seite steht auch als reines Markdown unter `https://a7s.ai/docs/integrations.md` bereit und ist in `https://a7s.ai/llms.txt` indexiert. In der A7s-App enthält `/settings/integrations` außerdem das Feld **Agent-Prompt kopieren**, in dem die tatsächlichen Website-Domains und Einstellungs-URLs Ihres Workspaces bereits vorausgefüllt sind.

## Automatisch mit einem KI-Agenten verbinden

Wenn Sie **Claude Code (mit Chrome DevTools / Browser-MCP)**, **OpenClaw**, **Antigravity**, **Codex** oder einen anderen KI-Agenten nutzen, der einen Browser bedienen kann, können Sie die gesamte Einrichtung mit einem einzigen Prompt übergeben. Kopieren Sie den folgenden Prompt, fügen Sie ihn in Ihren Agenten ein und greifen Sie nur ein, wenn der Browser Sie zur Anmeldung oder 2FA auffordert.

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

Mit Google Search Console erscheinen organische Klicks, Impressionen, durchschnittliche CTR, durchschnittliche Position, Top-Suchanfragen, Top-Zielseiten und vier SEO-Chancen-Radars (**Hohe Impressionen / niedrige CTR**, **Schnelle Erfolge**, **Rückläufige Suchanfragen** und **Kannibalisierung**) direkt im Dashboard jeder Website.

### Manuelle Einrichtung

1. Öffnen Sie `/settings/integrations` (oder für eine bestimmte Website **Einstellungen → Google Search Console** unter `/dashboard/sites/<siteId>/settings#gsc`).
2. Klicken Sie auf **Google Search Console verbinden**.
3. Wählen Sie das Google-Konto, dem Ihre bestätigten Search-Console-Properties gehören, und genehmigen Sie die schreibgeschützten Berechtigungen (`https://www.googleapis.com/auth/webmasters.readonly` sowie `openid` und `email` ausschließlich zum Erkennen und Anzeigen des verbundenen Google-Kontos — es werden keine Schreib- oder Verwaltungsrechte für Search Console angefordert).
4. Nach Ihrer Rückkehr zu A7s wird jede passende Website in Ihrem Workspace (einschließlich Websites mit konfigurierten **Alias-Domains**) automatisch verknüpft und sofort synchronisiert.
5. Liegt eine Website unter einem zweiten Google-Konto, klicken Sie auf **Weiteres Google-Konto verbinden**. Außerdem können Sie **Nicht hinzugefügte Websites importieren** aufklappen, um A7s-Websites direkt aus bestätigten Search-Console-Properties anzulegen.

### Zeiträume & Backfill

- **24–48 Std. Google-Verzögerung:** Google Search Console veröffentlicht keine Suchdaten für denselben Tag. Bei der Auswahl **Heute** im Dashboard erscheinen in der Regel noch keine Search-Console-Zeilen; wechseln Sie zu **Letzte 7 Tage**, **Letzte 30 Tage** oder länger.
- **Automatischer 16-Monats-Backfill:** Die erste Verknüpfung lädt die letzten 30 Tage in wenigen Sekunden und füllt danach die übrige Historie (bis zu Googles 16-Monats-Aufbewahrungsfenster) in den nächsten 2–3 Minuten automatisch im Hintergrund nach.
- **Laufende Synchronisierung:** Verbundene Websites werden täglich automatisch aktualisiert — oder jederzeit per Klick auf **Jetzt synchronisieren**.

## Cloudflare

Über Cloudflare erhält A7s Einblick auf Edge-Ebene in Traffic, der niemals JavaScript ausführt: verifizierte KI-Crawler (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`, `Google-Extended` usw.), Suchmaschinen-Bots, Cache-Hit-Rate, Bandbreite sowie `4xx`/`5xx`-Fehlerpfade.

### Manuelle Einrichtung

1. Öffnen Sie `/settings/integrations` und scrollen Sie zu **Cloudflare**, oder öffnen Sie für eine Website **Einstellungen → Cloudflare** (`/dashboard/sites/<siteId>/settings#cloudflare`).
2. Klicken Sie auf **Read-only-Token erstellen** — damit öffnet sich Cloudflares offizielle vorausgefüllte Vorlage mit genau zwei schreibgeschützten Berechtigungen für alle Zonen (`Zone:Read` und `Zone Analytics:Read`):
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s kann weder DNS-Einträge noch Firewall-Regeln, Workers oder sonstige Zoneneinstellungen ändern.
3. Klicken Sie in Cloudflare auf **Continue to summary** → **Create Token** → **Copy**.
4. Fügen Sie das Token in A7s ein und klicken Sie auf **Token verbinden**. Passende Workspace-Websites werden automatisch verknüpft und starten sofort ihre erste Synchronisierung.
5. **Mehrere Cloudflare-Konten:** Liegt die Domain einer Website in einem anderen Cloudflare-Konto, öffnen Sie für diese Website **Einstellungen → Cloudflare** (`#cloudflare`) und fügen Sie dort direkt ein weiteres Read-only-Token ein — A7s unterstützt mehrere Cloudflare-Tokens pro Workspace.

### Zeiträume & Cloudflare-Tarifgrenzen

- **Free-Zonen:** Die GraphQL-API von Cloudflare speichert im Free-Tarif nur **24 Stunden** adaptive Crawler-/Fehler-Logs und **30 Tage** tägliche Edge-Zusammenfassungen. A7s erstellt alle 6 Stunden einen Snapshot und archiviert alle Daten dauerhaft in ClickHouse, sodass längere Zeiträume ab dem Tag der Verbindung fortlaufend anwachsen.
- **Pro- / Business- / Enterprise-Zonen:** Beim Verbinden lädt A7s automatisch bis zu **365 Tage** Edge-Traffic sowie bis zu **7 Tage** adaptive KI-Crawler- und `4xx`/`5xx`-Pfadaufschlüsselungen nach und archiviert danach weiter alle 6 Stunden.

## Google Analytics 4

Importieren Sie historischen Traffic aus Google Analytics 4, damit Ihre Langzeitdiagramme jahrelange Verläufe nahtlos neben den Live-Daten von A7s zeigen.

### Manuelle Einrichtung

1. Öffnen Sie `/settings/integrations#ga4` und klicken Sie auf **Google Analytics verbinden** (schreibgeschützte Berechtigungen: `https://www.googleapis.com/auth/analytics.readonly` sowie `openid` und `email` ausschließlich zum Erkennen und Anzeigen des verbundenen Google-Kontos — es werden keine Schreib- oder Verwaltungsrechte für GA4 angefordert).
2. Öffnen Sie die Website, in die Sie importieren möchten, unter `/dashboard/sites/<siteId>/settings#ga4-import`.
3. Prüfen Sie die automatisch zugeordnete GA4-Property (A7s berücksichtigt sowohl Ihre primäre Domain als auch konfigurierte **Alias-Domains**).
4. Prüfen Sie den Zeitraum und **Daten ab diesem Datum überspringen**:
   - A7s erkennt automatisch den frühesten Tag, für den bereits native Tracker-Daten der Website vorliegen, trägt dieses Stichtagsdatum in **Daten ab diesem Datum überspringen** ein und setzt den Standard-Importzeitraum auf die 2 Jahre unmittelbar davor.
   - Alle Tage ab diesem Stichtag werden übersprungen, sodass Live-Metriken in A7s niemals doppelt gezählt werden.
5. Klicken Sie auf **GA4-Verlauf importieren**. Importe sind idempotent — ein erneuter Lauf für denselben Zeitraum ersetzt vorherige GA4-Zeilen für diese Tage, ohne Werte zu duplizieren.

Um außerdem `gtag.js` im Code Ihrer Website durch das A7s-Skript zu ersetzen, folgen Sie [Migration von Google Analytics 4](/de/docs/migrate/google-analytics). Sie wechseln stattdessen von Plausible? Folgen Sie [Migration von Plausible](/de/docs/migrate/plausible) für den 1-Klick-`.zip`-Historienimport und einen End-to-End-Migrationsprompt für KI-Agenten.

## Waffo, Stripe, Creem, Dodo Payments

Verbinden Sie Ihren Zahlungsanbieter direkt, damit A7s verifizierte Zahlungen, Abo-Verlängerungen und Erstattungen automatisch erfasst — ganz ohne eigenen Server-Webhook-Code. Jeder Connector unterstützt **365-Tage-Historien-Backfill**, **automatischen 6-Stunden-Abgleich**, **Schutz vor Testmodus-Schlüsseln** sowie einen **Live-Webhook-Auslieferungsinspektor** in den Website-Einstellungen.

### Waffo Pancake Schnelleinrichtung (empfohlen)

Waffo Pancake unterstützt zwei Einrichtungsmodi:

- **Option 1 · Workspace-Multi-Store-Sync (Auto-Webhook + 365-Tage-Backfill):**
  1. Öffnen Sie `/settings/integrations#payments` und klicken Sie auf **Waffo-Konto hinzufügen**.
  2. Geben Sie Ihre **Merchant ID** (`MER_…`) und Ihren **Production API Private Key** ein (ruhend AES-256-GCM-verschlüsselt gespeichert; genutzt für schreibgeschützten GraphQL-Backfill und Webhook-Registrierung).
  3. A7s erkennt automatisch alle Stores unter diesem Merchant, ordnet passende Websites in Ihrem Workspace zu, registriert den Produktions-Webhook selbstständig und lädt bis zu **365 Tage** erfolgreicher Zahlungen (über `periodNumber` präzise in Neu- vs. Verlängerungsumsatz aufgeteilt) und Erstattungen nach — inklusive 6-Stunden-Abgleich.
- **Option 2 · Webhook-Modus ohne Secret (kein Private Key nötig):**
  1. Öffnen Sie für eine Website `/dashboard/sites/<siteId>/settings#payments` und wechseln Sie zum Tab **Waffo**.
  2. Klicken Sie auf **Waffo-Webhook aktivieren (kein Secret erforderlich)** — A7s prüft `X-Waffo-Signature: t=...,v1=...` automatisch mithilfe des offiziellen Produktions-RSA-Public-Keys von Waffo.
  3. Fügen Sie die generierte URL in den Waffo Store Webhooks ein und wählen Sie `order.completed`, `subscription.payment_succeeded` und `refund.succeeded`.

### Dodo Payments Schnelleinrichtung (Auto-Webhook + 365-Tage-Backfill)

1. Öffnen Sie `/dashboard/sites/<siteId>/settings#payments` und wählen Sie **Dodo Payments**.
2. Fügen Sie Ihren **Live API Key** ein (aus dem Dodo Payments Dashboard → Developer → API Keys) und klicken Sie auf **Speichern & verbinden**.
3. A7s registriert seinen Webhook-Endpunkt in Dodo Payments automatisch für `payment.succeeded` und `refund.succeeded`, ruft das **Standard Webhooks**-Signatur-Secret (`whsec_…`) ab, speichert es verschlüsselt und startet einen **365-Tage-Historien-Backfill** plus 6-Stunden-Abgleich.
4. *(Optionaler reiner Webhook-Modus)* Klicken Sie auf **Webhook-URL generieren**, registrieren Sie sie in Dodo Payments für `payment.succeeded` und `refund.succeeded` und fügen Sie das Signatur-Secret `whsec_…` in A7s ein.

### Einrichtung von Stripe & Creem

1. Öffnen Sie für eine Website **Einstellungen → Zahlungsumsätze** unter `/dashboard/sites/<siteId>/settings#payments`.
2. Wählen Sie **Stripe** oder **Creem**.
3. Fügen Sie einen **Live API Key** für den sofortigen **365-Tage-Historien-Backfill** und 6-Stunden-Abgleich ein (für Stripe nutzen Sie die vorausgefüllte Vorlage für einen schreibgeschützten Restricted Key unten; enthält Ihr Stripe-Schlüssel zusätzlich `webhook_write`, registriert A7s den Webhook-Endpunkt und speichert sein Signatur-Secret automatisch):
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
4. Für Echtzeit-Webhooks (falls nicht automatisch registriert) kopieren Sie die eindeutige Webhook-URL Ihrer Website:
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   Registrieren Sie die URL im Dashboard Ihres Anbieters für die untenstehenden Events und speichern Sie das Signatur-Secret in A7s:

| Anbieter | Zu abonnierende Events | Signaturprüfung | API-Backfill |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **Nicht erforderlich** (integrierter offizieller RSA-Public-Key) | 365 Tage + 6-Std.-Auto-Sync (Auto-Webhook über Workspace-Hub) |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Webhook-Signatur-Secret (`whsec_…`) | 365 Tage + 6-Std.-Auto-Sync über Live Restricted Key |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Webhook-Signatur-Secret (`whsec_…`, `creem-signature`) | 365 Tage + 6-Std.-Auto-Sync über Live API Key |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks (`whsec_…`, mit API-Schlüssel automatisch gespeichert) | 365 Tage + 6-Std.-Auto-Sync (Auto-Webhook über Live API Key) |

> **Stripe-Hinweis:** Abonnieren Sie nur `charge.succeeded` und `charge.refunded`. Wenn passende Rechnungs-/Checkout-Daten und Berechtigungen vorhanden sind, unterstützt der schreibgeschützte Restricted Key zusätzlich die Verlängerungs-Klassifizierung und ergänzt die Zuordnung für Zahlungen (Erstattungen lesen die Charge-/Refund-Metadaten direkt).

5. Prüfen Sie den Inspektor **Letzte Webhook-Auslieferungen** direkt unter den Connector-Einstellungen, um Signaturprüfungen, erfasste Beträge und Attributions-Treffer in Echtzeit zu überprüfen.

### Umsatz Traffic-Quellen zuordnen

Lesen Sie die Besucher-ID zu Beginn des Checkouts einmal im Browser aus. Ergänzen Sie die vorhandenen Zahlungsmetadaten um die zurückgegebenen Felder und setzen Sie den Checkout sofort fort.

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

Informationen zu eigenen serverseitigen Zahlungsereignissen oder browserseitigen Umsatzaufrufen finden Sie unter [Umsatz](/de/docs/revenue).

## Fehlerbehebung

- **Search Console ist bei „Heute“ leer:** Google stellt Search-Console-Metriken mit einer Verzögerung von 24–48 Stunden bereit. Stellen Sie den Dashboard-Zeitraum auf **Letzte 7 Tage** oder **Letzte 30 Tage** um (der leere Zustand bietet dafür auch 1-Klick-Schaltflächen).
- **Cloudflare Free zeigt nur die letzten Tage:** Im Free-Tarif behält Cloudflare nur 24 Stunden adaptive Crawler-Logs an der Edge. Lassen Sie die Integration verbunden — A7s archiviert alle 6 Stunden, sodass Ihre Historie ab dem Tag der Verbindung dauerhaft wächst.
- **Die Domain einer Website wurde nicht automatisch zugeordnet:** Hinterlegen Sie frühere oder zusätzliche Domains unter **Einstellungen → Allgemein → Alias-Domains** der Website, oder wählen Sie die Property bzw. Zone manuell im Dropdown aus.
- **Zugriff widerrufen:** Sie können jederzeit unter `/settings/integrations` eine Website lösen oder ein Konto trennen (gespeicherte Zugangsdaten in A7s werden dabei sofort gelöscht). Außerdem können Sie den Google-OAuth-Zugriff in den Sicherheitseinstellungen Ihres Google-Kontos widerrufen oder API-Tokens in Cloudflare und Stripe löschen.
