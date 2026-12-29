---
title: Datenschutzoptionen
description: Filtern Sie URLs im Browser, maskieren Sie dynamische Pfade und wählen Sie, wie A7s wiederkehrende Besucher erkennt.
---

## URLs vor dem Senden filtern

URL-Filter, Besucherkennung und Einwilligung lassen sich unabhängig voneinander steuern. Die ursprünglichen Skripte `a7s.js` und `a7s-quality.js` können auch ohne Cookies die vollständige Seitenadresse mit Abfrage und Fragment sowie die vom Browser bereitgestellte Verweisadresse senden. Tauschen Sie das Skript aus und stellen Sie die Änderung bereit. Die neuen Attribute allein wirken bei den ursprünglichen Dateien nicht.

Für Kampagnenberichte empfiehlt sich `standard`. Wenn Sie auf Kampagnen und Herkunft verzichten können, wählen Sie `strict`. Beide Modi behalten Ursprung und Pfad bei, entfernen das Fragment und zählen den Besuch auch nach dem Filtern.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

`standard` behält bis zu fünf Kampagnenfelder (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) und nur den Ursprung der Verweisadresse. Erkannte Anzeigenklick-IDs werden durch eine Markierung wie `gclid=1` ersetzt. Alle anderen Parameter einschließlich `ref` und `source` entfallen. `strict` entfernt die gesamte Abfrage und die Verweisadresse. Dadurch können mehr Besuche als Direktzugriffe erscheinen.

Bei einer Reiseseite bleibt zum Beispiel der Kampagnenname erhalten. Der Suchbegriff entfällt und der Besuch zählt weiterhin.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

Mit `data-url-privacy="strict"` entfallen alle Abfrageparameter und die Verweisadresse. Die Filter gelten auch für SPA-Navigation, automatische Ereignisse, eigene Ereignisse und Umsatz. Für die Traffic-Qualität verwenden Sie `a7s-quality-privacy.js` mit denselben Attributen.

Behalten Sie nur UTM-Werte bei, deren Inhalt Sie kontrollieren. Auch Pfade und zugelassene Werte können personenbezogene Daten enthalten. Dieses Beispiel behält zwei UTM-Felder, entfernt die Verweisadresse und maskiert dynamische Segmente in zwei Routen.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

Die Regel `/orders/:id` wandelt `/orders/42/items` in `/orders/:id/items` um. Der Vergleich erfolgt am Anfang des Pfads nach ganzen Segmenten und beachtet Groß- und Kleinschreibung. Bis zu 32 durch Kommas getrennte Muster mit jeweils bis zu 256 Zeichen sind möglich. Jedes braucht einen Platzhalter wie `:id` und darf nicht mit einem Schrägstrich enden. Ungültige Muster können die Übermittlung verhindern.

Um ein Ereignis auszuschließen oder eine Eigenschaft zu entfernen, definieren Sie in Ihrem JavaScript eine synchrone globale Funktion **vor** dem Tracker. Ergänzen Sie das Tag um `data-before-send="filterA7s"`. Verwenden Sie nur den Funktionsnamen ohne Klammern oder Punkte. Wenn Ihr eigener Code das Tag einfügt, zum Beispiel erst nach der Einwilligung, setzen Sie auch dort kein `integrity`.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

Die Funktion erhält `name`, `url`, `referrer` und `props` nach der Filterung. Lassen Sie den Namen unverändert. Sie können die absolute URL innerhalb desselben Ursprungs oder die Eigenschaften ändern und das Ereignis zurückgeben. Anschließend werden URLs erneut gefiltert. `null` oder `false` verwirft das Ereignis.

> **Warnung:** Bei fehlender Funktion, einem Fehler, einem Promise oder einer ungültigen Rückgabe entfällt die Übermittlung stillschweigend. **Definieren Sie diese Funktion niemals nur für angemeldete Nutzer — sonst werden alle nicht angemeldeten Besucher übersprungen und die gesamte Website wird nicht mehr gezählt.** Definieren Sie die Funktion auf jeder Seite so, dass sie für normale Besucher das Ereignis und für auszuschließende Besuche `null` zurückgibt.

## Anfragen prüfen

Prüfen Sie im Netzwerkbereich des Browsers den Skriptabruf und `/api/event` beim ersten Laden, bei einem SPA-Routenwechsel und bei einem eigenen Ereignis. Kontrollieren Sie die Seite (`u`), die Herkunft (`r`), die Eigenschaften (`p`) und den HTTP-Header `Referer`. `referrerpolicy="no-referrer"` gilt für den Skriptabruf. Das Datenschutzskript unterdrückt den Header auch für Ereignisse, einschließlich Anfragen an Proxys desselben Ursprungs.

Die Statistikdatenbank speichert Hostname und Pfad der Seite, verfügbare UTM-Felder sowie bei externen Verweisen deren Host und gegebenenfalls den Pfad. Die Seitenadresse enthält keine rohe Abfrage. Bei den ursprünglichen Skripten oder Serverereignissen kann ohne `utm_source` der Wert von `ref` oder `source` als Quelle dienen. Die Namen von Anzeigenparametern können die Kanalzuordnung beeinflussen.

Halten Sie personenbezogene Daten aus Ereignisnamen, Eigenschaften und URLs heraus. Maskieren Sie sensible Pfade ausdrücklich. Filtern Sie eigene Serverereignisse und Proxyprotokolle separat. Behalten Sie die Einwilligungsregeln bei. Änderungen gelten nur für künftige Anfragen.

## Standard: eine zufällige Besucher-ID

