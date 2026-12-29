---
title: PostHog
description: Ein Prompt, der die Webanalyse einer Website von PostHog auf A7s umstellt.
---

PostHog wird mit `posthog-js` oder seinem Snippet geladen und mit `posthog.init('phc_…', { … })` gestartet. Es zeichnet Seitenaufrufe auf und mit Autocapture auch Klicks und Formularänderungen; Ihre eigenen Ereignisse laufen über `posthog.capture(name, properties)`.

PostHog bietet außerdem Produktanalyse, Session Replay, Feature Flags und Experimente, die A7s nicht bietet. Wenn Sie davon etwas nutzen, behalten Sie PostHog dafür und stellen Sie nur die Webanalyse um: Seitenaufrufe, Quellen und Ihre wichtigsten Ereignisse.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | das A7s-Skript-Tag |
| `$pageview`, automatisch erfasst | Seitenaufrufe, automatisch gesendet, auch in Single-Page-Apps |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| Autocapture von Klicks und Eingaben | nichts Automatisches; fügen Sie einen `a7s()`-Aufruf ein, wo Sie einen brauchen |
| `posthog.identify(…)`, Gruppen, Personeneigenschaften | nichts: A7s identifiziert keine Personen |
| `capture()` aus einer Server-Bibliothek | keine Entsprechung auf dem Server: Senden Sie das Ereignis von der Seite, die die Person danach sieht |
| ein Kauf-Ereignis mit Betrag | `a7s('revenue', { amount, currency, orderId })` |

## Der Prompt

```text
Mein A7s-Website-Schlüssel ist SITE_KEY. Füge A7s in diesem Projekt für die Webanalyse neben PostHog hinzu. Führe jetzt Schritt 1 aus und hör dann auf.

Schritt 1, Parallelbetrieb:
- Füge diese zwei Zeilen in dieser Reihenfolge einmal in den <head> jeder Seite ein:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Füge diesem Tag kein integrity-Attribut hinzu. Das Skript wird aktualisiert, und Browser würden es dann nicht mehr laden.
  Das Skript zählt Seitenaufrufe selbst, auch Routenwechsel. Füge keine eigenen Aufrufe für Seitenaufrufe hinzu.
- Füge neben jedem browserseitigen Aufruf posthog.capture(name, properties) für ein wichtiges Ereignis (Registrierung, Kauf, Upgrade und Ähnliches) einen Aufruf window.a7s?.(name, props) mit bis zu 16 seiner Eigenschaften (Strings, Zahlen oder Booleans) ein. Überspringe Ereignisse, die nur der Produktanalyse dienen, und lass jeden PostHog-Aufruf stehen.
- Füge für Käufe window.a7s?.('revenue', { amount, currency, orderId }) mit dem echten Betrag in Währungseinheiten und der Bestell-ID ein.
- Gib keine Daten aus identify(), keine Personeneigenschaften, E-Mail-Adressen oder Namen an A7s weiter.
- Liste am Ende jedes Ereignis auf, das du übertragen hast, und jedes, das du übersprungen hast.

Schritt 2, nur wenn ich darum bitte: Entferne die Erfassung von Seitenaufrufen in PostHog (capture_pageview), wenn ich PostHog für andere Zwecke behalte, oder entferne PostHog vollständig, wenn nicht.
```
