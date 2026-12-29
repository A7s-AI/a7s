---
title: Installation per Agent
description: Ein Prompt für Claude Code, Codex oder Antigravity, der A7s in Ihr Projekt einbaut.
---

Fügen Sie diesen Prompt in Claude Code, Codex oder Antigravity ein. Ersetzen Sie beide Vorkommen von `SITE_KEY` durch den öffentlichen Schlüssel (`s_…`) auf der Installationsseite Ihrer Website. Bei cookielosem Betrieb oder einem Proxy übernehmen Sie das dort konfigurierte Tag. Die Grundinstallation funktioniert auch ohne Internetzugriff des Agenten.

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Binde die Webanalyse von A7s in dieses Projekt ein.

1. Finde die Stelle, an der der <head> jeder Seite gerendert wird (zum Beispiel app/layout.tsx in Next.js, index.html in einer Vite-App, das Basis-Template einer serverseitig gerenderten Website), und füge innerhalb von <head> einmal diese zwei Zeilen in dieser Reihenfolge ein:
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
   Verwende das konfigurierte Skript. Behalte URL-Datenschutz, Pfadmasken, Callback und Referrer-Richtlinie bei. Für das Datenschutzskript müssen sich URL und Attribute ändern.
   Das Skript zählt Seitenaufrufe selbst, Routenwechsel in Single-Page-Apps eingeschlossen. Füge keinen weiteren Code für Seitenaufrufe hinzu.
   Behalte CSP, Einwilligungsprüfung und eigene Skriptattribute bei. Ist die Dokumentation nicht erreichbar, installiere und prüfe nur das Tag und nenne die ausgelassenen Schritte.
2. Lies bei Zahlungen zuerst https://a7s.ai/de/docs/revenue.md. Nutze je Bestellung nur einen Weg, bevorzugt einen nativen Konnektor, sonst einen eigenen Webhook. Nur wenn beides fehlt, melde die bestätigte Zahlung einmal mit echtem Betrag, Währung und Bestell-ID.
3. Verzögere den Checkout nie. Lies window.a7s?.('visitor') synchron im Browser mit try/catch. Ergänze die Metadaten nur bei gültiger ID (32 kleine Hexadezimalzeichen) um a7s_visitor_id. Lass das Feld sonst weg und fahre sofort fort. Warte nie auf einen Callback.
4. Überspringe statische Websites. Lies vor der Crawler-Erfassung https://a7s.ai/de/docs/server-side.md und integriere das passende Beispiel in die vorhandene Middleware. Fehlt die Vorlage, lass den Server unverändert und erkläre warum.
5. Lies den geheimen Schlüssel aus der Umgebungsvariable A7S_SECRET_KEY. Schreib ihn nie in Client-Code oder ins Repository; die Variable setze ich selbst.
6. Sende keine Namen, E-Mail-Adressen oder Nutzer-IDs an A7s, und entferne keine anderen Analysetools.
7. Wenn du fertig bist, liste die geänderten Dateien auf und sag mir, wie ich prüfen kann, ob es funktioniert.
```

## Die ganze Einrichtung über eine Adresse

Für die vollständige Einrichtung nutzen Sie das Online-Playbook. Ersetzen Sie `SITE_KEY` durch den öffentlichen Schlüssel oder entfernen Sie `?site=SITE_KEY`, damit der Agent die Website suchen oder hinzufügen kann. Hängen Sie bei einer cookielosen Website `&cookieless=1` an die URL mit Ihrem Schlüssel an.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

Das englische Playbook weist den Agenten an, in Ihrer Sprache zu antworten und eigene Ereignisse erst nach Ihrer Zustimmung einzubauen. MCP ist optional. Mit den nötigen Tools kann der Agent Websites und genehmigte Funnels anlegen. Sonst erhalten Sie Links zur Bestätigung in A7s. Ihre bisherige Analyse bleibt aktiv.

## Ergebnis prüfen

- Platzhalter und Tag stehen genau einmal im `<head>` jeder Seite. Eine Seite, die das Tag zweimal lädt, zählt jeden Aufruf doppelt.
- Der Schlüssel im Tag ist der, den A7s für diese Website anzeigt.
- Der geheime Schlüssel steht nur in Ihren Umgebungsvariablen, nie in einer Datei, die der Agent geändert hat.
- Öffnen Sie die Website nach dem Deployment im Browser: Der Besuch erscheint im Dashboard.

Wenn Sie es lieber von Hand erledigen, folgen Sie den [ersten Schritten](/de/docs).

## Ein neues Projekt von Grund auf starten?

Wenn Sie noch keine bestehende Website haben und Ihr Coding-Agent ein neues Produkt von Grund auf erstellen soll, nutzen Sie das MIT-quelloffene [A7s Builder](https://builder.a7s.ai/de/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=de) ([GitHub](https://github.com/A7s-AI/a7s-builder) · Agent-Playbook: `https://builder.a7s.ai/start.md`). Cloudflare Workers, D1, R2, Zahlungsintegrationen und A7s-Analyse sind direkt vorkonfiguriert.
