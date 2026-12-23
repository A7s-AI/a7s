---
title: Vergleich mit anderen Tools
description: Warum A7s, Plausible, Jetpack Stats, WP Statistics und Google Analytics für dieselbe Website unterschiedliche Zahlen zeigen und wie Sie prüfen, woher ein Unterschied kommt.
---

Zwei Analyse-Tools auf derselben Website stimmen selten überein. Jedes legt anders fest, was als Besuch zählt, wessen Besuche es weglässt, was ein Besucher ist und zu welchem Tag ein Ereignis gehört. Diese Seite nennt die Unterschiede, die wir zwischen A7s und Plausible, Google Analytics sowie Tools kennen, die oft daneben auf WordPress-Websites laufen, und wie Sie prüfen, welche bei Ihnen zutreffen.

## Was A7s zählt

- **Besucher** und **Aufrufe** zählen nur Besuche, die A7s als Menschen einstuft. Erkannte Bots und KI-Crawler sind nicht enthalten. Das Dashboard öffnet die Ansicht **Menschen**; die Ansicht **Alle** fügt KI-Besuche hinzu.
- Eine Zahl der **Ereignisse** (zum Beispiel `metric=events` in der [API](/de/docs/api)) kann höher sein als die Aufrufe: Sie enthält auch eigene Ereignisse und die Engagement-Signale, die das Tag mit `data-scroll-depth` sendet.

Vergleichen Sie Aufrufe mit Aufrufen und achten Sie darauf, die Ansicht Menschen zu nutzen.

## Ihre eigenen Besuche und die Ihres Teams

Das ist auf WordPress-Websites die häufigste Ursache. **A7s weiß nicht, ob jemand in WordPress angemeldet ist.** Wenn Sie oder Ihr Team die Website angemeldet besuchen oder eine Beitragsvorschau öffnen, zählt A7s diese Aufrufe wie alle anderen.

A7s hat außerdem keine Website-Einstellung, um IP-Adressen oder angemeldete Nutzer auszuschließen: A7s speichert keine Besucher-IP-Adressen und kennt den Anmeldestatus Ihrer Website nicht.

WordPress-Statistik-Plugins lassen sie in der Standardeinstellung meist weg:

- **Jetpack Stats** zählt angemeldete Nutzer nicht, solange Sie keine Rollen zum Zählen auswählen, und zählt keine Beitragsvorschauen.
- **WP Statistics** zählt keine Administratoren, nicht die Anmeldeseite und keine Feeds.

So halten Sie Ihre eigenen Besuche aus A7s heraus:

- **Einen Browser ignorieren.** Öffnen Sie Ihre Website, dann die Konsole des Browsers, und führen Sie `localStorage.setItem('a7s_ignore', 'true')` aus. Dieser Browser sendet danach nichts mehr für die Website. Wiederholen Sie das in jedem Browser und auf jedem Gerät. Siehe [Ihre eigenen Besuche](/de/docs/script).
- **Unter WordPress das getestete Snippet nutzen.** Die [WordPress-Anleitung](/de/docs/wordpress) enthält ein Snippet zum Kopieren, das das A7s-Tag nur für nicht angemeldete Besucher ausgibt und Vorschauen und Feeds auslässt. Sie erklärt, wohin es gehört, warum Sie das vorher eingefügte Tag entfernen sollten und wie es mit Seiten-Caching zusammenspielt.
- **Ereignisse im Browser verwerfen.** Das Standard-Tag (`a7s-privacy.js`) kann vor jedem Ereignis eine eigene Funktion aufrufen, festgelegt mit `data-before-send` ([Datenschutzoptionen](/de/docs/privacy-options)). Gibt sie `null` zurück, wird das Ereignis verworfen. Die Funktion muss für jede Person vorhanden sein: Fehlt sie, sendet das Tag gar nichts. Definieren Sie sie auf jeder Seite so, dass sie für Besucher das Ereignis und für angemeldete Personen `null` zurückgibt.

A7s ignoriert außerdem Seiten auf `localhost` und `127.0.0.1` sowie vom Datenträger geöffnete Dateien und verwirft Ereignisse für Hostnamen, die weder die Domain der Website, eine ihrer Subdomains noch einer ihrer Aliase sind. `a7s_ignore` gilt nur für eine Adresse: Setzen Sie es getrennt auf `www`, auf einer Staging-Subdomain und auf jeder anderen Adresse, die Sie besuchen.

