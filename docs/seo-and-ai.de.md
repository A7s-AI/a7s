---
title: SEO & AI Growth Intelligence
description: Prüfen Sie KI-Crawler-Freigaben, starten Sie asynchrone Live-Lighthouse-Audits mit Core Web Vitals und Copy Fix Prompt, und testen Sie die schreibgeschützte Demo.
---

Jede Website in **A7s Analytics** bietet in der oberen Leiste zwei Modi: **Analytics** für Live-Traffic, Besucherpfade, Funnels und Umsatz sowie **SEO & AI** für technische Crawlbarkeit, Rankings, KI-Sichtbarkeit und Ladegeschwindigkeit.

Möchten Sie den Ablauf ohne Anmeldung ansehen? Öffnen Sie die schreibgeschützte [SEO & AI-Demo](/de/share/demo/seo-ai) für `demo.a7s.ai`.

## Sechs Module in SEO & AI

Wechseln Sie über die obere Leiste zu **SEO & AI** oder öffnen Sie das Menü daneben, um direkt in ein Modul zu springen. A7s merkt sich pro Website die zuletzt geöffnete SEO & AI-Unterseite.

| Modul | Pfad | Inhalt |
| --- | --- | --- |
| **AI Visibility** | `.../ai-visibility` | Markenerwähnungen, Zitationsanteil und Tracking über KI-Engines hinweg. |
| **Keywords & SEO** | `.../seo` | Keyword-Recherche, Live-SERP-Checks, Wettbewerber-Snapshots und Backlinks. |
| **Rank Tracking** | `.../rank-tracking` | Tägliche und manuelle Google-Positionen inklusive AI-Overview-Monitoring. |
| **AEO & Speed** | `.../audit` | KI-Crawler-Regeln (`robots.txt`), `/llms.txt`, JSON-LD, **Live Lighthouse** & Core Web Vitals sowie IndexNow. |
| **Reports & Memory** | `.../reports` | Persistenter Website-Kontext und teilbare HTML-Wachstumsberichte. |
| **Copilot** | `.../chat` | Vollbild-KI-Assistent, der Analytics, Search Console, Cloudflare und SEO-Tools verbindet. |

## Schnelle Navigation und Kurzbefehle

Sie erreichen **AEO & Speed** und **Live Lighthouse** direkt aus mehreren Bereichen:

- **Modus-Umschalter & Menü**: Klicken Sie auf **SEO & AI** für Ihre letzte Unterseite oder wählen Sie im Menü eines der sechs Module bzw. den angehefteten Kurzbefehl **Live Lighthouse Audit** (`.../audit#lighthouse`).
- **Befehlspalette (`⌘K`)**: Suchen Sie nach `lighthouse`, `speed`, `aeo`, `cwv` oder `rank tracking`, um sofort dorthin zu springen.
- **Abschnittsanker auf AEO & Speed**: Springen Sie direkt zu `#ai-bots` (**AI Crawlers**), `#lighthouse` (**Live Lighthouse**), `#findings` (**Findings**) oder `#indexnow` (**IndexNow & GSC**).
- **Kontext-Links**: Direkte Einstiege finden Sie in der **Sites**-Liste, im Wartezustand vor dem ersten Ereignis, in den Panels **AI Traffic** und **Cloudflare** sowie auf Lighthouse-Karten im **Copilot**.

## Asynchrone Live-Lighthouse-Audits

Unter **AEO & Speed → Live Lighthouse** (`#lighthouse`) können Sie jede öffentliche URL Ihrer Website im **Mobile**- oder **Desktop**-Modus prüfen.

### Hintergrundausführung und Speicherung

- **Asynchrones Polling**: Nach dem Start läuft das Audit als Hintergrundjob und fragt alle 2,5 Sekunden den Status ab (bis ca. 2,5 Minuten im Browser, mit 130 Sekunden Upstream-Zeitfenster für langsamere Seiten). Ein Tab-Wechsel bricht laufende Prüfungen nicht ab.
- **Pro Website gespeichert**: Abgeschlossene Ergebnisse werden gespeichert, sodass Sie nach einem Neuladen sofort die letzten Mobile- und Desktop-Werte, Core Web Vitals, Probleme und den Zeitstempel sehen.

### Credits, 24-Stunden-Cache und Berechtigungen

