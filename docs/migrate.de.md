---
title: Umstieg von einem anderen Tool
description: Leitfäden für Menschen und KI-Agenten, um Website, eigene Ereignisse und historische Daten zu A7s umzuziehen — inklusive Parallelabgleich per API oder MCP.
---

Der Umstieg auf A7s ist sowohl für Menschen als auch für Coding-Agenten (Claude Code, Antigravity, Codex) ausgelegt. Jeder Leitfaden unten enthält eine Funktionszuordnung und einen direkt kopierbaren Prompt, der Ihre Website in **zwei sicheren Phasen** migriert:

1. **Parallelbetrieb (Dual-Tracking).** Der Agent fügt A7s neben Ihrem bisherigen Analysetool hinzu und spiegelt interaktive Ereignisse an beide. Es wird noch nichts entfernt.
2. **Prüfen & umschalten.** Importieren Sie Ihre historischen Daten, vergleichen Sie die Zahlen über einige Tage (manuell oder automatisch über A7s MCP / API) und bitten Sie den Agenten anschließend, das alte Tool zu entfernen.

## Für KI-Agenten

Jede Dokumentationsseite auf A7s steht durch Anhängen von `.md` als reines Markdown zur Verfügung (zum Beispiel `https://a7s.ai/docs/migrate/plausible.md`), und das vollständige maschinenlesbare Verzeichnis liegt unter `https://a7s.ai/llms.txt`.

Agenten können Ihre Migration außerdem automatisch mit schreibgeschütztem Analysezugriff prüfen:

- **MCP-Server (`https://a7s.ai/mcp`)**: Verbinden Sie Claude Code, Antigravity, VS Code oder ChatGPT per OAuth und verwalten Sie autorisierte Clients unter **Einstellungen → Verbundene Apps** (`/settings/connected-apps`). Siehe [MCP-Server](/de/docs/mcp).
- **API-Schlüssel (`a7s_k_…`)**: Erstellen, prüfen oder widerrufen Sie Workspace-API-Schlüssel unter **Einstellungen → API-Schlüssel** (`/settings/apikeys`) für Skripte, CI-Abgleiche oder MCP-Clients ohne OAuth. Siehe [API](/de/docs/api).

## Wählen Sie Ihr aktuelles Tool

- [Plausible](/de/docs/migrate/plausible) *(inkl. 1-Klick-Historienimport per `.zip` / CSV)*
- [Google Analytics 4](/de/docs/migrate/google-analytics)
- [Umami](/de/docs/migrate/umami)
- [DataFast](/de/docs/migrate/datafast)
- [Vercel Web Analytics](/de/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/de/docs/migrate/cloudflare-web-analytics)
- [PostHog](/de/docs/migrate/posthog)
- [Matomo](/de/docs/migrate/matomo)
- [Fathom Analytics](/de/docs/migrate/fathom)
- [Simple Analytics](/de/docs/migrate/simple-analytics)
- [Microsoft Clarity](/de/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/de/docs/migrate/baidu-tongji)

## Bevor Sie beginnen

Fügen Sie Ihre Website in A7s hinzu und kopieren Sie ihren öffentlichen Website-Schlüssel (beginnt mit `s_`). Jeder Prompt beginnt mit `My A7s site key is SITE_KEY.` — ersetzen Sie `SITE_KEY`, bevor Sie ihn in Ihren Agenten einfügen. Wenn Sie zusätzlich die [serverseitige Erfassung](/de/docs/server-side) für KI-Crawler oder verifizierte Umsatz-Webhooks aktivieren, hinterlegen Sie den geheimen Schlüssel (`a7s_sk_…`) selbst in Ihrer Server-Umgebung; fügen Sie ihn niemals in einen Prompt ein und committen Sie ihn nie in Git.

## Historische Daten importieren

