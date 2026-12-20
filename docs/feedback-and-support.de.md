---
title: Feedback und Support
description: Wo Sie Fehler melden, Funktionen vorschlagen, die Dokumentation verbessern und uns per E-Mail erreichen.
---

Die offizielle Dokumentation von A7s (in allen 8 Sprachen) sowie der öffentliche Issue-Tracker liegen in einem öffentlichen GitHub-Repository: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Für Produktfehler, Funktionswünsche und Dokumentationskorrekturen ist GitHub der schnellste Weg — so können andere bestehende Einträge durchsuchen und den Fortschritt mitverfolgen. Für private Konto-, Abrechnungs- oder Sicherheitsanliegen schreiben Sie uns bitte per E-Mail.

| Ihr Anliegen | Empfohlener Weg |
| --- | --- |
| Fehler im Dashboard, Skript, API oder MCP melden | [Fehlerbericht öffnen](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Neue Funktion, Integration oder MCP-Tool vorschlagen | [Funktionswunsch einreichen](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Tippfehler korrigieren, Screenshots/Videos oder Übersetzungen ergänzen | [Doku-Issue öffnen](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) oder Pull Request erstellen |
| Konto, Abrechnung, Rückerstattung, Datenschutz oder Sicherheit | E-Mail an [support@a7s.ai](mailto:support@a7s.ai) |

## Fehler melden und Funktionen vorschlagen

Starten Sie über die [Issue-Vorlagen](https://github.com/A7s-AI/a7s/issues/new/choose) oder durchsuchen Sie zuerst die [bestehenden Issues](https://github.com/A7s-AI/a7s/issues). Sie können auf **Englisch** oder **Chinesisch** schreiben.

- **Fehlerberichte**: Wenn Sie auf einer Seite von `a7s.ai` auf **Fehler melden** klicken, wird die aktuell laufende Version automatisch vorausgefüllt. Lassen Sie das Versionsfeld direkt auf GitHub leer, trägt unsere Automatisierung automatisch die aktuelle Version aus [`https://a7s.ai/api/version`](https://a7s.ai/api/version) ein. Schritte zur Reproduktion, betroffener Bereich sowie Browser oder KI-Agent-Client helfen uns, das Problem schneller zu beheben.
- **Funktionswünsche**: Beschreiben Sie Ihren konkreten Anwendungsfall — zum Beispiel einen neuen Zahlungsanbieter, eine Migrationsanleitung, eine neue Kennzahl oder ein MCP-Tool.

## Diese Dokumentation auf GitHub verbessern

Jede Seite unter `a7s.ai/de/docs` — samt der für Agenten lesbaren `.md`-Endpunkte, Screenshots und kurzen Videos — wird direkt aus dem Verzeichnis [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) von `A7s-AI/a7s` synchronisiert.

- Ein Klick auf **Auf GitHub bearbeiten** am Anfang oder Ende jeder Seite führt direkt zur exakten Datei in Ihrer aktuellen Sprache (`docs/<slug>.md` für Englisch, `docs/<slug>.de.md` für Deutsch).
- Bilder (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) und Videos (`.mp4`, `.webm`, bis 50 MB) gehören nach `docs/media/` und werden über relative Pfade eingebunden.
- Vor einem Pull Request können Sie lokal `node scripts/validate-docs.mjs` ausführen. Alle Details zu Formatierung und Übersetzungen stehen in [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Changelog und Live-Version

- **Änderungsprotokoll**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) dokumentiert jedes öffentliche Release.
- **Versions-Endpunkt**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) liefert ohne Authentifizierung die aktuell ausgerollte Version.

## E-Mail-Support und Sicherheitshinweis

Schreiben Sie an [support@a7s.ai](mailto:support@a7s.ai) für alle privaten Anliegen:

- Abrechnungsfragen, Rechnungen und volle Rückerstattung der ersten Zahlung innerhalb von 14 Tagen (siehe [Tarife und Limits](/de/docs/plans-and-limits))
- Übertragung von Workspaces, Kontowiederherstellung oder Löschanfragen
- Sicherheitslücken oder Anfragen mit vertraulichen Daten

> **Keine Geheimnisse in öffentlichen Issues:** Fügen Sie niemals Server-Secret-Keys (`a7s_sk_...`), Workspace-API-Schlüssel (`a7s_...`), OAuth-Tokens, Webhook-Secrets oder private Freigabe-Tokens (`#auth=a7s_share_...`) in GitHub-Issues oder Pull Requests ein.
