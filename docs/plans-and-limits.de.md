---
title: Tarife und Limits
description: Was jeder Tarif enthält, was darauf angerechnet wird und was passiert, wenn ein Workspace sein Kontingent überschreitet.
---

Starten Sie kostenlos mit Web- und KI-Analyse, wechseln Sie zu **Indie** für Umsatz-Attribution, vollständige Search Console und höhere Kontingente oder skalieren Sie mit **Pro** für hohes Volumen, unbegrenzte Rohdaten und Cloudflare-Archivierung.

| Tarif | Monatlich | Jährlich | Seitenaufrufe pro Monat | Websites | Nutzerplätze | Rohdaten |
| --- | --- | --- | --- | --- | --- | --- |
| Kostenlos | 0 $ | 0 $ | 100.000 | 5 | 1 | 30 Tage |
| Indie | 9 $ | 90 $ | 500.000 | 15 | 2 | 365 Tage |
| Pro · 2 Mio. | 19 $ | 190 $ | 2.000.000 | 50 | 5 | Unbegrenzt |
| Pro · 5 Mio. | 29 $ | 290 $ | 5.000.000 | 100 | 10 | Unbegrenzt |
| Pro · 10 Mio. | 49 $ | 490 $ | 10.000.000 | Unbegrenzt | Unbegrenzt | Unbegrenzt |
| Pro · 20 Mio. | 79 $ | 790 $ | 20.000.000 | Unbegrenzt | Unbegrenzt | Unbegrenzt |
| Pro · 50 Mio. | 129 $ | 1.290 $ | 50.000.000 | Unbegrenzt | Unbegrenzt | Unbegrenzt |
| Pro · 100 Mio. | 199 $ | 1.990 $ | 100.000.000 | Unbegrenzt | Unbegrenzt | Unbegrenzt |

Ein Jahr kostet so viel wie zehn Monate. Die Preise sind in US-Dollar. Kostenpflichtige Tarife sind Abonnements und werden im Voraus abgerechnet; sie verlängern sich, bis Sie kündigen. Kündigen können Sie jederzeit in den Abrechnungseinstellungen des Workspaces.

## Funktionen und API-Limits je Tarif

| Funktion | Kostenlos | Indie | Pro |
| --- | --- | --- | --- |
| MCP- & HTTP-API-Abfragen / Monat | 100 | 1.000 | 10.000 – 500.000 |
| Aktive API-Schlüssel | 1 | 5 | Unbegrenzt |
| Freigabelinks | 3 (mit Hinweis) | 20 (ohne Hinweis) | 100 (ohne Hinweis) |
| Conversion-Funnels pro Website | 1 | Unbegrenzt | Unbegrenzt |
| Google Search Console | 30 Tage, 5.000 Zeilen/Tag, Top 5 im Radar | 16 Monate, 25.000 Zeilen/Tag, alle 4 Radars | 16 Monate, 25.000 Zeilen/Tag, alle 4 Radars |
| Zahlungs-Umsatz-Attribution (Stripe, Creem, Waffo, Dodo Payments) | — | Enthalten | Enthalten |
| Cloudflare-Dauerarchiv & 4xx/5xx-SEO-Prüfung | — | — | Enthalten |
| Monatliche SEO- & KI-Wachstums-Credits | 100 Test-Credits (bei GSC-Verbindung) | 1.800 / Monat | 4.000 – 40.000 / Monat |

## Was zählt

Auf einen Tarif werden nur Seitenaufrufe von Menschen angerechnet: die Seitenaufrufe, die A7s als menschlich einstuft, zusammengezählt über einen Kalendermonat in UTC und alle Websites des Workspaces.

Besuche von KI-Crawlern, KI-Assistenten, KI-Agenten und anderen Bots erscheinen in Ihren Berichten und werden nie berechnet. Eigene Ereignisse ebenfalls nicht. Damit der Dienst fair bleibt, gilt für beide eine monatliche Grenze vom Zehnfachen der Seitenaufrufe des Tarifs: Ein Workspace im kostenlosen Tarif kann in einem Kalendermonat (UTC) bis zu 1.000.000 Besuche von KI und Bots erfassen und unabhängig davon bis zu 1.000.000 eigene Ereignisse. Erreicht ein Workspace eine dieser Grenzen, speichert A7s diese Art von Ereignis nicht mehr, bis der nächste Monat beginnt oder ein größerer Tarif die Grenze anhebt. Seitenaufrufe von Menschen und Zahlungen werden weiter erfasst, und die Inhaber und Admins des Workspaces erhalten eine E-Mail.

MCP-Tool-Aufrufe (außer `list_sites`) und HTTP-Stats-API-Abfragen teilen sich das monatliche API-Kontingent des Workspaces (UTC-Kalendermonat). Dashboard-Ansichten, öffentliche Dashboards, Freigabelinks und Ask-AI-Markdown-Exporte zählen nicht mit.

## Überschreitung

Hat ein Workspace 80 % seiner Seitenaufrufe für den Monat verbraucht, erhalten seine Inhaber und Admins eine E-Mail. Eine Überschreitung hält nichts an und kostet nichts extra; sie erhalten dann eine weitere E-Mail. Wechselt der Workspace nicht innerhalb von sieben Tagen auf einen größeren Tarif, erfasst A7s für seine Websites keine neuen Ereignisse mehr, bis zu einem Upgrade oder bis der nächste Monat beginnt, und sie werden darüber informiert. Auch ein größerer Tarif, dessen Kontingent im laufenden Monat schon überschritten ist, erhält eigene sieben Tage. Bereits erfasste Statistiken bleiben lesbar.

Websites, Nutzerplätze, Freigabelinks, API-Schlüssel und Funnels sind feste Grenzen: Aktionen darüber hinaus werden abgelehnt, bis wieder Platz frei wird oder ein Upgrade erfolgt. Jedes Konto kann einen kostenlosen Workspace besitzen; mit einem Upgrade sind bis zu zehn eigene Workspaces möglich.

## Aufbewahrte Daten

Mit den Rohdaten können Sie Berichte beliebig filtern und kombinieren. Im kostenlosen Tarif werden sie 30 Tage aufbewahrt, in Indie 365 Tage (1 Jahr) und in Pro unbegrenzt. Tagessummen werden in jedem Tarif dauerhaft aufbewahrt, sodass auch ältere Zeiträume Besucher, Seitenaufrufe, Quellen und Seiten pro Tag zeigen. Wechselt ein Workspace in einen kleineren Tarif, werden Rohdaten gelöscht, die älter als die dortige Aufbewahrungsfrist sind.

## Testphase und Rückerstattung

Eine separate Testphase gibt es nicht: Der kostenlose Tarif ist zeitlich unbegrenzt und ohne Kreditkarte nutzbar. Die erste Zahlung für einen Workspace erstatten wir vollständig, wenn Sie innerhalb von 14 Tagen darum bitten; schreiben Sie an [support@a7s.ai](mailto:support@a7s.ai).
