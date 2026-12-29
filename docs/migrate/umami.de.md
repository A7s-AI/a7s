---
title: Umami
description: Ein Prompt, der eine Website von Umami auf A7s umstellt, einschließlich Ereignissen und Umsatz.
---

## Umami-Verlaufsimport (Roh-Event-CSV automatisch in 8 Tabellen oder Summen-CSV)

Lade unter **Website-Einstellungen → `#import-history`** deine Umami-`website_event`-CSV (`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`) direkt hoch — A7s aggregiert sie automatisch im Browser in bis zu **8 Tages-Tabellen** mit Stichtags-Schutz und zeilenweiser Nur-Anfügen-Deduplizierung. Auch Tages-Summen-CSVs werden direkt erkannt.

Umami wird mit einem Skript von Umami Cloud oder von Ihrem eigenen Server geladen, mit einem Attribut `data-website-id`. Ereignisse werden mit `umami.track('name', data)` gesendet oder über `data-umami-event`-Attribute an Links und Schaltflächen. Umsatz ist ein Ereignis mit `revenue` und `currency` in seinen Daten.

| Umami | A7s |
| --- | --- |
| das Umami-Skript | das A7s-Skript-Tag |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` mit `data-umami-event-plan="pro"` | ein Klick-Handler, der `a7s('signup', { plan: 'pro' })` aufruft |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, mit Ihrer Bestell-ID |
| `umami.identify(…)` | nichts: A7s identifiziert keine Personen |

Umami speichert nichts im Browser. A7s speichert standardmäßig eine zufällige ID; wenn Sie diese Eigenschaft beibehalten möchten, verwenden Sie den [cookielosen Modus](/de/docs/privacy-options).

## Der Prompt

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Stelle die Webanalyse dieses Projekts in zwei Schritten von Umami auf A7s um. Führe jetzt Schritt 1 aus und hör dann auf.

Schritt 1, Parallelbetrieb:
- Füge diese zwei Zeilen in dieser Reihenfolge einmal in den <head> jeder Seite ein, zusätzlich zum Umami-Skript:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
  Das Skript zählt Seitenaufrufe selbst, auch Routenwechsel. Füge keine eigenen Aufrufe für Seitenaufrufe hinzu.
- Füge neben jedem Aufruf umami.track(name, data) einen Aufruf window.a7s?.(name, data) mit denselben Daten (Strings, Zahlen oder Booleans) ein, höchstens 16. Lass die Umami-Aufrufe stehen.
- Füge für Elemente mit data-umami-event-Attributen einen Klick-Handler hinzu, der window.a7s?.(name, props) aufruft und props aus den data-umami-event-*-Attributen nimmt.
- Wo Umami revenue und currency erhält, füge window.a7s?.('revenue', { amount, currency, orderId }) ein und verwende die Bestell-ID, die der umgebende Code kennt. Gibt es keine, sag es mir, statt eine zu erfinden.
- Gib keine Daten aus umami.identify(), keine E-Mail-Adressen und keine Namen an A7s weiter.
- Liste am Ende jedes Ereignis auf, das du übertragen hast, und jedes, bei dem es nicht ging.

Schritt 2, nur wenn ich darum bitte: Entferne das Umami-Skript, jeden umami.*-Aufruf und jedes data-umami-*-Attribut sowie alle zugehörigen Umgebungsvariablen.
```