- **Kostenlose AEO-Checks**: Reguläre AEO-Crawls (`robots.txt`, `/llms.txt`, strukturierte Daten, technische Hygiene) und IndexNow-Übermittlungen kosten **0 Credits**.
- **Live-Lighthouse-Kosten**: Eine neue Live-Lighthouse-Prüfung kostet **4 Credits**.
- **24-Stunden-Cache**: Wiederholen Sie dieselbe URL mit derselben Strategie innerhalb von **24 Stunden** im selben Workspace, greift der Cache mit **0 Credits**.
- **Keine Berechnung bei Fehlern**: Bei Zeitüberschreitung, blockierten automatisierten Tests oder vorübergehender Nichtverfügbarkeit werden **keine Credits abgezogen**.
- **Nur-Lesen-Mitglieder**: Viewer können gespeicherte Audits ansehen und Fix-Prompts kopieren, aber keine kostenpflichtigen Prüfungen starten oder Einstellungen ändern. Details zu monatlichen Kontingenten stehen unter [Tarife und Limits](/de/docs/plans-and-limits).

## Core Web Vitals und priorisierte Probleme

Jedes vollständige Live-Lighthouse-Ergebnis zeigt:

- **Kategorie-Scores**: Performance, Accessibility, Best Practices und SEO (0–100).
- **Core-Web-Vitals-Leiste** mit Bewertung (**Good**, **Needs improvement**, **Poor**):
  - **LCP**: Good `<= 2.5s`, Needs improvement `<= 4.0s`
  - **FCP**: Good `<= 1.8s`, Needs improvement `<= 3.0s`
  - **CLS**: Good `<= 0.10`, Needs improvement `<= 0.25`
  - **TBT**: Good `<= 200 ms`, Needs improvement `<= 600 ms`
  - **Speed Index**: Good `<= 3.4s`, Needs improvement `<= 5.8s`
- **Priorisierte Problemliste**: Fehlgeschlagene Audits nach Schweregrad (**Critical** / **Warning**) mit geschätzter Zeit- und Byte-Ersparnis sowie konkreten Ressourcen-Nachweisen.

## Copy Fix Prompt Workflow

Überführen Sie Lighthouse-Funde direkt in Code-Änderungen:

1. Starten oder öffnen Sie ein gespeichertes **Live Lighthouse**-Audit unter **AEO & Speed**.
2. Klicken Sie auf **Copy Fix Prompt** für alle priorisierten Probleme, nutzen Sie **Preview** zur Vorschau oder kopieren Sie den Fix-Prompt für ein einzelnes Problem direkt in der Zeile.
3. Fügen Sie den Prompt in **Claude Code**, **Codex** oder **Cursor** ein, um die Ursache im Repository zu finden und minimal zu beheben.
4. Deployen Sie die Änderung und prüfen Sie die Seite nach Ablauf des Caches erneut.

Über den [MCP-Server](/de/docs/mcp) kann Ihr Agent ebenfalls `run_page_lighthouse` aufrufen (erfordert `intelligence:spend`, 4 Credits, 0 Credits bei 24-Stunden-Cache-Treffer).

## Schreibgeschützte offizielle Demo

Die offizielle öffentliche Demo (`/de/share/demo`) bietet unter [/de/share/demo/seo-ai](/de/share/demo/seo-ai) eine schreibgeschützte **SEO & AI**-Ansicht:

- Wechseln Sie über `?tab=ai-visibility`, `?tab=seo`, `?tab=rank-tracking`, `?tab=audit`, `?tab=reports` oder `?tab=chat` (inklusive `#lighthouse` im Tab `audit`) durch alle sechs Module.
- Das Durchsuchen der simulierten `demo.a7s.ai`-Daten, Tab-Wechsel und das Kopieren von Fix-Prompts funktionieren ohne Anmeldung; Live-Aktionen fordern zur Anmeldung für Ihre eigene Website auf.
- Die Ansicht ist ausschließlich für das offizielle `/share/demo` freigeschaltet — Kunden-Share-Links zeigen kein SEO & AI, und `?embed=true`-Einbettungen sind auf `/share/demo/seo-ai` deaktiviert.

## Weiterführende Seiten

- [Integrationen](/de/docs/integrations): Google Search Console und Cloudflare für organische Klicks und Edge-Crawler verbinden.
- [MCP-Server & Ask AI](/de/docs/mcp): `get_aeo_audit`, `run_aeo_audit`, `run_page_lighthouse` und 43 weitere Tools per Agent nutzen.
- [Tarife und Limits](/de/docs/plans-and-limits): Monatliche SEO & AI-Credit-Kontingente pro Tarif.