## Was das andere Tool verpassen kann

Manche Besuche erreichen A7s, aber nie das andere Tool:

- **Inhaltsblocker.** Die Filterliste EasyPrivacy, die viele Inhaltsblocker nutzen, blockiert die Anfragen von Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) und die Meldepfade von WP Statistics. Zum Zeitpunkt dieses Textes blockiert sie A7s nicht. Besucher mit einem solchen Blocker zählt nur A7s.
- **Tabs im Hintergrund.** Das Skript von Jetpack Stats wartet, bis ein Tab sichtbar ist, bevor es einen Aufruf meldet. A7s meldet einen Aufruf, sobald die Seite lädt, auch in einem im Hintergrund geöffneten Tab. Es wartet nur, solange eine Seite vorab gerendert und noch nicht angezeigt wird.
- **Single-Page-Apps.** A7s zählt einen Aufruf, wenn sich der Pfad über den Browserverlauf ändert (`pushState`, `replaceState`, zurück und vor). Ein Tool, das nur vollständige Seitenladevorgänge zählt, zählt weniger.
- **Einwilligung.** Manche Tools warten mit dem Zählen auf eine Einwilligung aus einem Cookie-Banner oder der WP Consent API. A7s hat keinen eigenen Einwilligungsschritt. Fragt Ihre Website nach Einwilligung, entscheiden Sie, ob A7s davor oder danach lädt.

## Ein Besucher bedeutet in jedem Tool etwas anderes

- **A7s** erkennt wiederkehrende Personen an einer zufälligen ID im lokalen Speicher des Browsers. Sie bleibt, bis die Person sie löscht. Im [Modus ohne Cookies](/de/docs/privacy-options) wechselt die ID jeden Tag.
- **WP Statistics** erkennt eine Person standardmäßig an einem Hash aus dem lokalen Datum der Website, der IP-Adresse (zur Anonymisierung gekürzt) und dem User-Agent. Dieselbe Person an einem anderen Tag ist ein anderer Besucher, und Menschen mit derselben gekürzten Adresse und demselben Browser können als einer zählen.
- **Jetpack Stats** veröffentlicht nicht, wie es Besucher erkennt.

Für einen Zeitraum von mehreren Tagen zählt A7s jede Person einmal im ganzen Zeitraum, solange der Browser seine ID behält. Im Modus ohne Cookies wechselt die ID täglich, und importierte Tageswerte zählen Besucher pro Tag. Ein Tool, das Besucher pro Tag erkennt, kann jemanden, der an drei Tagen kam, dreimal zählen.

Darum **lassen sich Besucherzahlen zwischen diesen Tools nicht direkt vergleichen, Aufrufe schon.**

## Datum, Zeitzone und junge Websites

- A7s ordnet jedes Ereignis einem Tag in der **Zeitzone der Website** zu (Einstellungen der Website). WordPress-Plugins nutzen die in WordPress eingestellte Zeitzone. Weichen beide ab oder unterscheiden sich die Zeiträume, verschieben sich die Tageswerte.
- Auf einer Website, die ein oder zwei Tage alt ist, enthalten **Letzte 7 Tage** und **Letzte 30 Tage** dieselben Daten, und wenige Besuche verändern jeden Prozentwert. Warten Sie drei bis sieben volle Tage in der Zeitzone der Website, bevor Sie vergleichen.
- Manche Tools zeigen neue Daten verzögert. Jetpack weist in seiner Dokumentation darauf hin, dass seine Statistiken nicht sofort aktualisiert werden; die Zahlen des laufenden Tages können dort eine Zeit lang niedriger sein.

## Plausible

Plausible und A7s erkennen Besucher auf unterschiedliche Weise, deshalb beantworten ihre Besucherzahlen verschiedene Fragen. Schon an einem einzelnen Tag kann der Unterschied leicht über 10 % liegen, und meist wächst er mit der Zahl der betrachteten Tage.

