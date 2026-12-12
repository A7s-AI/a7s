---
title: Traffic-Qualität
description: Untersuche Spitzen bei Direktzugriffen und vergleiche Besuche mit und ohne Eingabe, ohne die Einstiegsseite zu verlieren.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering) prüft unter anderem Browserautomatisierung, bekannte Bots, Rechenzentren und Zugriffsmuster. Auch [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en) filtert bekannte Bots. Wer diese Prüfungen als normaler Browser passiert, kann bei beiden Diensten als Besucher erscheinen. Auch die Standardansicht von A7s kann solche Aufrufe enthalten. Mit der Traffic-Qualität kannst du die Besuche unabhängig davon anhand beobachteter Eingaben vergleichen.

## Traffic-Qualität

Für die Traffic-Qualität ersetzen Sie `a7s-privacy.js` durch `a7s-quality-privacy.js`. Im Kompatibilitätsmodus ersetzen Sie `a7s.js` durch `a7s-quality.js`. Behalten Sie Website-Schlüssel, Attribute, Warteschlange und Einwilligungsregeln bei. Passen Sie gegebenenfalls die Proxy-Route an. Laden Sie nur ein Skript.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

Der erste Seitenaufruf wartet nicht auf Eingaben. Zum Abschalten wechseln Sie zurück zum entsprechenden Skript ohne Qualitätsmessung. Vorhandene Daten verfallen mit den Rohdaten. [URL-Datenschutz](/de/docs/privacy-options)

## So funktioniert es

Öffne die Traffic-Qualität unter dem Diagramm für einen Zeitraum mit Rohdaten. Wähle eine Gruppe, um ganze Besuche ab der ersten Seite zu sehen. Ein erneuter Klick hebt den Filter auf. Ein Besucher kann in mehreren Gruppen vorkommen. Ein Klick auf der zweiten Seite bewahrt die erste Seite und ihre Quelle.

Über den Gruppen siehst du die Zahl der gemessenen Besuche. Für die Interaktionsrate zählen nur diese Besuche. Bei 40 Besuchen mit Eingabe, 10 ohne und 50 ungemessenen sind das 40 % aller Besuche und 80 % der gemessenen.

| Traffic-Qualität | So funktioniert es |
| --- | --- |
| Vertrauenswürdige Interaktion · `trusted` | Mindestens eine Seite hat eine vertrauenswürdige Eingabe gemeldet. |
| Keine Eingabe erkannt · `quiet` | Alle Seiten wurden gemessen. Es liegt keine Eingabe vor und es gibt keinen konkreten Verdacht. Auch Menschen lesen ohne Eingabe. |
| Vermutete Automatisierung · `suspected` | Mehrere Merkmale sprechen für automatisierte Zugriffe. Prüfe die Einstiegsseiten. |
| Nicht gemessen · `unknown` | Keine Eingabe gemeldet und mindestens eine Seite ohne Messung oder kein Seitenaufruf. Historische Summen haben keine filterbaren Sitzungen. |

A7s berücksichtigt vertrauenswürdige Tasten-, Berührungs-, Mausrad- und Zeigerereignisse. Eine Zeigerbewegung muss mindestens zwei CSS-Pixel erreichen. Scrollen allein genügt nicht. Auch [WebDriver](https://www.w3.org/TR/webdriver2/#actions) kann vertrauenswürdige Ereignisse erzeugen. Bei einem direkten Desktopbesuch mit einem gemessenen Seitenaufruf, ohne Eingabe oder gewöhnliches benutzerdefiniertes Ereignis und mit 30 Minuten Inaktivität prüft A7s weitere Signale. Dazu gehören typische Maschinenpfade, ein gemeldeter Dokumentstatus 404 oder 410, vier Fenstermaße von null oder mindestens zehn solche Besuche auf sechs verschiedenen tiefen Pfaden pro UTC-Stunde mit gleichem Host, Land, Browser- und Betriebssystemversion.

Der erste Aufruf wird sofort gezählt. Pro Seite wird in den ersten 30 Minuten höchstens eine zusätzliche Markierung gesendet, ohne Tasteninhalte oder Koordinaten. Sie hat dieselbe Aufbewahrungsfrist wie Rohdaten und ändert weder Sitzungsdauer noch Absprungrate oder Kontingent. Mit [`data-cookieless`](/de/docs/privacy-options) wird nichts im Browser gespeichert. Verdachtsfälle zählen weiter als menschliche Seitenaufrufe. Gefilterte Umsätze sind `null`.

## [API](/de/docs/api) · [MCP](/de/docs/mcp)

Nutze `dim=quality` oder `get_breakdown` mit `dimension: "quality"`. `is` und `is_not` wählen ganze Sitzungen. Setze die Website-ID aus der Dashboard-Adresse und deinen eigenen API-Schlüssel ein.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
