---
title: Plausible
description: Vollständiger Leitfaden für Menschen und KI-Agenten, um Skripte, eigene Ereignisse, Umsätze und die komplette Historie von Plausible (Cloud oder Self-Hosted CE) in einem Zug zu A7s umzuziehen.
---

A7s ist als direktes Upgrade von Plausible (sowohl Plausible Cloud als auch Self-Hosted Plausible CE) aufgebaut. Sie behalten das aufgeräumte Ein-Seiten-Dashboard, bestehende CSS-Klassen wie `plausible-event-name=` und `plausible-event-prop-*=` funktionieren ohne Änderungen am HTML weiter, Ihr komplettes Plausible-`.zip`-Archiv lässt sich mit einem Klick importieren, und Sie erhalten KI-Crawler-/Agenten-Tracking, serverseitige Umsatzattribution sowie MCP-/API-Zugriff.

> **Für KI-Agenten:** Diese Seite wird auch als reines Markdown unter `https://a7s.ai/docs/migrate/plausible.md` ausgeliefert und ist in `https://a7s.ai/llms.txt` indexiert. In A7s bieten sowohl `/settings/integrations` (Tab **Von Plausible migrieren**) als auch die Karte `/dashboard/sites/<siteId>/settings#import-history` jeder Website eine 1-Klick-Schaltfläche **Plausible-Migrationsprompt kopieren**, in der Ihr Website-Schlüssel und Ihre Import-URL bereits vorausgefüllt sind.

**Kann Plausible einen Headless-Browser als Besucher zählen?** Ja, wenn er die Prüfungen auf Automatisierung, Netzwerk und Zugriffsmuster passiert. Auch A7s kann ihn übersehen. Mit der Traffic-Qualität kannst du Eingaben vergleichen, stille Leser behalten und Verdachtsfälle prüfen. Eine Eingabe beweist keine menschliche Identität. [Traffic-Qualität](/de/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## Funktions- & API-Zuordnung

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })` (oder verifiziert serverseitig über `/api/collect`) |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **Nativ ab Werk** — `a7s-privacy.js` liest sowohl `plausible-event-name=` als auch `plausible-event-prop-*=` automatisch |
| `script.outbound-links.file-downloads.js` | `data-outbound-links` und/oder `data-file-downloads` am `<script>`-Tag ergänzen |
| `script.hash.js` / Formularübermittlungen / Scroll-Tiefe | `data-hash-routing`, `data-form-submissions` und/oder `data-scroll-depth` ergänzen |
| Manuell in den Plausible-Einstellungen konfigurierte Ziele | Keine Einrichtung nötig — jedes eigene Ereignis wird automatisch nach Name und Eigenschaften indexiert |
| Plausible Export-CSV-`.zip`-Archiv | 1-Klick-`.zip`-Import unter **Website-Einstellungen → Verlauf importieren** (`#import-history`, 8 Tabellen inkl. `custom_events`) |

> **Hinweis zur Absprungrate beim Parallelbetrieb:** Aktivieren Sie `data-outbound-links` / `data-file-downloads` / `data-form-submissions` nur dann, wenn Ihr aktuelles Plausible-Skript diese ebenfalls aktiviert hat; andernfalls senken zusätzliche interaktive Ereignisse die Absprungrate in A7s im Vergleich zu Plausible. Passive `data-scroll-depth`-Heartbeats beeinflussen die Absprungrate niemals.

Plausible speichert nichts im Browser (täglicher Hash-Reset). A7s nutzt standardmäßig eine First-Party-Zufalls-ID, damit wiederkehrende Besucher über Tage hinweg dedupliziert werden; aktivieren Sie den [cookielosen Modus](/de/docs/privacy-options), wenn Sie die tägliche Zurücksetzung von Plausible wünschen.

---

## Option 1 · End-to-End-Migration mit einem KI-Agenten (Browser + Code)

Wenn Sie **Claude Code (mit Chrome DevTools / Browser-MCP)**, **OpenClaw**, **Antigravity** oder **Codex** nutzen, fügen Sie diesen einzelnen Prompt ein, um **sowohl** den Export und Import Ihrer Plausible-`.zip`-Historie im Browser **als auch** das parallele Einbinden von A7s in Ihrer Codebasis zu automatisieren. Ersetzen Sie `SITE_KEY`, falls Sie die Website bereits angelegt haben (oder lassen Sie sie den Agenten in A7s anlegen).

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

## Option 2 · Manueller Import historischer Daten

### Web-Upload (empfohlen, bis 15 MB pro CSV)

