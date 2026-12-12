---
title: Datenschutzoptionen
description: Was das Skript im Browser speichert, der cookielose Modus und was A7s nie speichert.
---

## Standard: eine zufällige Besucher-ID

Standardmäßig speichert das Skript eine zufällige ID im Local Storage des Browsers, unter dem Namen `a7s_vid`, damit ein Besucher, der morgen wiederkommt, als derselbe Besucher gezählt wird. Die ID entsteht im Browser und sagt nichts über die Person aus. A7s speichert nur einen Einweg-Hash davon, kombiniert mit der Website, sodass derselbe Browser auf zwei Websites voneinander unabhängige IDs hat.

Damit bleiben wiederkehrende Besucher, Besuche über mehrere Tage und die Zuordnung von Zahlungen zur ersten Quelle genau. `a7s('visitor')` gibt die ID zurück, damit Ihr Server den Käufer benennen kann, wenn er [eine Zahlung meldet](/de/docs/revenue).

## Cookieloser Modus

Manche Websites dürfen nichts im Browser speichern. Für sie gilt:

1. Fügen Sie dem Tag `data-cookieless` hinzu:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Schalten Sie in den Einstellungen der Website **Cookielos** ein, damit eine ID ignoriert wird, die eine Seite mit dem alten Tag noch sendet.

Das Skript speichert dann nichts. Ein Besucher wird an einem Hash erkannt, der aus einem zufälligen, täglich um 00:00 UTC wechselnden Wert, der Website, der IP-Adresse und dem User-Agent gebildet wird. Der alte Tageswert wird verworfen, sodass dieselbe Person nicht von einem Tag zum nächsten verknüpft werden kann, und der Hash lässt sich nicht in eine Adresse zurückverwandeln.

Was Sie aufgeben: Ein Besucher, der an einem anderen Tag wiederkommt, zählt als neuer Besucher, und eine Zahlung an einem späteren Tag wird dem Besuch dieses Tages zugeordnet. `a7s('visitor')` gibt `null` zurück; ein Server, der Zahlungen meldet, sendet deshalb stattdessen IP-Adresse und User-Agent des Käufers, die nur am selben Tag zusammenpassen.

Wenn Sie Ereignisse über einen [vertrauenswürdigen First-Party-Proxy](/de/docs/script) mit `X-A7s-Proxy-Token` und `X-A7s-Client-IP` senden, arbeitet der cookielose Modus wieder mit dem täglichen gesalzenen Hash auf Basis der echten Besucher-IP. Nur ältere Proxys ohne Token (ohne `X-A7s-Proxy-Token`) übermitteln ausschließlich die Proxy-Adresse und führen Besucher mit gleichem User-Agent zusammen.

## Datenschutzgrenzen im vertrauenswürdigen First-Party-Proxy-Modus

- **Ausschließlich lokale Geolokalisierung — keine externen IP-Abfragen:** Sendet Ihr Proxy gültige explizite Geo-Header (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), nutzt A7s diese vorrangig. Fehlen sie — oder müssen Region/Stadt innerhalb desselben Landes ergänzt werden — löst A7s `X-A7s-Client-IP` lokal auf unseren Servern über die integrierte **DB-IP City Lite**-Datenbank (CC BY 4.0, [db-ip.com](https://db-ip.com)) auf. Besucher-IP-Adressen werden niemals an externe Geolokalisierungs-APIs gesendet.
- **Keine Speicherung von Roh-IPs und Einweg-HMAC-Ratenlimits:** Im Proxy-Modus hasht A7s Ratenlimit-Schlüssel (IPv4 oder IPv6 `/64`) mit einem Einweg-HMAC und schreibt niemals Roh-IP-Adressen in Analyseereignisse, Umsatzdaten oder Anwendungsprotokolle. Zugriffsprotokolle eines vorgelagerten CDN oder Ihres eigenen Reverse-Proxys unterliegen weiterhin Ihren eigenen Richtlinien.
- **Nur gehashte Proxy-Tokens:** Das Proxy-Token Ihrer Website wird beim Erstellen oder Rotieren einmalig angezeigt. A7s speichert in der Datenbank ausschließlich einen Einweg-Hash und ein kurzes Präfix — niemals den Klartext.

## Was A7s nie speichert

- IP-Adressen. Sie werden während der Verarbeitung einer Anfrage verwendet und nicht in die Analysedatenbank geschrieben.
- Den vollständigen User-Agent-Text. Gespeichert werden nur Browser, Betriebssystem und Gerät, die daraus gelesen werden.
- Query-Strings, außer `utm_source`, `utm_medium` und `utm_campaign`.
- Irgendetwas, das eine Person von einer Website zur nächsten verfolgt.

## Einwilligung

A7s zeigt kein Einwilligungsbanner. Ob Ihre Website ihre Besucher um Einwilligung bitten muss, hängt von den Gesetzen ab, die für sie gelten, und von den anderen Tools, die sie verwendet. Diese Seite und unsere [Datenschutzerklärung](/de/privacy) beschreiben genau, was A7s speichert, damit Sie das entscheiden können; im cookielosen Modus speichert das Skript überhaupt nichts im Browser.

## Wo die Daten liegen

Statistiken werden auf Servern in den USA gespeichert.