Standardmäßig speichert das Skript eine zufällige ID im Local Storage des Browsers, unter dem Namen `a7s_vid`, damit ein Besucher, der morgen wiederkommt, als derselbe Besucher gezählt wird. Die ID entsteht im Browser und sagt nichts über die Person aus. A7s speichert nur einen Einweg-Hash davon, kombiniert mit der Website, sodass derselbe Browser auf zwei Websites voneinander unabhängige IDs hat.

Damit bleiben wiederkehrende Besucher, Besuche über mehrere Tage und die Zuordnung von Zahlungen zur ersten Quelle genau. `a7s('visitor')` gibt die ID zurück, damit Ihr Server den Käufer benennen kann, wenn er [eine Zahlung meldet](/de/docs/revenue).

## Cookieloser Modus

Manche Websites dürfen nichts im Browser speichern. Für sie gilt:

1. Fügen Sie dem Tag `data-cookieless` hinzu:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. Schalten Sie in den Einstellungen der Website **Cookielos** ein, damit eine ID ignoriert wird, die eine Seite mit dem alten Tag noch sendet.

Das Skript speichert dann nichts. Ein Besucher wird an einem Hash erkannt, der aus einem zufälligen, täglich um 00:00 UTC wechselnden Wert, der Website, der IP-Adresse und dem User-Agent gebildet wird. Der alte Tageswert wird verworfen, sodass dieselbe Person nicht von einem Tag zum nächsten verknüpft werden kann, und der Hash lässt sich nicht in eine Adresse zurückverwandeln.

Was Sie aufgeben: Ein Besucher, der an einem anderen Tag wiederkommt, zählt als neuer Besucher, und eine Zahlung an einem späteren Tag wird dem Besuch dieses Tages zugeordnet. `a7s('visitor')` gibt `null` zurück; ein Server, der Zahlungen meldet, sendet deshalb stattdessen IP-Adresse und User-Agent des Käufers, die nur am selben Tag zusammenpassen.

Wenn Sie Ereignisse über einen [vertrauenswürdigen First-Party-Proxy](/de/docs/script) mit `X-A7s-Proxy-Token` und `X-A7s-Client-IP` senden, arbeitet der cookielose Modus wieder mit dem täglichen gesalzenen Hash auf Basis der echten Besucher-IP. Nur ältere Proxys ohne Token (ohne `X-A7s-Proxy-Token`) übermitteln ausschließlich die Proxy-Adresse und führen Besucher mit gleichem User-Agent zusammen.

## Ereignisse, die nicht zugestellt werden konnten

Schlägt eine Anfrage fehl oder antwortet unser Server mit einem Fehler, sendet das Skript das Ereignis erneut: nach einigen Sekunden, dann in immer größeren Abständen, und wenn der Besucher die Seite verlassen hat, auf seiner nächsten Seite Ihrer Website. Bis dahin wartet es im Local Storage unter `a7s_q_` und Ihrem Website-Schlüssel, höchstens 30 Ereignisse und höchstens 24 Stunden. URL-Filter, Pfadmasken und Ihr Ereignis-Hook sind dann bereits angewendet. Jedes Ereignis trägt eine Zufallszahl. So wird es nur einmal gezählt, auch wenn es zweimal ankommt, und zwar zu dem Zeitpunkt, an dem es stattfand.

Mit `data-cookieless` wird nichts in den Browser geschrieben: Ereignisse warten nur in der geöffneten Seite. Wenn Sie `a7s_ignore` setzen, werden auch wartende Ereignisse gelöscht.

## Datenschutzgrenzen im vertrauenswürdigen First-Party-Proxy-Modus

- **Ausschließlich lokale Geolokalisierung — keine externen IP-Abfragen:** Sendet Ihr Proxy gültige explizite Geo-Header (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), nutzt A7s diese vorrangig. Fehlen sie — oder müssen Region/Stadt innerhalb desselben Landes ergänzt werden — löst A7s `X-A7s-Client-IP` lokal auf unseren Servern über die integrierte **DB-IP City Lite**-Datenbank (CC BY 4.0, [db-ip.com](https://db-ip.com)) auf. Besucher-IP-Adressen werden niemals an externe Geolokalisierungs-APIs gesendet.
- **Keine Speicherung von Roh-IPs und Einweg-HMAC-Ratenlimits:** Im Proxy-Modus hasht A7s Ratenlimit-Schlüssel (IPv4 oder IPv6 `/64`) mit einem Einweg-HMAC und schreibt niemals Roh-IP-Adressen in Analyseereignisse, Umsatzdaten oder Anwendungsprotokolle. Zugriffsprotokolle eines vorgelagerten CDN oder Ihres eigenen Reverse-Proxys unterliegen weiterhin Ihren eigenen Richtlinien.
- **Nur gehashte Proxy-Tokens:** Das Proxy-Token Ihrer Website wird beim Erstellen oder Rotieren einmalig angezeigt. A7s speichert in der Datenbank ausschließlich einen Einweg-Hash und ein kurzes Präfix — niemals den Klartext.

## Was A7s nie speichert

- IP-Adressen. Sie werden während der Verarbeitung einer Anfrage verwendet und nicht in die Analysedatenbank geschrieben.
- Den vollständigen User-Agent-Text. Gespeichert werden nur Browser, Betriebssystem und Gerät, die daraus gelesen werden.
- Irgendetwas, das eine Person von einer Website zur nächsten verfolgt.

## Einwilligung

A7s zeigt kein Einwilligungsbanner. Ob Ihre Website ihre Besucher um Einwilligung bitten muss, hängt von den Gesetzen ab, die für sie gelten, und von den anderen Tools, die sie verwendet. Diese Seite und unsere [Datenschutzerklärung](/de/privacy) beschreiben genau, was A7s speichert, damit Sie das entscheiden können; im cookielosen Modus speichert das Skript überhaupt nichts im Browser.

## Wo die Daten liegen

Statistiken werden auf Servern in den USA gespeichert.