1. Öffnen Sie in Plausible (Cloud oder Self-Hosted CE) **Site Settings → Imports & Exports → Export** und klicken Sie auf **Download** (oder **Prepare download**). Plausible exportiert ein einzelnes Archiv wie `example_com_20261209.zip`.
2. Öffnen Sie in A7s Ihre Website → **Einstellungen → Verlauf importieren (Plausible ZIP / CSV)** (`/dashboard/sites/<siteId>/settings#import-history`).
3. **Automatischer Stichtagsschutz:** Hat A7s für diese Website bereits Live-Ereignisse empfangen, wird **Daten ab diesem Datum überspringen** automatisch mit dem ersten lokalen Live-Tag der Website vorausgefüllt, sodass der Umstellungstag niemals doppelt gezählt wird.
4. Klicken Sie auf **ZIP oder CSV auswählen** und wählen Sie das heruntergeladene `.zip`-Archiv direkt aus (kein manuelles Entpacken erforderlich).
5. A7s entpackt und importiert alle 8 unterstützten Tabellen automatisch in tägliche Verlaufszusammenfassungen:
   - `imported_visitors_*.csv` → tägliche Besucher & Seitenaufrufe
   - `imported_pages_*.csv` → Top-Seiten
   - `imported_sources_*.csv` → Akquisitionsquellen (`Direct / None` → `Direct`)
   - `imported_locations_*.csv` → Länder (ISO-2)
   - `imported_devices_*.csv` → Geräte (`Laptop` → `desktop`)
   - `imported_browsers_*.csv` → Browser
   - `imported_operating_systems_*.csv` → Betriebssysteme
   - `imported_custom_events_*.csv` → eigene Ereignisse / Ziele
   *(Hilfsdateien wie `imported_entry_pages`, `imported_exit_pages` und `imported_custom_props` werden sicher übersprungen.)*
6. Klicken Sie auf **Importieren** — der importierte Verlauf erscheint sofort in den Ansichten Letzte 7 T / 30 T / 12 M / Gesamtzeitraum. CSV-Importe arbeiten im **Nur-Anfügen-Modus (Append-only)** und überspringen bestehende Einträge zeilenweise nach `(Datum, Dimension, Schlüssel)` (bestehende Zeilen werden weder doppelt gezählt noch überschrieben; falls Sie bereits importierte CSV-Daten für eine bestimmte Tabelle oder einen Zeitraum ersetzen müssen, laden Sie keine geänderte CSV über bestehende Zeilen hoch, sondern kontaktieren Sie `support@a7s.ai` für einen sauberen gezielten Austausch).

### Sehr große Plausible-Exporte (> 15 MB oder > 150.000 Zeilen pro CSV)

Uploads im Browser unterstützen bis zu **15 MB** und **150.000 Zeilen** pro CSV-Datei. Überschreitet eine einzelne CSV dieses Limit, teilen Sie sie nach Zeitraum auf (z. B. pro Jahr oder Quartal, jeweils mit Kopfzeile) und laden Sie die Teile nacheinander hoch — der Nur-Anfügen-Modus mit zeilenweiser Deduplizierung fügt sie sicher ohne Duplikate zusammen. Bei Exporten mit mehreren Millionen Zeilen wenden Sie sich an `support@a7s.ai`, damit wir beim Massenimport helfen können.

---

## Schritt 3 · Parallelbetrieb automatisch per MCP oder API prüfen

Verwalten Sie Ihre Schlüssel und OAuth-Verbindungen in A7s unter **Einstellungen**:

- **API-Schlüssel**: `/settings/apikeys` (`a7s_k_…`-Schlüssel erstellen/widerrufen sowie schnelle MCP-Kopierbefehle). Siehe [API](/de/docs/api).
- **Verbundene Apps (MCP)**: `/settings/connected-apps` (OAuth-Sitzungen für Claude Code, Antigravity, ChatGPT). Siehe [MCP-Server](/de/docs/mcp).

Sobald die Verbindung zu `https://a7s.ai/mcp` steht, lassen Sie beide Tools mindestens einen vollen Tag parallel laufen (besser drei bis sieben). Fügen Sie dann diesen Prüf-Prompt in Ihren Agenten ein:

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

**Weniger Besucher in A7s sind normal.** Plausible erkennt Besucher an einem Hash, der täglich wechselt. Wer das Netzwerk wechselt oder an einem anderen Tag wiederkommt, zählt deshalb erneut. A7s speichert eine zufällige ID im Browser und zählt jeden Browser im ganzen Zeitraum einmal. Prüfen Sie Ihre Einrichtung anhand der Aufrufe und lesen Sie, [warum die Besucherzahlen von Plausible abweichen](/de/docs/comparing-numbers#plausible).
