---
title: Cloudflare Web Analytics
description: Ersetzen Sie den Cloudflare-Beacon durch A7s und zählen Sie KI-Crawler im Edge-Netzwerk.
---

Cloudflare Web Analytics ist ein Beacon-Skript, `static.cloudflareinsights.com/beacon.min.js` mit einem `data-cf-beacon`-Token. Bei Websites hinter dem Proxy von Cloudflare kann es auch automatisch eingefügt werden; dann steht nichts davon in Ihrem Code. Es kennt keine eigenen Ereignisse, es gibt also keine zu übertragen.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| das Beacon-Skript | das A7s-Skript-Tag |
| automatisches Einfügen bei Websites hinter dem Proxy | kein automatisches Einfügen: Setzen Sie das Tag selbst ein und schalten Sie das Einfügen bei Cloudflare ab, wenn Sie wechseln |
| Seitenaufrufe | Seitenaufrufe, auch in Single-Page-Apps |

Die eigenen Traffic-Zahlen von Cloudflare für eine Zone zählen jede Anfrage, ob von Menschen, von Crawlern oder für Assets. A7s zählt Menschen mit dem Skript und KI mit der [serverseitigen Erfassung](/de/docs/server-side). Liegt Ihre Website bei Cloudflare, meldet das Worker-Beispiel dort KI-Crawler direkt im Edge-Netzwerk.

Der Beacon speichert nichts im Browser. A7s speichert standardmäßig eine zufällige ID; wenn Sie diese Eigenschaft beibehalten möchten, verwenden Sie den [cookielosen Modus](/de/docs/privacy-options).

## Der Prompt

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Stelle die Webanalyse dieses Projekts in zwei Schritten von Cloudflare Web Analytics auf A7s um. Führe jetzt Schritt 1 aus und hör dann auf.

Schritt 1, Parallelbetrieb:
- Füge diese zwei Zeilen in dieser Reihenfolge einmal in den <head> jeder Seite ein:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
  Das Skript zählt Seitenaufrufe selbst, auch Routenwechsel. Füge keine eigenen Aufrufe für Seitenaufrufe hinzu.
- Lass ein vorhandenes beacon.min.js-Tag stehen. Wenn keines im Code steht, sag es mir: Dann fügt Cloudflare es vermutlich ein, und ich sehe im Dashboard nach.
- Liste am Ende die Dateien auf, die du geändert hast.

Schritt 2, nur wenn ich darum bitte: Entferne das beacon.min.js-Tag und sein Token. Erinnere mich daran, das automatische Einfügen im Cloudflare-Dashboard abzuschalten, falls es aktiv war.
```
