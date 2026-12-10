---
title: MCP-Server
description: Fragen Sie Claude, ChatGPT, Cursor oder einen anderen MCP-Client nach Ihrem Traffic, mit echten Zahlen.
---

A7s betreibt einen MCP-Server, damit ein KI-Assistent Fragen zu Ihren Websites mit echten Zahlen beantworten kann: wie viele Menschen gestern kamen, welche KI-Systeme eine Seite gelesen haben, welche Quellen Umsatz bringen. Er antwortet mit denselben Zahlen wie das Dashboard und die [API](/de/docs/api) und kann nichts ändern.

Die Adresse des Servers lautet:

```
https://a7s.ai/mcp
```

## Verbinden

Die meisten Assistenten verbinden sich allein über diese Adresse. Wenn Sie sie hinzufügen, öffnet der Assistent eine Seite von A7s: Melden Sie sich an, wählen Sie den Workspace, den er lesen darf, und erlauben Sie den Zugriff (siehe [Anmeldung](#anmeldung)).

### claude.ai und Claude Desktop

Öffnen Sie in claude.ai oder Claude Desktop **Einstellungen → Konnektoren (Connectors)**, wählen Sie **Benutzerdefinierten Konnektor hinzufügen (Add custom connector)**, nennen Sie ihn A7s und geben Sie `https://a7s.ai/mcp` ein. Claude öffnet die Anmeldeseite; sobald Sie den Zugriff erlauben, steht der Konnektor in Ihren Chats zur Verfügung.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

Führen Sie dann in Claude Code `/mcp` aus, wählen Sie a7s und melden Sie sich an.

### ChatGPT

Fügen Sie in ChatGPT einen Konnektor mit der URL `https://a7s.ai/mcp` und OAuth als Authentifizierung hinzu: unter **Einstellungen → Apps und Konnektoren (Apps & Connectors)**, nachdem Sie in den erweiterten Einstellungen den Entwicklermodus eingeschaltet haben. ChatGPT öffnet die Anmeldeseite.

### Cursor

In `~/.cursor/mcp.json` (alle Projekte) oder `.cursor/mcp.json` (ein Projekt):

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Cursor zeigt in seinen MCP-Einstellungen für den Server eine Schaltfläche zum Anmelden.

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

oder in Cursor:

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
| `list_sites` | Die Websites, die der Assistent lesen kann, mit ihren IDs und Zeitzonen. |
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

### Google Search Console & Cloudflare MCP-Tools (insgesamt 14 Tools)

Zusätzlich zu den 7 Kern-Tools bietet `https://a7s.ai/mcp` 7 weitere Tools:

- `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities` (4 SEO-Radare: Striking Distance, AI-Overview-Risiko, Content Decay, Kannibalisierung)
- `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths` (KI-Crawler-Archiv & 4xx/5xx-Abgleich mit GSC)

### Ask AI (Zero-Setup-Paket + Nur-Lese-API-Schlüssel)

Klicke im Dashboard auf **Ask AI**, um ein 17-teiliges Markdown-Paket mit 4 Analyse-Presets zu kopieren oder herunterzuladen — optional inklusive direkt erzeugtem `stats:read`-Schlüssel für eigene `curl`-Nachfragen deines KI-Agenten.
