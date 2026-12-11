---
title: Installation per Agent
description: Ein Prompt für Claude Code, Codex oder Cursor, der A7s in Ihr Projekt einbaut.
---

Ein Coding-Agent baut A7s schneller in ein Projekt ein, als Sie die richtige Layout-Datei finden. Fügen Sie den Prompt unten in Claude Code, Codex, Cursor oder einen anderen Agenten ein, der in Ihrem Repository arbeitet. Ersetzen Sie vorher `SITE_KEY` in der ersten Zeile durch Ihren Website-Schlüssel; A7s zeigt ihn an, wenn Sie die Website hinzufügen.

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Binde die Webanalyse von A7s in dieses Projekt ein.

1. Finde die Stelle, an der der <head> jeder Seite gerendert wird (zum Beispiel app/layout.tsx in Next.js, index.html in einer Vite-App, das Basis-Template einer serverseitig gerenderten Website), und füge innerhalb von <head> einmal diese zwei Zeilen in dieser Reihenfolge ein:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   Das Skript zählt Seitenaufrufe selbst, Routenwechsel in Single-Page-Apps eingeschlossen. Füge keinen weiteren Code für Seitenaufrufe hinzu.
2. Wenn das Projekt einen Checkout hat, der auf einer eigenen Erfolgs- oder Danke-Seite endet, melde dort jede Zahlung genau einmal:
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   mit dem echten Betrag in Währungseinheiten (nicht in Cent), dem ISO-Währungscode und der Bestell-ID.
3. Wenn Zahlungen auf dem Server bestätigt werden (per Webhook des Zahlungsanbieters), hole beim Start des Checkouts die Besucher-ID mit window.a7s('visitor', (id) => ...), gib sie in den Checkout mit (zum Beispiel in den Metadaten der Zahlung) und lass den Webhook jede Zahlung, Verlängerung und Rückerstattung mit derselben Bestell-ID melden, wie auf https://a7s.ai/docs/revenue beschrieben.
4. Wenn die Website eigenen Server- oder Edge-Code hat (Next.js-Middleware oder -Proxy, Express, Hono, ein Cloudflare Worker), melde Anfragen von automatisierten Clients, wie auf https://a7s.ai/docs/server-side beschrieben.
5. Lies den geheimen Schlüssel aus der Umgebungsvariable A7S_SECRET_KEY. Schreib ihn nie in Client-Code oder ins Repository; die Variable setze ich selbst.
6. Sende keine Namen, E-Mail-Adressen oder Nutzer-IDs an A7s, und entferne keine anderen Analysetools.
7. Wenn du fertig bist, liste die geänderten Dateien auf und sag mir, wie ich prüfen kann, ob es funktioniert.
```

## Die ganze Einrichtung über eine Adresse

Der Prompt oben endet bei Tag und Umsatz. Für alles Weitere geben Sie Ihrem Agenten das Playbook, zusammen mit Ihrem Site-Key:

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` ist für Coding-Agenten geschrieben. Es führt sie durch das Tag, KI-Crawler von Ihrem Server, eigene Ereignisse für die wichtigen Aktionen Ihres Produkts (der Agent schlägt sie vor und wartet auf Ihre Freigabe), Umsatz, Funnels (Sie erhalten je Funnel einen Link und bestätigen ihn in A7s mit einem Klick), den Import des Verlaufs aus Ihrem bisherigen Tool und den MCP-Server. Die Installationsseite jeder Website in A7s kopiert einen Prompt, der bereits darauf verweist.

## Ergebnis prüfen

- Platzhalter und Tag stehen genau einmal im `<head>` jeder Seite. Eine Seite, die das Tag zweimal lädt, zählt jeden Aufruf doppelt.
- Der Schlüssel im Tag ist der, den A7s für diese Website anzeigt.
- Der geheime Schlüssel steht nur in Ihren Umgebungsvariablen, nie in einer Datei, die der Agent geändert hat.
- Öffnen Sie die Website nach dem Deployment im Browser: Der Besuch erscheint im Dashboard.

Wenn Sie es lieber von Hand erledigen, folgen Sie den [ersten Schritten](/de/docs).
