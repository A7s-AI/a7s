---
title: Google Analytics 4
description: Ein Prompt, der eine Website von GA4 auf A7s umstellt, einschließlich Ereignissen und Käufen.
---

## 1-Klick-GA4-Verlaufsimport (OAuth oder CSV)

Öffne **Website-Einstellungen → `#ga4-import`**, verbinde Google Analytics 4 per Nur-Lese-OAuth (`analytics.readonly` sowie `openid` und `email` ausschließlich zum Erkennen und Anzeigen des verbundenen Google-Kontos — keine GA4-Schreib- oder Verwaltungsrechte) und importiere bis zu **2 Jahre** Tagesdaten (Seiten, Quellen, Kanäle, Länder, Geräte, Browser, OS & Events) automatisch mit Stichtags-Schutz. Alternativ kannst du GA4-CSV-Exporte direkt unter `#import-history` hochladen (`#`-Kommentare & `YYYYMMDD` werden automatisch erkannt).

GA4 wird mit dem `gtag.js`-Snippet (`googletagmanager.com/gtag/js?id=G-…`) oder über den Google Tag Manager geladen. Ereignisse werden mit `gtag('event', …)` gesendet, Käufe sind das Ereignis `purchase` mit `value`, `currency` und `transaction_id`.

| GA4 | A7s |
| --- | --- |
| das `gtag.js`-Snippet | das A7s-Skript-Tag |
| Seitenaufrufe, automatisch gesendet | Seitenaufrufe, automatisch gesendet, auch in Single-Page-Apps |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID und Nutzereigenschaften | nichts: A7s identifiziert keine Personen |
| Optimierte Analysen (Scrollen, ausgehende Klicks, Downloads) | nichts Automatisches; fügen Sie einen `a7s()`-Aufruf ein, wo Sie einen brauchen |

## Der Prompt

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Stelle die Webanalyse dieses Projekts in zwei Schritten von Google Analytics 4 auf A7s um. Führe jetzt Schritt 1 aus und hör dann auf.

Schritt 1, Parallelbetrieb:
- Füge diese zwei Zeilen in dieser Reihenfolge einmal in den <head> jeder Seite ein, zusätzlich zum vorhandenen GA4-Code:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
  Das Skript zählt Seitenaufrufe selbst, auch Routenwechsel. Füge keine eigenen Aufrufe für Seitenaufrufe hinzu.
- Füge neben jedem Aufruf gtag('event', name, params) einen Aufruf window.a7s?.(name, props) ein, wobei props dieselben Parameter enthält (Strings, Zahlen oder Booleans), höchstens 16. Lass die gtag-Aufrufe stehen.
- Füge neben gtag('event', 'purchase', ...) den Aufruf window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id }) ein.
- Gib keine user_id, E-Mail-Adressen, Namen oder andere personenbezogene Daten an A7s weiter.
- Wenn GA4 über den Google Tag Manager läuft, ändere den Container nicht. Sag mir stattdessen, welche Tags und Trigger ich mir ansehen muss.
- Liste am Ende jedes Ereignis auf, das du übertragen hast, und jedes, bei dem es nicht ging.

Schritt 2, nur wenn ich darum bitte: Entferne gtag.js, die GA4-Mess-ID, jeden gtag()-Aufruf sowie alle GA4-Pakete und -Umgebungsvariablen.
```

## Nach dem Wechsel

Einstellungen, die in der Oberfläche von Google liegen, etwa Schlüsselereignisse, Zielgruppen oder Verknüpfungen mit Google Ads, stehen nicht in Ihrem Code; der Agent kann sie nicht übertragen. Hat der Google Tag Manager nur GA4 ausgeliefert, entfernen Sie in Schritt 2 auch sein Snippet.

## GA4-Verlauf per 1-Klick-OAuth importieren & Auto-Events

Öffne **Einstellungen → Integrationen**, verbinde **Google Analytics 4** per Read-only-OAuth und importiere deinen kompletten Tagesverlauf (automatische Duplikat-Sperre am Umstellungstag). Für erweiterte Messungen unterstützt `a7s-privacy.js` native Attribute: `data-outbound-links`, `data-file-downloads`, `data-scroll-depth` und `data-form-submissions`.
