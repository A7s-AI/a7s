---
title: Vercel Web Analytics
description: Ein Prompt, der eine Website von Vercel Web Analytics auf A7s umstellt.
---

Vercel Web Analytics kommt aus dem Paket `@vercel/analytics`: eine Komponente `<Analytics />` im Root-Layout und `track(name, properties)` für eigene Ereignisse, im Browser oder auf dem Server.

| Vercel Web Analytics | A7s |
| --- | --- |
| `<Analytics />` aus `@vercel/analytics` | das A7s-Skript-Tag im Root-Layout |
| `track('Signup', { plan: 'pro' })` im Browser | `a7s('Signup', { plan: 'pro' })` |
| `track()` aus `@vercel/analytics/server` | keine Entsprechung auf dem Server: Senden Sie das Ereignis von der Seite, die die Person danach sieht |
| `beforeSend`, um Seiten auszublenden | das Tag nur auf den Seiten, die gezählt werden sollen |

Speed Insights (`@vercel/speed-insights`) misst die Performance, was A7s nicht tut; behalten Sie es, wenn Sie es nutzen.

Vercel Web Analytics speichert nichts im Browser. A7s speichert standardmäßig eine zufällige ID; wenn Sie diese Eigenschaft beibehalten möchten, verwenden Sie den [cookielosen Modus](/de/docs/privacy-options).

Läuft die Website auf Vercel, meldet das Next.js-Beispiel unter [Serverseitige Erfassung](/de/docs/server-side) die KI-Crawler, die nie JavaScript ausführen.

## Der Prompt

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Stelle die Webanalyse dieses Projekts in zwei Schritten von Vercel Web Analytics auf A7s um. Führe jetzt Schritt 1 aus und hör dann auf.

Schritt 1, Parallelbetrieb:
- Füge diese zwei Zeilen in dieser Reihenfolge einmal in den <head> des Root-Layouts ein, zusätzlich zu <Analytics />:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
  Das Skript zählt Seitenaufrufe selbst, auch Routenwechsel. Füge keine eigenen Aufrufe für Seitenaufrufe hinzu.
- Füge neben jedem browserseitigen Aufruf track(name, properties) aus @vercel/analytics einen Aufruf window.a7s?.(name, properties) mit denselben Eigenschaften ein. Lass die Aufrufe stehen.
- Suche für track()-Aufrufe aus @vercel/analytics/server die Seite, die die Person nach dieser Aktion sieht, und schlag dort einen a7s()-Aufruf vor. Füge keine Aufrufe auf dem Server hinzu.
- Sende keine E-Mail-Adressen, Namen oder Nutzer-IDs an A7s.
- Lass @vercel/speed-insights unverändert.
- Liste am Ende jedes Ereignis auf, das du übertragen hast, und jedes, bei dem es nicht ging.

Schritt 2, nur wenn ich darum bitte: Entferne <Analytics />, jeden track()-Aufruf und das Paket @vercel/analytics.
```
