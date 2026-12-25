---
title: MCP-Server
description: Fragen Sie Claude, ChatGPT, Antigravity oder einen anderen MCP-Client nach Ihrem Traffic, mit echten Zahlen.
---

A7s stellt deinem Agenten dieselben Berichte wie im Dashboard zur Verfügung. Standardmäßig ist der Zugriff schreibgeschützt. Schreibzugriff und der Verbrauch von Guthaben erfordern eigene Berechtigungen.

Die Adresse des Servers lautet:

```
https://a7s.ai/mcp
```

Verifiziert im [Glama MCP Connectors Verzeichnis](https://glama.ai/mcp/connectors/ai.a7s/a7s):

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[Traffic-Qualität](/de/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## Verbinden

Die meisten Assistenten verbinden sich allein über diese Adresse. Wenn Sie sie hinzufügen, öffnet der Assistent eine Seite von A7s: Melden Sie sich an, wählen Sie den Workspace, den er lesen darf, und erlauben Sie den Zugriff (siehe [Anmeldung](#anmeldung)).

### claude.ai und Claude Desktop

Öffnen Sie in claude.ai oder Claude Desktop **Einstellungen → Konnektoren (Connectors)**, wählen Sie **Benutzerdefinierten Konnektor hinzufügen (Add custom connector)**, nennen Sie ihn A7s und geben Sie `https://a7s.ai/mcp` ein. Claude öffnet die Anmeldeseite; sobald Sie den Zugriff erlauben, steht der Konnektor in Ihren Chats zur Verfügung.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Führen Sie dann in Claude Code `/mcp` aus, wählen Sie a7s und melden Sie sich an.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex öffnet die Anmeldeseite im Browser. Falls nicht, führen Sie `codex mcp login a7s` aus.

### ChatGPT

Fügen Sie in ChatGPT einen Konnektor mit der URL `https://a7s.ai/mcp` und OAuth als Authentifizierung hinzu: unter **Einstellungen → Apps und Konnektoren (Apps & Connectors)**, nachdem Sie in den erweiterten Einstellungen den Entwicklermodus eingeschaltet haben. ChatGPT öffnet die Anmeldeseite.

### Antigravity

Ergänze A7s in der Datei `mcp_config.json` unter `mcpServers`. Behalte deine anderen Server bei. [Antigravity MCP](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

Mit dem Speichern ist die Verbindung noch nicht hergestellt, Sie müssen sich noch anmelden. Öffnen Sie in der Antigravity-App **Plugins → Installed** und klicken Sie unter MCP Servers neben `a7s` auf **Authenticate**; in der Antigravity-CLI führen Sie `/mcp` aus und wählen `a7s`. Stimmen Sie im Browser zu. Wird ein Code angezeigt, fügen Sie ihn in Antigravity ein.

### VS Code

In `.vscode/mcp.json`:

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

VS Code fordert Sie zur Anmeldung auf, wenn der Server zum ersten Mal startet.

### Andere Clients

Jeder Client, der MCP über Streamable HTTP spricht, kann sich verbinden, mit OAuth oder [einem API-Schlüssel](#mit-einem-api-schlüssel).

## Anmeldung

Wenn sich ein Assistent zum ersten Mal verbindet, zeigt A7s eine Seite, die die App nennt und angibt, wohin sie Sie zurückschickt. Melden Sie sich an, falls Sie es noch nicht sind, wählen Sie den **Workspace**, den sie lesen darf, und wählen Sie **Erlauben**.

- Der Assistent liest alle Websites dieses einen Workspaces und sonst nichts. Soll er einen anderen Workspace lesen, verbinden Sie ihn erneut und wählen Sie diesen.
- Er kann nur lesen: Kein Tool ändert etwas.
- Er bleibt verbunden: Sein Zugriff erneuert sich, solange Sie ihn nutzen.
- **Einstellungen → Verbundene Apps** listet jede App auf, der Sie den Zugriff erlaubt haben, mit ihrem Workspace und dem Zeitpunkt, an dem sie zuletzt etwas gelesen hat. Widerrufen Sie sie dort, verliert sie sofort den Zugriff. Der Zugriff endet auch, wenn Sie den Workspace verlassen.

### Mit einem API-Schlüssel

Clients, die sich nicht mit OAuth anmelden können, und Ihre eigenen Skripte können stattdessen einen API-Schlüssel verwenden: Erstellen Sie einen unter **Einstellungen → API-Schlüssel** (siehe [API](/de/docs/api)) und senden Sie ihn als Header, `Authorization: Bearer a7s_…`. Zum Beispiel in Claude Code:

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

oder in Antigravity:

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

Ein Schlüssel liest alle Websites seines Workspaces und teilt sich sein Anfragekontingent mit der API.

## Tools

| Tool | Was es beantwortet |
| --- | --- |
| `list_sites` | Die Websites, die der Assistent lesen kann, mit ihren IDs und Zeitzonen. Bei OAuth oder API-Schlüsseln des Arbeitsbereichs werden für zugängliche Websites auch der öffentliche `siteKey` und `cookieless` zurückgegeben. Bei Freigabelinks fehlen beide Felder. |
| `get_top_stats` | Besucher, Seitenaufrufe, KI-Besuche, der KI-Anteil am Traffic, von KI-Assistenten vermittelte Besucher und Umsatz, verglichen mit dem Zeitraum davor. |
| `get_timeseries` | Dasselbe im Zeitverlauf, nach Stunde, Tag oder Monat. |
| `get_breakdown` | Die häufigsten Werte einer Dimension: Seiten, Quellen, Kanäle, Kampagnen, Länder, Geräte, Browser, KI-Agenten, Ereignisse. Auch für die letzten 30 Minuten. |
| `get_ai_readers` | Welche KI-Crawler, KI-Assistenten und KI-Agenten die Website lesen, und die anderen Bots. |
| `get_realtime` | Wer gerade auf der Website ist, Minute für Minute. |
| `get_revenue` | Umsatz danach, woher die zahlenden Besucher zuerst kamen. |

Datumsangaben sind Tage in der Zeitzone der Website. Der Assistent wählt die Argumente anhand Ihrer Frage; er kann auch filtern, zum Beispiel auf ein Land oder eine Seite, und nur Menschen oder nur KI zählen.

Seitenpfade, Quellen, Kampagnen, Ereignisnamen und Bot-Namen stammen von Ihren Besuchern, und ein Besucher kann sie alles sagen lassen, sogar etwas, das wie eine Anweisung klingt. A7s setzt sie in dem, was der Assistent zuerst liest, in Anführungszeichen, kürzt lange Werte und sagt dem Assistenten, dass es Daten sind und nie Anweisungen.

## Beispielfragen

- „Wie viele Menschen haben example.com diese Woche besucht, und wie ist das im Vergleich zur Vorwoche?“
- „Welche Seiten lesen KI-Crawler in diesem Monat am meisten, und welche Assistenten schicken Menschen auf die Website?“
- „Woher kam der Umsatz des letzten Monats, nach Kanal?“

## Limits

Der Assistent hat 60 Anfragen in beliebigen 10 Sekunden und 600 pro Stunde, gezählt pro API-Schlüssel oder, bei OAuth, pro Person und App, gemeinsam mit der API. Eine Frage kann bis zu 15 Sekunden dauern.

### Alle 46 nativen MCP-Tools (23 Kern-Tools + 23 SEO- & KI-Wachstums-Tools)

![A7s Ask AI Dialog mit 4 Analyse-Presets, 19-teiligem Paket und Nur-Lese-API-Schlüssel](./media/ask-ai-dialog-en.png)

Der Katalog umfasst insgesamt **46 Tools** einschließlich der oben genannten. Die verfügbaren Tools hängen von Rolle und Berechtigungen ab. `stats:read` ist Standard, `site:write` und `intelligence:spend` sind optional.

- **Workspace, Sitzungsqualität & Annotationen (4 Tools)**: `get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **Website-Einrichtung & Funnels (5 Tools)**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — Für den Coding-Agenten, der A7s einbaut. Übernehmen Sie bei passender Domain den `siteKey` als `data-site` und setzen Sie bei aktivem `cookieless` auch `data-cookieless`. `create_site` erfordert OAuth, `site:write` und die Berechtigung zum Hinzufügen von Websites. Mit einem API-Schlüssel mit Schreibzugriff lassen sich genehmigte Funnels anlegen, aber keine Websites. Bei fehlenden Tools hilft das Dashboard.
- **Google Search Console & 4 SEO-Radare (4 Tools)**: `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare Edge & KI-Crawler-Archiv (3 Tools)**: `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **SEO & AI Growth Intelligence (23 Tools)**: `get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### Berechtigungen und Kontingente

| Berechtigung | Verfügbarkeit und Verhalten |
| --- | --- |
| `stats:read` | 20 Kern-Tools zum Lesen freigegebener Analysedaten. Berechtigte Abfragen zählen zum monatlichen MCP/API-Abfragekontingent. |
| `site:write` | Schreibzugriffe für 0 Credits: Annotationen, Funnels, Kontext, Keywords, Berichte, AEO-Crawls und IndexNow. `create_site` erfordert OAuth und die Berechtigung zum Hinzufügen von Websites. |
| `intelligence:spend` | 9 kostenpflichtige Tools. Vor der Ausführung Schätzung und tägliches MCP-Credit-Limit prüfen und Zustimmung einholen. Schätzung und tatsächliche Abbuchung werden getrennt angezeigt. |

Eine der beiden zusätzlichen Berechtigungen schaltet 7 Growth-Lesetools einschließlich Kostenschätzung frei. `get_credit_balance` kann das Guthaben für 0 Credits synchronisieren. Ein voll berechtigter API-Schlüssel sieht 45 Tools, ein berechtigter OAuth-Nutzer mit beiden Zusatzberechtigungen bis zu 46.

Bei OAuth ist Schreiben vorausgewählt, wenn die Rolle im Workspace es erlaubt und der Client es anfragt. Ausgaben sind zunächst deaktiviert. Fordert ein berechtigter Client `site:write` und `intelligence:spend` gleichzeitig an, wird beim Aktivieren von Ausgaben auch Schreiben ausgewählt und bleibt dabei aktiviert. Fordert der Client nur einen der beiden Scopes an, kann er nur diesen erhalten. Rollen ohne Schreibzugriff auf Websites erhalten keinen der beiden Scopes. API-Schlüssel beginnen mit `stats:read`. Die Zusatzberechtigungen lassen sich dort einzeln aktivieren. Website-Zugriff, Integrationen und Tarif gelten weiterhin. Hole vor Schreibzugriffen Zustimmung ein. Das monatliche Abfragekontingent und A7s Credits sind getrennt.

Für eine Schätzung zu `explore_ai_prompt` verwende `estimate_action_credits` mit `action: "prompt_explorer_chatgpt"` und der Anzahl unterschiedlicher Engines (1–4) eines Vergleichs als `quantity`. Diese Schätzung ist der Höchstbetrag. Jedes unterschiedliche Modell kostet nur dann Credits, wenn es eine brauchbare Antwort oder eine gültige öffentliche HTTP(S)-Quellenangabe liefert. Verwende beim erneuten Senden derselben Anfrage dieselbe `idempotency_key`-UUID. Wähle für einen neuen Vergleich nach einem Teilerfolg nur die fehlgeschlagenen Modelle. Leere Ausgaben und unbrauchbare Links zählen nicht. Ein nummerierter Markdown-Quellenverweis zählt, wenn er auf eine gültige öffentliche HTTP(S)-Adresse verweist. Ein neuer Vergleich mit denselben Eingaben kann erneut Credits für brauchbare Ergebnisse kosten.

Mit `save_report` gespeicherte Berichte bleiben privat, bis sie im Dashboard freigegeben werden. Die JSON-kodierte HTML-Zeichenfolge darf einschließlich Anführungszeichen und Escape-Sequenzen 245.760 UTF-8-Bytes belegen. Die gesamte MCP-Anfrage ist auf 256 KiB begrenzt.

`run_page_lighthouse` prüft eine öffentliche HTTP(S)-`url` (`mobile` oder `desktop`, Standard `mobile`), liefert Kategorie-Scores, Core Web Vitals (LCP, FCP, CLS, TBT, Speed Index) sowie fehlgeschlagene Audit-Details und kostet **4 Credits** pro neuer Prüfung (**0 Credits** bei einem 24-Stunden-Workspace-Cache-Treffer; bei Fehlern oder Zeitüberschreitungen werden keine Credits abgezogen). Siehe [SEO & AI Growth Intelligence](/de/docs/seo-and-ai). Eigene OAuth-2.1-Clients mit explizitem `resource`-Parameter müssen `https://a7s.ai/mcp` adressieren.

### Ask AI (19-teiliges Live-Markdown-Paket + Nur-Lese-API-Schlüssel)

Klicke im Dashboard auf **Ask AI**, um direkt mit dem integrierten Copilot zu chatten oder ein **19-teiliges Markdown-Paket** mit 4 Analyse-Presets und optionalem `stats:read`-API-Schlüssel für eigene `curl`-Abfragen deines Agenten zu kopieren.
