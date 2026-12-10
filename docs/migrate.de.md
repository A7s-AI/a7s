---
title: Umstieg von einem anderen Tool
description: Leitfäden für Menschen und KI-Agenten, um Website, eigene Ereignisse und historische Daten zu A7s umzuziehen — inklusive Parallelabgleich per API oder MCP.
---

Der Umstieg auf A7s ist sowohl für Menschen als auch für Coding-Agenten (Claude Code, Cursor, Codex) ausgelegt. Jeder Leitfaden unten enthält eine Funktionszuordnung und einen direkt kopierbaren Prompt, der Ihre Website in **zwei sicheren Phasen** migriert:

1. **Parallelbetrieb (Dual-Tracking).** Der Agent fügt A7s neben Ihrem bisherigen Analysetool hinzu und spiegelt interaktive Ereignisse an beide. Es wird noch nichts entfernt.
2. **Prüfen & umschalten.** Importieren Sie Ihre historischen Daten, vergleichen Sie die Zahlen über einige Tage (manuell oder automatisch über A7s MCP / API) und bitten Sie den Agenten anschließend, das alte Tool zu entfernen.

## Für KI-Agenten

Jede Dokumentationsseite auf A7s steht durch Anhängen von `.md` als reines Markdown zur Verfügung (zum Beispiel `https://a7s.ai/docs/migrate/plausible.md`), und das vollständige maschinenlesbare Verzeichnis liegt unter `https://a7s.ai/llms.txt`.

Agenten können Ihre Migration außerdem automatisch mit schreibgeschütztem Analysezugriff prüfen:

- **MCP-Server (`https://a7s.ai/mcp`)**: Verbinden Sie Claude Code, Cursor, VS Code oder ChatGPT per OAuth und verwalten Sie autorisierte Clients unter **Einstellungen → Verbundene Apps** (`/settings/connected-apps`). Siehe [MCP-Server](/de/docs/mcp).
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

## Rechnen Sie im Parallelbetrieb mit kleinen Abweichungen

Zwei Analysetools stimmen selten bis auf den einzelnen Besucher überein:

- **Menschen vs. KI**: A7s trennt menschliche Besucher von KI-Crawlern, Fetchern, Agenten und Bots. Andere Tools verwerfen KI-Traffic komplett oder mischen Headless-Browser in die menschlichen Besucherzahlen.
- **Eindeutige Besucher über 7–30 Tage**: Cookielose Tools (wie Plausible) setzen Besucher-Hashes täglich um Mitternacht zurück. A7s verwendet standardmäßig eine First-Party-Zufalls-ID, sodass wiederkehrende Besucher über mehrere Tage hinweg dedupliziert werden (Tageswerte bleiben sehr nah beieinander; 30-Tage-Uniques liegen in A7s typischerweise etwas niedriger, sofern Sie nicht den [cookielosen Modus](/de/docs/privacy-options) aktivieren).
- **Vergleichbare Absprungrate**: Spiegeln Sie niemals passive Viewport- oder Impressions-Ereignisse an A7s, wenn Ihr altes Tool sie ignoriert hat — interaktive eigene Ereignisse zählen sowohl in Plausible als auch in A7s als Interaktion.
