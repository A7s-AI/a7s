---
title: Erste Schritte
description: Binden Sie A7s in wenigen Minuten in eine Website ein und sehen Sie Menschen und KI getrennt gezählt.
---

A7s zählt die Besucher Ihrer Website in zwei Gruppen: Menschen im Browser und KI-Systeme, die Ihre Seiten lesen. Es zeigt, welche KI-Assistenten Ihnen Besucher schicken, und, wenn Sie Zahlungen melden, was jede Quelle einbringt.

[Besuche mit vertrauenswürdiger Eingabe ansehen →](/de/docs/traffic-quality)

## 1. Konto anlegen

[Registrieren Sie sich](/de/auth/register) mit Google oder mit einem Code, den wir an Ihre E-Mail-Adresse schicken. Für den kostenlosen Tarif brauchen Sie keine Kreditkarte. Zu Ihrem Konto gehört ein Workspace, der Ihre Websites enthält.

## 2. Website hinzufügen

Fügen Sie im Dashboard eine Website mit ihrer Domain hinzu, zum Beispiel `example.com`. Besuche auf ihren Subdomains zählen für dieselbe Website. Wählen Sie die Zeitzone für Ihre Berichte: Ein Tag beginnt um Mitternacht in dieser Zeitzone.

A7s zeigt dann das Skript-Tag für die Website. Der Wert von `data-site` ist der Website-Schlüssel. Der Schlüssel ist öffentlich: Er steht in Ihren Seiten und sagt A7s nur, zu welcher Website ein Ereignis gehört.

## 3. Skript-Tag einfügen

Setzen Sie das Tag auf jeder Seite der Website in den `<head>`:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

[URL-Datenschutz](/de/docs/privacy-options) · Mit dem Datenschutzskript filtert der Browser URLs vor dem Versand. Ersetzen Sie das bisherige Tag und behalten Sie Einwilligungsregeln und Proxy-Einstellungen bei.

Ersetzen Sie `SITE_KEY` durch Ihren Schlüssel. Wenn Ihr Code `a7s()` aufruft, während Seiten noch laden, setzen Sie den einzeiligen Platzhalter aus [Das Skript-Tag](/de/docs/script) davor. Meist rendert ein gemeinsames Layout oder Template den `<head>` für alle Seiten; dann gehört das Tag einmal dorthin. [Das Skript-Tag](/de/docs/script) erklärt, was es tut, und [Single-Page-Apps](/de/docs/single-page-apps) zeigt, wohin es in gängigen Frameworks gehört.

Sie können diesen Schritt auch einem Coding-Agenten überlassen: [Installation per Agent](/de/docs/install-with-an-agent) enthält einen Prompt für Claude Code, Codex oder Antigravity.

## 4. Prüfen, ob es funktioniert

Deployen Sie die Änderung, öffnen Sie Ihre Website im Browser und dann das Dashboard der Website in A7s. Ihr Besuch ist dort zu sehen.

![A7s-Live-Dashboard mit menschlichen Besuchern, KI-Crawlern, Quellen und Umsatz auf einer Seite](./media/dashboard-overview-en.png)

Kamen vorher Daten an und jetzt nicht mehr, lesen Sie [Warum kommen plötzlich keine Daten mehr an?](/de/docs/script#warum-kommen-plötzlich-keine-daten-mehr-an).

Das Skript sendet nichts von `localhost` und anderen lokalen Adressen; Seiten von einem Entwicklungsserver werden also nicht gezählt. Um es lokal auszuprobieren, legen Sie eine zweite Website mit der Domain `localhost` an und setzen während der Entwicklung `data-debug` in das Tag. Dann sendet es auch von `localhost` und schreibt jedes Ereignis in die Konsole des Browsers:

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. KI sehen, die nie JavaScript ausführt

Das Skript zählt Menschen sowie KI-Agenten, die einen Browser bedienen. KI-Crawler und Assistenten, die eine Seite abrufen, um die Frage eines Menschen zu beantworten, laden meist nur das HTML herunter und führen seine Skripte nie aus; kein Skript kann sie sehen. Ihr Server sieht jede Anfrage. [Serverseitige Erfassung](/de/docs/server-side) zeigt, wie Sie diese Anfragen mit ein paar Zeilen Code melden.

## Nächste Schritte

- [WordPress](/de/docs/wordpress): Das getestete PHP-Snippet schließt angemeldete Nutzer, Vorschauen und Feeds sauber aus und funktioniert mit Seiten-Caching.
- [Besucherpfad](/de/docs/visitor-journey) und [Zahlen vergleichen](/de/docs/comparing-numbers): Einstiegs- und Ausstiegsseiten einzelner Sitzungen prüfen und Abweichungen zu anderen Tools einordnen.
- [SEO & AI Growth Intelligence](/de/docs/seo-and-ai): Asynchrone Live-Lighthouse-Audits mit Core Web Vitals und Copy Fix Prompt nutzen oder die schreibgeschützte [SEO & AI-Demo](/de/share/demo/seo-ai) erkunden.
- [Eigene Ereignisse](/de/docs/custom-events): Registrierungen, Downloads und alles andere, was Sie zählen möchten.
- [Umsatz](/de/docs/revenue): Zahlungen neben der Quelle, die den jeweiligen Käufer gebracht hat.
- [Integrationen](/de/docs/integrations): Google Search Console, Cloudflare, GA4 und Stripe/Creem/Waffo/Dodo Payments verbinden — manuell oder per KI-Agent.
- [Tarife und Limits](/de/docs/plans-and-limits): was auf Ihren Tarif angerechnet wird.
- [Feedback und Support](/de/docs/feedback-and-support): Fehler melden, Funktionen vorschlagen oder diese Dokumentation auf GitHub verbessern.
