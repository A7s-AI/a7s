---
title: Das Skript-Tag
description: Was das < 2 KB kleine A7s-Skript tut, welche Attribute es liest und wie die Funktion a7s() arbeitet.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

Die zweite Zeile ist das Tag (`< 2 KB` gzipped): Setzen Sie es auf jeder Seite, die gezählt werden soll, in den `<head>`. Mit `defer` rendert der Browser zuerst die Seite. Die erste Zeile, ein Platzhalter, ist optional. Sie merkt sich die Aufrufe von `a7s()`, die Ihr Code ausführt, bevor das Skript geladen ist, und das Skript sendet sie nach seinem ersten Seitenaufruf.

## Was es tut

- Es sendet einen Seitenaufruf, wenn eine Seite lädt, und erneut, wenn sich der Pfad über die History API des Browsers ändert, wie es Single-Page-Apps tun. Ein neuer Query-String oder ein `#` auf demselben Pfad gilt nicht als neue Seite (es sei denn, Sie aktivieren ausdrücklich `data-hash-routing`). Eine vom Browser vorab gerenderte Seite zählt erst, sobald jemand sie ansieht.
- Es speichert eine zufällige Kennung im Local Storage des Browsers, damit ein wiederkehrender Besucher einmal gezählt wird. [Datenschutzoptionen](/de/docs/privacy-options) erklärt dies und wie Sie es abschalten.
- Es definiert `a7s()` für Ihre eigenen Ereignisse, für Zahlungen und für die Besucher-ID.
- Es sendet nichts von `localhost`, `127.0.0.1` und anderen lokalen Adressen, es sei denn, das Tag enthält `data-debug`.

Jedes Ereignis ist eine kleine Anfrage mit der Adresse der Seite, der verweisenden Adresse, der Fensterbreite, der Angabe, ob sich der Browser als automatisiert meldet, und der Besucher-ID. Land, Browser, Betriebssystem und Gerät sowie die Quelle des Besuchs ermitteln wir auf unserer Seite. Die IP-Adresse wird nicht gespeichert.

## Attribute

| Attribut | Bedeutung |
| --- | --- |
| `data-site` | Der Website-Schlüssel. Pflichtangabe. |
| `data-cookieless` | Nichts im Browser speichern. Verwenden Sie es zusammen mit der Website-Einstellung „Cookielos“; siehe [Datenschutzoptionen](/de/docs/privacy-options). |
| `data-debug` | Auch von `localhost` senden und jedes Ereignis in der Browser-Konsole protokollieren. |
| `data-api` | Ereignisse stattdessen an diese Adresse senden, für einen Proxy auf Ihrer eigenen Domain. Siehe unten. |
| `data-outbound-links` | Erfasst Klicks auf externe `http(s)`-Links automatisch als `outbound` mit `{ url }`. |
| `data-file-downloads` | Erfasst Klicks auf gängige herunterladbare Dateien (PDF, ZIP, CSV, DMG usw.) automatisch als `file_download` mit `{ url }`. |
| `data-scroll-depth` | Sendet beim Verlassen oder Navigieren einmalig ein sichtbarkeitsgesteuertes `engagement`-Ereignis (`{ scroll_depth, engagement_time_ms }`). Wird aus der Absprungrate ausgeschlossen. |
| `data-hash-routing` | Zählt `#`-Hash-Navigationswechsel als Seitenaufrufe (für Hash-basierte SPAs). |
| `data-form-submissions` | Erfasst native `<form>`-Übermittlungen automatisch als `form_submit` mit `{ form }` (über `data-a7s-form`, `id`, `name` oder Pfad). |

Sie können Klicks auch ohne JavaScript direkt im HTML über `data-a7s-event="signup"` erfassen (mit optionalen `data-a7s-prop-<key>="value"`-Attributen) — oder bestehende Klassen wie `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` weiterverwenden, bei denen `+` zu einem Leerzeichen wird.

## Die Funktion a7s()

```js
a7s('signup');                                                          // ein eigenes Ereignis
a7s('signup', { plan: 'pro' });                                         // mit Eigenschaften
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // eine Zahlung
a7s('visitor');                                                         // die Besucher-ID dieses Browsers
a7s('visitor', (id) => {});                                             // dasselbe, auch bevor das Skript geladen ist
```

[Eigene Ereignisse](/de/docs/custom-events) und [Umsatz](/de/docs/revenue) beschreiben diese Aufrufe.

Ohne den Platzhalter existiert `a7s` erst, wenn das Skript ausgeführt wurde. Rufen Sie es dann nach dem `load`-Ereignis der Seite als `window.a7s?.()` auf, damit nichts fehlschlägt, wenn ein Content-Blocker das Skript gestoppt hat:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

In TypeScript deklarieren Sie die Funktion einmal, zum Beispiel in `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Ihre eigenen Besuche

Damit Ihre eigenen Besuche nicht in den Zahlen erscheinen, öffnen Sie Ihre Website, dann die Konsole des Browsers, und führen Sie Folgendes aus:

```js
localStorage.setItem('a7s_ignore', 'true');
```

Ab dann sendet dieser Browser nichts mehr für diese Website. Entfernen Sie den Eintrag, um wieder gezählt zu werden.

## Ein Proxy auf Ihrer eigenen Domain

Manche Content-Blocker stoppen Anfragen an Analysedienste. Mit `data-api` sendet das Skript seine Ereignisse stattdessen an eine Adresse auf Ihrer eigenen Domain, zum Beispiel `data-api="/a7s/event"`. Diese Adresse muss jede Anfrage mit unverändertem Body und dem `User-Agent`-Header des Browsers an `https://a7s.ai/api/event` weiterleiten, den A7s benötigt, um Menschen von automatisierten Clients zu unterscheiden.

A7s sieht dann die IP-Adresse Ihres Proxys statt der IP-Adresse jedes einzelnen Besuchers. Das hat drei Auswirkungen: Das Limit von 600 Ereignissen pro Minute von einer Adresse an eine Website gilt für alle Ihre Besucher zusammen (1.200 pro Minute, wenn Ihr Proxy ein Cloudflare Worker ist, dessen Adresse A7s pro Website zählt), das Land jedes Besuchs bleibt leer, und die cookielose Zählung kann Besucher, deren Browser denselben User-Agent senden, nicht mehr unterscheiden und führt sie zusammen.

## Welche Ereignisse behalten werden

Ein Ereignis wird nur gespeichert, wenn die Seite zur Website gehört: zu ihrer primären Domain, zu einer ihrer Subdomains oder zu einer konfigurierten **Alias-Domain** (einstellbar unter Website-Einstellungen → Allgemein). Kopien Ihres Tags auf fremden Domains zählen nichts.

Browser mit Content-Blockern können das Skript stoppen, sodass diese Besuche nicht gezählt werden. Die [serverseitige Erfassung](/de/docs/server-side) und die [Cloudflare-Integration](/de/docs/integrations#cloudflare) sind von Blockern nicht betroffen und erfassen automatisierte KI-Crawler sowie verifizierte Server-Ereignisse zuverlässig.
