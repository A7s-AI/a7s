---
title: API
description: Lesen Sie Ihre Statistiken als JSON, mit einem API-Schlüssel oder aus einem öffentlichen Dashboard.
---

Die A7s-API liefert die Zahlen Ihres Dashboards als JSON: die Kennzahlen, Zeitreihen, die häufigsten Seiten und Quellen, die KI-Systeme, die Ihre Website lesen, was gerade passiert, und den Umsatz. Alle Endpunkte lesen nur. Wenn Sie lieber einen KI-Assistenten fragen, statt Anfragen zu schreiben, verbinden Sie ihn mit dem [MCP-Server](/de/docs/mcp), der mit denselben Zahlen antwortet.

[Traffic-Qualität](/de/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## Schlüssel erstellen

Wählen Sie unter **Einstellungen → API-Schlüssel** die Schaltfläche **API-Schlüssel erstellen**, geben Sie dem Schlüssel einen Namen und kopieren Sie ihn. Er wird nur einmal angezeigt: Gespeichert wird nur ein Hash, ein verlorener Schlüssel lässt sich also nicht noch einmal anzeigen; widerrufen Sie ihn und erstellen Sie einen neuen. Inhaber, Admins und Mitglieder eines Workspaces können Schlüssel erstellen und widerrufen; Betrachter sehen, welche Schlüssel es gibt.

Ein Schlüssel gehört zum Workspace, nicht zu der Person, die ihn erstellt hat. Er liest alle Websites des Workspaces und sonst nichts, kann nichts ändern, zeigt, wann er zuletzt verwendet wurde, und funktioniert nicht mehr, sobald er widerrufen ist.

## Authentifizierung

Senden Sie den Schlüssel als Bearer-Token:

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

Die `id` einer Website ist das, was jeder Statistik-Endpunkt erwartet. Es gibt zwei weitere Zugänge, [weiter unten](#öffentliche-dashboards-und-freigabelinks) beschrieben: Eine Website mit öffentlichem Dashboard lässt sich ohne Zugangsdaten lesen, und ein Freigabelink öffnet die Websites, für die er gilt.

## Statistiken

Jeder Statistik-Endpunkt hat die Form

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

und antwortet mit `{ "data": …, "meta": … }`. `meta` sagt, welche Tage gelesen wurden und wie (siehe [Antworten](#antworten)).

### Kennzahlen

`top`: Besucher, Seitenaufrufe, KI-Besuche, der KI-Anteil am Traffic, von KI-Assistenten vermittelte Besucher und Umsatz, dazu dieselben Zahlen für den unmittelbar vorangehenden Zeitraum.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| Feld | Bedeutung |
| --- | --- |
| `visitors` | Menschen, jede Person einmal gezählt. |
| `pageviews` | Seitenaufrufe von Menschen. |
| `aiVisits` | Anfragen von KI-Crawlern, von KI-Assistenten, die eine Seite für jemanden lesen, und von KI-Agenten. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`, von 0 bis 1. |
| `aiReferredVisitors` | Menschen, die von einem KI-Assistenten kamen, jede Person einmal gezählt. |
| `revenueUsd` | Zahlungen und Verlängerungen abzüglich Rückerstattungen, in US-Dollar. |

Suchmaschinen, SEO-Tools und andere Bots fließen nie in diese Zahlen ein.

### Zeitreihen

`timeseries`: ein Punkt pro Stunde, Tag oder Monat, mit Menschen und KI-Besuchen nebeneinander.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` bestimmt, was die Reihe der Menschen zählt: `visitors` (Standard), `pageviews`, `events`, `aiReferredVisitors` oder `revenueUsd`. `interval` ist `hour` (bis 31 Tage), `day` (bis 1100 Tage) oder `month`; standardmäßig sind es Stunden für einen oder zwei Tage, Tage bis zu einem Jahr und Monate darüber hinaus. Jeder Punkt ist `{ "t": …, "human": …, "ai": … }`.

### Ranglisten

`breakdown`: die Werte einer Dimension, die größten zuerst: häufigste Seiten, Quellen, Länder, Kampagnen, KI-Agenten und so weiter.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` ist eine der [Dimensionen](#filter). `limit` nimmt 1 bis 1000 Zeilen (standardmäßig 100), `offset` überspringt Zeilen für die nächste Seite, `search` behält Werte, die einen Text enthalten, und `orderBy` sortiert nach `visitors`, `pageviews` oder `aiVisits`. Jede Zeile hat `key`, `visitors`, `pageviews`, `aiVisits` und `revenueUsd`; Umsatz wird dem Erstkontakt des zahlenden Besuchers zugeordnet und existiert nur für Quellen, Kanäle, Einstiegsseiten und Länder.

### KI-Leser

`ai-readers`: welche automatisierten Clients die Website lesen, eine Zeile pro Agent mit seinem Anbieter, seiner Klasse (`ai_crawler`, `ai_fetch`, `ai_agent` oder `bot` für die anderen Bots, die zuletzt aufgeführt werden), seinen Besuchen, den Seiten, die er gelesen hat, und dem Zeitpunkt seines letzten Besuchs.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### Echtzeit

`realtime`: Menschen und KI-Clients, die in den letzten fünf Minuten aktiv waren, und die letzten dreißig Minuten Minute für Minute.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

Um zu sehen, woher die Menschen der letzten dreißig Minuten kamen oder was sie gelesen haben, fragen Sie `breakdown` oder `ai-readers` mit `period=realtime` ab.

### Umsatz

`revenue`: Umsatz danach, woher die zahlenden Besucher zuerst kamen, mit Bestellungen und Rückerstattungen.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` ist `source` (Standard), `channel`, `page` (die Einstiegsseite) oder `country`. Wie Zahlungen gemeldet und zugeordnet werden, steht unter [Umsatz](/de/docs/revenue).

## Zeiträume

Datumsangaben sind Tage in der Zeitzone der Website, beide Enden eingeschlossen. Geben Sie einen benannten `period` an oder `from` und `to`:

| Parameter | Wert |
| --- | --- |
| `period` | `today`, `yesterday`, `24h` (gestern ab 00:00 Uhr bis jetzt), `month` (seit dem Monatsersten), `year` (seit dem 1. Januar) oder eine Anzahl Tage bis heute: `7d`, `30d`, `90d`… Standard ist `30d`. |
| `from`, `to` | Daten im Format `YYYY-MM-DD`, höchstens 3660 Tage auseinander. |
| `period=realtime` | Die letzten dreißig Minuten, für `breakdown` und `ai-readers`. |

Solange ein Zeitraum noch läuft, endet der Vergleichszeitraum zur selben Tageszeit: Um 10:30 Uhr wird `today` mit gestern bis 10:30 Uhr verglichen. `meta.previousRange.until` sagt, wo er endet.

## Perspektive

`lens` wählt, was gezählt wird, und jede Zahl behält ihre Bedeutung:

| `lens` | Zählt |
| --- | --- |
| `all` (Standard) | Menschen und KI |
| `human` | nur Menschen; `aiVisits` ist 0 |
| `ai` | nur KI; die Zahlen zu Menschen sind 0 |

## Filter

`filter` grenzt ein, was gezählt wird, in der Form `dimension:operator:value`, und lässt sich wiederholen:

```
filter=country:is:US&filter=page:is_not:/admin
```

Filter auf verschiedene Dimensionen müssen alle zutreffen; mehrere `is`-Filter auf dieselbe Dimension treffen auf jeden ihrer Werte zu. Werte werden exakt verglichen, auch in Groß- und Kleinschreibung. Die Operatoren sind `is` und `is_not`.

| Dimension | Werte |
| --- | --- |
| `source` | Woher Menschen kamen: `Google`, `ChatGPT`, `Direct` oder die verweisende Domain. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign` | Die `utm_campaign`, mit der ein Besuch ankam. |
| `page` | Ein Pfad, etwa `/pricing`. |
| `country` | Ein Code aus zwei Buchstaben, etwa `US`. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `os` | Namen wie `Chrome` oder `iOS`. |
| `agent` | Ein KI-Client oder Bot, etwa `GPTBot`. |
| `event` | `pageview` oder der Name eines [eigenen Ereignisses](/de/docs/custom-events). |

Eine Zahlung trägt nur ihre Quelle, ihren Kanal, ihre Einstiegsseite und ihr Land: Unter einem Filter auf etwas anderes ist der Umsatz `null`.

## Antworten

Antworten sind JSON. Ab einer Größe von 1 KiB unterstützen Antworten `Accept-Encoding: br` (bevorzugt) und `gzip` — senden Sie `Accept-Encoding: br, gzip` (oder `curl --compressed`), um die Übertragungsgröße bei großen Ranglisten und Zeitreihen zu verringern.

Erfolgreiche Antworten werden kurzzeitig zwischengespeichert, um wiederholte Abfragen zu beschleunigen: `Cache-Control` erlaubt bei authentifizierten Anfragen eine clientseitige Wiederverwendung für 30 Sekunden (und setzt `no-store` für passwortgeschützte Freigabelinks). Serverseitig aktualisieren sich Echtzeit-Endpunkte innerhalb von etwa 10 Sekunden, laufende Zeiträume einschließlich heute innerhalb von 15–60 Sekunden, und abgeschlossene historische Zeiträume sowie Search-Console- oder Cloudflare-Ansichten bleiben länger im Cache und werden nach neuen Importen oder Synchronisierungen automatisch ungültig. Aufschlüsselungen nach Traffic-Qualität werden stets neu validiert und liefern keine veralteten Momentaufnahmen.

Jede Antwort zu einem Zeitraum sagt Ihnen in `meta`:

| Feld | Bedeutung |
| --- | --- |
| `source` | `events`, wenn die Zahlen aus Rohdaten stammen; eindeutige Besucher sind dann exakt gezählt. `daily`, wenn sie aus Tagessummen stammen; eindeutige Besucher sind dann auf etwa ein halbes Prozent genau geschätzt. |
| `dailyOnly` | `true`, wenn der Zeitraum vor den ältesten vollständigen Rohdaten der Website beginnt (durch Aufbewahrungsfrist oder früher importierte Historie). Ein solcher Zeitraum wird nur aus Tagessummen gelesen: Filter, Kampagnen und stündliche Punkte werden abgelehnt. |
| `rawFrom` | Das erste lokale Datum (`YYYY-MM-DD`) mit vollständigen Rohdaten — aufgrund von Aufbewahrungsfrist, früherer kürzerer Aufbewahrung oder vor dem Live-Start importierter Tagessummen — oder `null`, wenn Rohdaten die gesamte Historie abdecken. |
| `dailyReason` | Optional; vorhanden wenn `source` gleich `daily` ist, fehlt bei `events`. `retention` (älter als die Tarif-Aufbewahrung), `pre_live` (vor dem ersten vollständigen Live-Tag, z. B. importierte Historie) oder `long_range` (ungefilterter Zeitraum über 31 Tage aus Tagessummen für mehr Tempo). |
| `hasRevenue` | `false` für eine Website, die nie Umsatz gemeldet hat, damit Umsatz weggelassen werden kann, statt als 0 $ zu erscheinen. |

Wie lange Rohdaten aufbewahrt werden, hängt vom Tarif ab; siehe [Tarife und Limits](/de/docs/plans-and-limits). Tagessummen werden in jedem Tarif dauerhaft aufbewahrt. Ungefilterte Zeiträume über 31 Tage lesen automatisch Tagessummen (`dailyReason: "long_range"`); jeder Filter wechselt zurück zu exakten Rohdaten. Bei importierten Tagen werden die täglichen Besucherschätzungen summiert, während Live-Tage über Tage hinweg dedupliziert werden.

## Öffentliche Dashboards und Freigabelinks

Ist das Dashboard einer Website öffentlich, antwortet jeder Statistik-Endpunkt für sie ohne Zugangsdaten, anhand der ID der Website:

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

Ein öffentliches Dashboard zeigt keinen Umsatz, bis sein Inhaber entscheidet, ihn ebenfalls zu zeigen: Bis dahin sind Umsatzfelder `null`, `meta.hasRevenue` ist `false`, und der Umsatz-Endpunkt antwortet mit `revenue_hidden`. Zahlungen zählen dann auch nicht als Ereignisse, und ein Filter auf das Ereignis `revenue` antwortet mit `revenue_hidden`, sodass auch die Zahl der Bestellungen verborgen bleibt. Ein öffentliches Dashboard wird von `/api/sites` nicht aufgeführt, und sobald es wieder privat ist, ist es geschlossen.

Ein Freigabelink öffnet eine Website oder alle Websites eines Workspaces für Personen ohne Konto, ob das Dashboard öffentlich ist oder nicht. Übergeben Sie sein Token als `?share=a7s_share_…` oder als Bearer-Token. Ein Link kann ein Passwort verlangen, das als `X-Share-Password` gesendet wird, und kann den Umsatz ausblenden, auf dieselbe Weise wie oben. Ein Link funktioniert nicht mehr, sobald er widerrufen ist.

## Fehler

Eine Ablehnung hat immer dieselbe Form:

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` ist stabil und für Programme gedacht, `message` ist für Menschen, und `parameter` nennt den fehlerhaften Parameter, wenn es einen gibt.

| Status | Codes | Wann |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | Ein Parameter ist unbekannt, doppelt oder wird nicht akzeptiert; die Meldung sagt, welcher. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | Ein Filter, eine Aufschlüsselung nach Kampagne oder stündliche Punkte für Tage, die nur Tagessummen abdecken. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | Keine Zugangsdaten für eine Website, die nicht öffentlich ist, oder ungültige Zugangsdaten. |
| 403 | `revenue_hidden` | Umsatz wird für diese Zugangsdaten nicht gezeigt. |
| 404 | `site_not_found` | Keine solche Website, oder eine, die Ihre Zugangsdaten nicht lesen dürfen. |
| 429 | `rate_limited` | Zu viele Anfragen; `Retry-After` sagt, wann Sie es erneut versuchen können. |
| 503 | `unavailable` | Die Statistiken sind kurz nicht verfügbar oder ausgelastet; `Retry-After` sagt, falls vorhanden, wann Sie es erneut versuchen können. |
| 504 | `query_timeout` | Die Abfrage hat länger als 15 Sekunden gedauert; verkürzen Sie den Zeitraum oder entfernen Sie Filter. |

Unbekannte Parameter werden abgelehnt statt ignoriert, damit ein vertippter Filter nicht stillschweigend ungefilterte Zahlen liefert.

## Anfragelimits

| Was | Limit |
| --- | --- |
| Anfragen pro API-Schlüssel | 60 in beliebigen 10 Sekunden und 600 pro Stunde, gemeinsam mit dem MCP-Server |
| Anfragen pro Client-Adresse | 600 pro Minute, mit oder ohne Zugangsdaten |
| Ranglisten mit `search` pro Client-Adresse | 60 pro Minute, zusätzlich zu den obigen Limits |
| Abfragen an ein öffentliches Dashboard oder seine Freigabelinks | 4 gleichzeitig, einige weitere in der Warteschlange; darüber hinaus `429` mit `Retry-After` |
| Passwortversuche bei einem Freigabelink | 10 in 10 Minuten pro Adresse und 100 pro Stunde pro Link |
| Zeilen | Bis zu 1000 pro Antwort mit Ranglisten oder Umsatz, 500 KI-Leser |

## Erweiterte Endpunkte & Vergleichsmodi (GSC, Cloudflare, DoW)

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — Sitzungsmetriken (inkl. Scrolltiefe & aktive Zeit).
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search-Console-Daten & 4 SEO-Radare.
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — Cloudflare-Edge- & KI-Crawler-Archiv.
- `compare=previous|dow|yoy` (gleicher Wochentag / Vorjahr), `interval=hour|day|week|month`, Filter-Operatoren `is`, `is_not`, `contains`, `is_not_contains`, sowie alle 21 Dimensionen inkl. `utm_*`, `entry_page`, `exit_page`, `region`, `city`, `browser_version`, `os_version`, `prop_key`.

## Öffentliches Live-SVG-Badge & Versions-API

Jede Website mit öffentlichem Dashboard stellt ein cachebares Live-SVG-Badge ohne Zugangsdaten bereit:

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

Parameter: `theme=dark|light` und `metric=auto|live|30d`.

Aktuelle Produktionsversion (CalVer, öffentlich, CORS-fähig):

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
