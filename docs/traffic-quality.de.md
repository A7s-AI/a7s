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

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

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

Der erste Aufruf wird sofort gezählt. Pro Seite wird in den ersten 30 Minuten höchstens eine zusätzliche Markierung gesendet, ohne Tasteninhalte oder Koordinaten. Sie hat dieselbe Aufbewahrungsfrist wie Rohdaten und ändert weder Sitzungsdauer noch Absprungrate oder Kontingent. Mit [`data-cookieless`](/de/docs/privacy-options) wird nichts im Browser gespeichert. Besuche der Gruppe „Vermutete Automatisierung“ zählen weiter als menschliche Seitenaufrufe. Gefilterte Umsätze sind `null`.

## Besuche, die in großer Zahl ankommen

Manche Programme öffnen die Seiten einer Website nacheinander und geben sich jedes Mal als neuer Besucher aus, oft mit Google als Quelle. Andere schicken viele Besucher gleichzeitig auf dieselben wenigen Seiten. Die Zeile **Möglicherweise automatisierte Besuche** oben in der **Traffic-Qualität** zählt sie. Sie funktioniert mit jeder Version des Skripts und erscheint, sobald es solche Besuche gibt. Ab 5 % der Besucher weist ein Hinweis unter der Besucherzahl darauf hin.

**Jeder auf einer anderen Seite.** Diese Besuche werden markiert, wenn alles davon zutrifft:

- Mindestens 10 Desktop-Besucher derselben Suchmaschine oder mindestens 20 aus einer anderen Quelle kamen innerhalb derselben zehn Minuten, mit gleichem Land und gleichem Betriebssystem.
- Mindestens 90 % von ihnen öffneten unterschiedliche Seiten.
- Höchstens 10 % taten mehr, als diese eine Seite zu öffnen. Wer mehr tat, wird nie markiert.

**Viele auf denselben wenigen Seiten.** Viele Besucher kommen direkt und gleichzeitig, aus demselben Land und mit demselben Betriebssystem, und öffnen immer wieder dieselben wenigen Seiten. Sie werden markiert, wenn so gut wie niemand von ihnen etwas tut und weitere Anzeichen auf ein Programm hindeuten. Welche Anzeichen und Grenzen das sind, schreiben wir hier nicht, damit Programme sie nicht einfach umgehen. Hat ein solcher Besucher mehrere Seiten geöffnet, werden alle markiert.

**Was „keine Aktion“ heißt, hängt von deinem Skript ab.** Mit aktivierter Traffic-Qualität sieht A7s Klicks, Berührungen, Tastendrücke und das Mausrad. Ohne sie weiß A7s nur, welche Seiten geöffnet wurden und dass niemand ein eigenes Ereignis auslöste. Menschen, die eine Seite lesen und gehen, können darunter sein. Die Zahl ist also nur ein Hinweis.

**Die Besucherzahl ändert sich nicht.** Beurteilt wird die Gruppe, nicht der einzelne Besucher, deshalb bleiben die ursprünglichen Daten erhalten. Markierte Seitenaufrufe werden **nicht berechnet** und zählen nicht für Besucher-Meilensteine. Mit **Diese Besuche ausblenden** siehst du das Dashboard ohne sie. In der API: `filter=quality:is_not:batch`. Geteilte und öffentliche Dashboards zeigen die Zeile nicht.

Markiert wird etwa 45 Minuten nach dem Besuch. Tut der Besucher am selben Tag noch etwas anderes, kann die Markierung entfallen. **Vermutete Automatisierung** ist etwas anderes und betrachtet einzelne Direktbesuche. Ein Besuch kann in beidem vorkommen.

Haben wir echte Menschen markiert? Schreib mit Website und Datum an [support@a7s.ai](mailto:support@a7s.ai).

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
