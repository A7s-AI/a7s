---
title: Websites und Workspaces
description: Wie Websites, Alias-Domains, Workspaces, Website- und Umsatzberechtigungen pro Mitglied, Freigabelinks und Dashboard-Werkzeuge zusammenspielen.
---

## Workspaces

Ein Workspace enthält Websites und die Personen, die daran arbeiten. Zu Ihrem Konto gehört ein kostenloser Workspace (jedes Konto kann einen kostenlosen Workspace besitzen; mit einem Upgrade sind bis zu zehn eigene Workspaces möglich), und Sie können Mitglied in beliebig vielen anderen sein. Der Tarif, seine Limits, Integrationen, API-Schlüssel und die Abrechnung gehören zum Workspace, nicht zu einer Person.

Laden Sie Personen über die Mitgliedereinstellungen des Workspaces per E-Mail ein. Eine Einladung belegt einen Nutzerplatz, bis sie angenommen oder zurückgezogen wird.

| Rolle | Was sie darf |
| --- | --- |
| Inhaber | Alles, einschließlich Inhaber verwalten und den Workspace löschen |
| Admin | Voller Zugriff auf alle Websites, Umsätze, Integrationen, API-Schlüssel, Mitglieder, Einladungen und die Abrechnung |
| Mitglied | Analysen ansehen sowie Website-Einstellungen, Funnels und Freigabelinks auf **zugewiesenen Websites** bearbeiten; kann keine Websites anlegen/löschen, keine Mitglieder einladen, keine Abrechnung verwalten und keine Workspace-Integrationen ändern |
| Betrachter | Lesezugriff auf Analysen für **zugewiesene Websites**; kann keine Einstellungen ändern und keine Mitglieder einladen |

Eine Einladung kann die Rolle Admin, Mitglied oder Betrachter vergeben. Die Rolle des Inhabers wird übergeben, nicht per Einladung vergeben.

### Website-Bereich & Umsatzsichtbarkeit pro Mitglied

Beim Einladen oder Bearbeiten eines **Mitglieds** oder **Betrachters** legen Inhaber und Admins fest:

- **Website-Bereich:** entweder **Alle Websites** (einschließlich künftiger Websites) oder eine explizite Liste zugewiesener Websites.
- **Umsatzsichtbarkeit:** für Nicht-Admins standardmäßig deaktiviert. Ist sie aus, blenden Umsatz-KPIs, Attributionsspalten, Zahlungsbereiche, Exporte, von diesem Mitglied erstellte Freigabelinks sowie MCP-Umsatzantworten automatisch alle Umsatzzahlen aus.

## Websites

Eine Website steht für eine primäre Domain mit folgenden Einstellungen:

- **Domain**, zum Beispiel `example.com`. Besuche auf Subdomains wie `blog.example.com` zählen für dieselbe Website. Ein führendes `www.` wird entfernt, und jede Domain kann pro Workspace einmal hinzugefügt werden.
- **Alias-Domains.** Optionale kommagetrennte Zusatzdomains (wie `old.example.com` oder eine regionale Domain), deren Traffic in dieselbe Website einfließt und denselben Website-Schlüssel teilt. Die automatische Zuordnung für Google Search Console, Cloudflare und GA4 erkennt konfigurierte Alias-Domains ebenfalls.
- **Name**, wie er im Dashboard angezeigt wird.
- **Zeitzone.** Tage in Berichten laufen von Mitternacht bis Mitternacht in dieser Zeitzone. Eine Änderung gilt ab dann; bereits gezählte Tage behalten ihr Datum.
- **Cookielos.** Siehe [Datenschutzoptionen](/de/docs/privacy-options).
- **Öffentliches Dashboard.** Wenn aktiviert, lässt sich das Dashboard der Website ohne Anmeldung lesen (mit eigenen Schaltern für die Bereiche Umsatz, Search Console und Cloudflare).

**Freigabelinks** geben Stakeholdern ohne Konto Lesezugriff auf das Dashboard einer einzelnen Website — **3** im kostenlosen Tarif (Free), **20** ohne Branding in Indie und **100** ohne Branding in Pro. Links unterstützen optionalen Passwortschutz (`#auth=`-Token-Fragment, sodass Geheimnisse niemals in Server-Logs landen), das Ausblenden von Umsätzen sowie rahmenlose `?embed=true`-iFrames.

Jede Website hat zwei Schlüssel:

- Der **Website-Schlüssel** (`s_…`) gehört in das Skript-Tag. Er ist öffentlich.
- Der **geheime Schlüssel** (`a7s_sk_…`) dient der [serverseitigen Erfassung](/de/docs/server-side). Er wird einmal angezeigt. Sie können ihn in den Website-Einstellungen rotieren, woraufhin der alte Schlüssel sofort ungültig wird.

Um das Skript auf Ihrem eigenen Rechner auszuprobieren, legen Sie eine Website mit der Domain `localhost` an und ergänzen Sie `data-debug` am Skript-Tag.

Wenn Sie eine Website löschen, werden alle zugehörigen Statistiken, Funnels und Freigabelinks gelöscht. Dies lässt sich nicht rückgängig machen.

## Dashboard-Workflow & Funnels

Jedes Website-Dashboard bleibt auf einer einzigen schnellen Seite und umfasst:

- **Conversion-Funnels:** Definieren Sie mehrstufige Seitenaufruf- oder Ereignis-Funnels (**1** pro Website im kostenlosen Tarif, **unbegrenzt** in Indie und Pro) mit Absprungraten zwischen den Schritten.
- **Interaktive Diagramme:** Klicken und ziehen Sie über das Haupt-Zeitreihendiagramm, um direkt in einen eigenen Zeitraum zu zoomen, oder vergleichen Sie mit dem vorherigen Zeitraum, demselben **Wochentag** (`compare=dow`) oder dem Vorjahr.
- **Live-Auto-Refresh:** Alle Bereiche des Dashboards aktualisieren sich gemeinsam im Hintergrund: in Echtzeit alle 30 Sekunden, für heute und die letzten 24 Stunden jede Minute, für längere Zeiträume bis heute alle 5 Minuten. Ein abgeschlossener Zeitraum ändert sich nicht mehr und wird deshalb nicht aktualisiert. In der Werkzeugleiste lässt es sich jederzeit pausieren.
- **Tastenkürzel:** Drücken Sie `⌘K` (oder `Ctrl+K`), um zwischen Websites, Zeiträumen und Aktionen zu springen, oder `?` für alle Tastenkürzel.
- **Ask AI:** Klicken Sie in der Dashboard-Symbolleiste auf **Ask AI**, um ein 19-teiliges Live-Markdown-Diagnosepaket (optional mit schreibgeschütztem API-Schlüssel und `curl`-Leitfaden) zum direkten Einfügen in ChatGPT, Claude oder Cursor zu exportieren. Siehe [MCP-Server](/de/docs/mcp).

## Tariflimits

Der kostenlose Tarif (Free) umfasst **5 Websites**, **100.000 menschliche Seitenaufrufe pro Monat** und **1 Nutzerplatz**; **Indie** bietet **15 Websites** und **2 Nutzerplätze**; **Pro** beginnt bei **50 Websites** und **5 Nutzerplätzen** (skalierbar auf unbegrenzte Websites und Nutzerplätze ab 10 Mio.+). Siehe [Tarife und Limits](/de/docs/plans-and-limits). Das Hinzufügen einer Website oder das Einladen weiterer Personen über das Limit hinaus wird abgelehnt, bis der Workspace auf einen höheren Tarif wechselt.