- **Wie ein Besucher erkannt wird.** Plausible nutzt [einen Hash aus einem täglichen Salt, der Domain der Website, der IP-Adresse und dem User-Agent](https://plausible.io/data-policy). Das Salt wird alle 24 Stunden ersetzt und gelöscht. A7s nutzt die oben beschriebene zufällige ID und zählt jeden Browser im ganzen Zeitraum einmal.
- **Warum Plausible mehr Besucher zeigen kann.** Wer im Lauf des Tages das Netzwerk wechselt, zum Beispiel vom WLAN zu mobilen Daten, zählt erneut. Das gilt auch für Personen, die [an einem anderen Tag wiederkommen](https://plausible.io/docs/metrics-definitions): Über 7 oder 30 Tage zählt jemand, der täglich kommt, einmal pro Tag.
- **Warum Plausible weniger zeigen kann.** Mehrere Personen mit derselben IP-Adresse und derselben Browserversion zählen als eine.
- **Inhaltsblocker.** EasyPrivacy und die Tracking-Schutz-Liste von AdGuard blockieren Drittanbieter-Anfragen an `plausible.io`. Besucher mit einem solchen Blocker zählt unter Umständen nur A7s. Ein selbst gehostetes Plausible unter Ihrer eigenen Domain fällt nicht unter diese Regel, beide Listen enthalten aber auch Regeln für einige andere Adressen, darunter viele, die mit `plausible.` beginnen.
- **Bots.** Jedes Tool erkennt Bots auf eigene Weise. Ein selbst gehostetes Plausible kennt nur die Crawler, die in der installierten Version aufgeführt sind; eine ältere Version kann neuere Crawler daher als Besucher zählen.

Vergleichen Sie **Aufrufe mit Aufrufen** und eigene Ereignisse danach, wie oft jeder Name erfasst wurde. Auch Besuche, Absprungrate und Besuchsdauer hängen davon ab, wie ein Besucher erkannt wird, und müssen nicht übereinstimmen. Im [Modus ohne Cookies](/de/docs/privacy-options) wechselt die ID von A7s jeden Tag, was der Zählweise von Plausible näher kommt.

## Google Analytics

Dieselben Fragen gelten für Google Analytics: Wartet es auf eine Einwilligung, blockieren Inhaltsblocker es bei Ihrem Publikum, welche Zeitzone nutzt die Property, und vergleichen Sie seine Aufrufe mit den Aufrufen in A7s? GA4 hat außerdem eigene Definitionen für Nutzer und Sitzungen.

## Selbst prüfen

1. Wählen Sie **einen vollen, abgeschlossenen Tag** und stellen Sie A7s und das andere Tool auf **dieselbe Zeitzone und dieselben Daten**.
2. Vergleichen Sie **Aufrufe mit Aufrufen** in der A7s-Ansicht **Menschen**. Lassen Sie Besucherzahlen beiseite.
3. Notieren Sie, welche Ihrer Browser in WordPress angemeldet sind und ob das andere Tool angemeldete Nutzer oder Administratoren auslässt.
4. Öffnen Sie ein **privates Fenster** ohne Inhaltsblocker und ohne Anmeldung. Besuchen Sie drei Seiten. Prüfen Sie, wie viele Aufrufe jedes Tool erfasst, in A7s unter **Echtzeit** — klicken Sie im Live-Stream auf den Besuch, um seinen [Besucherpfad](/de/docs/visitor-journey) zu öffnen und Einstiegsseite, Ausstiegsseite sowie Dauer zu prüfen.
5. Wiederholen Sie das mit eingeschaltetem Inhaltsblocker und mit einem im Hintergrund geöffneten Tab.
6. Wenn der Unterschied wie eine Spitze bei einseitigen Direktzugriffen oder mutmaßlicher Automatisierung aussieht, prüfen Sie [Traffic-Qualität](/de/docs/traffic-quality), um Besuche mit vertrauenswürdiger Eingabe von verdächtigem Direct-Traffic zu trennen.
7. Wenn Sie uns zu einem Unterschied fragen, nennen Sie das Tool, die Kennzahl, Daten und Zeitzone und die Ausschlusseinstellungen des anderen Tools. Schreiben Sie an [support@a7s.ai](mailto:support@a7s.ai).