A7s bewahrt aggregierte Tagessummen in jedem Tarif dauerhaft auf und unterstützt den direkten Import früherer Daten unter **Website-Einstellungen → Verlauf importieren (Plausible ZIP / CSV)**:

- **Aus Plausible**: Exportieren Sie das `.zip`-Archiv Ihrer Website in Plausible und ziehen Sie das gesamte `.zip` direkt in A7s. Alle 8 Kerntabellen (`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`) werden mit einem Klick entpackt und importiert.
- **Aus GA4, Umami, Fathom, Matomo oder jedem anderen Tool**: Exportieren Sie tägliche Übersichts-CSVs mit einer Spalte `date` (`YYYY-MM-DD`) sowie `visitors` / `pageviews` (und optional einer Dimensionsspalte `page`, `source`, `country`, `device`, `browser`, `operating_system` oder `name` + `events`) und laden Sie diese auf derselben Seite hoch.
- **Doppelzählungen beim Parallelbetrieb vermeiden**: Setzen Sie das optionale Feld **Daten ab diesem Datum überspringen** auf den ersten Tag, an dem A7s Live-Traffic erfasst hat. Ein erneuter Upload derselben Datei wird durch ClickHouse automatisch dedupliziert.
- **Tagessummen bei importierten Tagen & 1-Klick-Wechsel zu Live-Daten**: Zeiträume, die importierte Tage enthalten, lesen automatisch aus den Tagessummen (importierte Tage summieren tägliche Besucherschätzungen, Live-Tage werden über Tage dedupliziert; Filter und Stundenansicht pausieren). Über den Hinweis im Website-Dashboard wechseln Sie mit einem Klick auf **Nur Live-Daten ab …** direkt in den Live-Zeitraum mit Filtern und Stundendiagrammen.

## Rechnen Sie im Parallelbetrieb mit kleinen Abweichungen

Zwei Analysetools stimmen selten bis auf den einzelnen Besucher überein:

- **Menschen vs. KI**: A7s trennt menschliche Besucher von KI-Crawlern, Fetchern, Agenten und Bots. Andere Tools verwerfen KI-Traffic komplett oder mischen Headless-Browser in die menschlichen Besucherzahlen.
- **Eindeutige Besucher über 7–30 Tage**: Cookielose Tools (wie Plausible) setzen Besucher-Hashes täglich um Mitternacht zurück. A7s verwendet standardmäßig eine First-Party-Zufalls-ID, sodass wiederkehrende Besucher über mehrere Tage hinweg dedupliziert werden. Schon an einem einzelnen Tag können die Besucherzahlen um mehr als 10 % voneinander abweichen, und der Abstand wächst meist mit der Zahl der Tage; nahe beieinander liegen sollten die Aufrufe. Siehe [warum die Besucherzahlen von Plausible abweichen](/de/docs/comparing-numbers#plausible). Im [cookielosen Modus](/de/docs/privacy-options) wechselt auch A7s seine ID täglich.
- **Vergleichbare Absprungrate**: Spiegeln Sie niemals passive Viewport- oder Impressions-Ereignisse an A7s, wenn Ihr altes Tool sie ignoriert hat — interaktive eigene Ereignisse zählen sowohl in Plausible als auch in A7s als Interaktion.

## 1-Klick-Verlaufsimport (GA4, Plausible, Umami, Fathom, Simple Analytics, Matomo)

Unter **Website-Einstellungen** (`#ga4-import` und `#import-history`) übernimmt A7s den Verlauf aller gängigen Tools inklusive automatischem Stichtags-Schutz (`Skip dates on/after`) und zeilenweiser Nur-Anfügen-Deduplizierung (bereits vorhandene `(Datum, Dimension, Schlüssel)`-Einträge werden übersprungen und nicht überschrieben):

- **Google Analytics 4**: 1-Klick-Google-OAuth-Import (bis zu 2 Jahre, 7 Dimensionen) oder GA4-CSV-Upload (`#`-Kommentare, `YYYYMMDD` & Ländernamen werden automatisch erkannt).
- **Plausible**: Das gesamte `.zip`-Exportarchiv direkt hochladen (alle 8 Kerntabellen automatisch).
- **Umami**: Einzelne `website_event`-Roh-CSV (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_name`) direkt hochladen — A7s aggregiert sie automatisch im Browser in bis zu 8 Tages-Tabellen; Summen-CSVs funktionieren ebenfalls.
- **Fathom, Simple Analytics & Matomo**: CSV-Exporte (Komma oder Semikolon `;`, `uniques`, `nb_uniq_visitors`, `pathname`, Ländernamen) direkt hochladen.

### Agent-Ausführungsplan (für Claude Code, Codex & Antigravity)

1. Erkenne das aktuelle Tracking-Tool im Code und lies dessen Markdown-Leitfaden unter `https://a7s.ai/de/docs/migrate/<provider>.md`.
2. **Phase 1A**: Importiere zuerst den Verlauf über `/de/dashboard/sites/<siteId>/settings#ga4-import` (GA4) oder `#import-history` (Plausible/Umami/Fathom/Simple Analytics/Matomo) — pausiere sofort bei Login, 2FA oder CAPTCHA.
3. **Phase 1B**: Füge das A7s-Skript parallel zum bestehenden Tool hinzu, spiegle interaktive Events per `try/catch` (ohne PII), führe Tests aus und **stoppe vor dem Entfernen des alten Tools**.
4. **Phase 2 (erst nach Freigabe)**: Vergleiche nach 24–72 h über A7s MCP (`https://a7s.ai/mcp`) und entferne das alte Tool.

### Weitere Tools (2026 getestete Alternativen & Migrationsguides)

**Lightweight & Privacy**

- [Pirsch Analytics](/de/docs/migrate/pirsch) · [Vergleich](/de/vs/pirsch)
- [Swetrix](/de/docs/migrate/swetrix) · [Vergleich](/de/vs/swetrix)
- [Cabin Analytics](/de/docs/migrate/cabin) · [Vergleich](/de/vs/cabin)
- [GoatCounter](/de/docs/migrate/goatcounter) · [Vergleich](/de/vs/goatcounter)
- [Clicky Web Analytics](/de/docs/migrate/clicky) · [Vergleich](/de/vs/clicky)
- [Statcounter](/de/docs/migrate/statcounter) · [Vergleich](/de/vs/statcounter)
- [Ahrefs Web Analytics](/de/docs/migrate/ahrefs-web-analytics) · [Vergleich](/de/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/de/docs/migrate/seline) · [Vergleich](/de/vs/seline)
- [OpenPanel](/de/docs/migrate/openpanel) · [Vergleich](/de/vs/openpanel)
- [Vemetric](/de/docs/migrate/vemetric) · [Vergleich](/de/vs/vemetric)
- [Rybbit](/de/docs/migrate/rybbit) · [Vergleich](/de/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/de/docs/migrate/mixpanel) · [Vergleich](/de/vs/mixpanel)
- [Amplitude](/de/docs/migrate/amplitude) · [Vergleich](/de/vs/amplitude)
- [Hotjar (Contentsquare)](/de/docs/migrate/hotjar) · [Vergleich](/de/vs/hotjar)
- [Piwik PRO](/de/docs/migrate/piwik-pro) · [Vergleich](/de/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/de/docs/migrate/peec-ai) · [Vergleich](/de/vs/peec-ai)
- [Otterly.AI](/de/docs/migrate/otterly-ai) · [Vergleich](/de/vs/otterly-ai)
- [Profound](/de/docs/migrate/profound) · [Vergleich](/de/vs/profound)
- [Semrush AI Visibility](/de/docs/migrate/semrush) · [Vergleich](/de/vs/semrush)

**China & Asia**

- [51.la (51LA)](/de/docs/migrate/51la) · [Vergleich](/de/vs/51la)
