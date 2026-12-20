---
title: Besucherpfad
description: Öffnen Sie die Sitzungen einer anonymen Person und sehen Sie, wann sie kam, woher, welche Seiten sie las, wo sie ein- und ausstieg und wie lange der Besuch dauerte.
---

Der **Besucherpfad** zeigt jeweils eine anonyme Person: jede ihrer Sitzungen, die Seiten und Ereignisse in ihrer Reihenfolge und die Zahlungen, die ihr zugeordnet sind. Damit prüfen Sie einen einzelnen Besuch hinter einer Zahl, etwa einen Verkauf, einen Abbruch im Funnel oder jemanden, der gerade auf der Website ist.

## So öffnen Sie ihn

Der Besucherpfad öffnet sich von einer Person aus, nicht aus einer Liste. Sie müssen als Mitglied des Workspace angemeldet sein.

- **Echtzeit**: Wählen Sie im Datumsfeld **Echtzeit**. Klicken Sie im Live-Stream unten in der Karte auf eine Zeile mit einer Person. Zeilen von KI-Crawlern und Agenten öffnen keinen Besucherpfad.
- **Umsatz**: Klicken Sie im Umsatzbereich auf das Personensymbol am Ende einer Bestellung, die einer Person zugeordnet ist.
- **Funnels**: Klicken Sie in der Diagnose eines Funnels auf eine der Beispielpersonen, die abgesprungen sind.

Eine Liste aller Besucher oder Sitzungen gibt es nicht.

## Was er zeigt

Oben:

- Land und Stadt, Browser, Betriebssystem und Gerätetyp;
- die Quelle des ersten und des letzten Besuchs;
- die Zahl der Sitzungen, Aufrufe und eigenen Ereignisse und, wenn Sie Umsatz sehen dürfen, den Umsatz dieser Person.

Für jede Sitzung, die neueste zuerst:

- **Beginn**: Datum und Uhrzeit, zu der die Sitzung begann.
- **Dauer**: die Zeit von der ersten bis zur letzten Seite oder zum letzten Ereignis der Sitzung. Lässt sich in der Sitzung nichts messen, etwa bei einer einzigen Seite ohne weiteres Ereignis, steht dort **—**: Wie lange jemand auf der letzten Seite eines Besuchs blieb, wird nicht gemessen. Hat das Tag `data-scroll-depth`, zeigt die Sitzung zusätzlich die aktive Zeit, die diese Seiten gemeldet haben.
- **Einstieg → Ausstieg**: der Pfad der ersten und der letzten aufgerufenen Seite der Sitzung.
- **Verweis**: die Website, von der die Person kam, so wie sie übermittelt wurde. Das Standard-Tag (`a7s-privacy.js`) sendet nur den Ursprung der verweisenden Website, etwa `www.google.com`, nie die Seite darauf. Eine Sitzung ohne Verweis zeigt **—**.
- Die Seiten, eigenen Ereignisse und Zahlungen der Sitzung in ihrer Reihenfolge, jeweils mit Uhrzeit.

Alle Zeiten stehen in der Zeitzone der Website, die oben im Besucherpfad genannt wird. Sie ändern sie in den Einstellungen der Website.

Der Besucherpfad reicht im Free-Tarif 30 Tage zurück, in Indie 365 Tage und in Pro 90 Tage, und listet die letzten 250 Ereignisse der Person in diesem Zeitraum. Hat sie mehr, wird das angezeigt. Ältere Ereignisse fehlen dann, aber Einstiegs- und Ausstiegsseiten, Dauer und Summen gelten weiter für die ganze Sitzung. Wenn Ereignisse gekürzt werden, richtet sich die oben angezeigte erste Quelle nach dem ältesten aufgeführten Ereignis (oder der ältesten Bestellung).

## Was er nicht zeigt

- **Keine IP-Adresse.** A7s speichert die IP-Adressen von Besuchern nicht.
- **Keinen vollständigen User-Agent.** Nur Browser, Betriebssystem und Gerätetyp, die daraus gelesen werden.
- **Keine eigenen Namen, E-Mail-Adressen oder Konto-IDs.** Eine Person ist eine zufällige ID in ihrem Browser, angezeigt als kurzer Code wie `#3F2A1`. Derselbe Browser hat auf zwei Websites voneinander unabhängige IDs. Pfade und Eigenschaften eigener Ereignisse erscheinen so, wie Ihre Website sie sendet; halten Sie personenbezogene Daten daraus fern. Wie Sie Pfade maskieren, steht unter [Datenschutzoptionen](/de/docs/privacy-options).
- **Keine Abfrageparameter.** Seiten werden als Pfade gespeichert.
- **Nicht für Gäste.** Öffentliche Dashboards und geteilte Links zeigen keine Daten zu einzelnen Personen, und der Live-Stream dort öffnet keinen Besucherpfad.

Auf Websites im [Modus ohne Cookies](/de/docs/privacy-options) wechselt die ID jeden Tag, ein Besucherpfad umfasst dann höchstens einen Tag.

## Bots und KI

Der Besucherpfad enthält nur Besuche, die als Menschen gezählt werden. Erkannte Bots und KI-Crawler gehören nicht dazu, so wie sie auch nicht zu **Besucher** und **Aufrufe** gehören.
