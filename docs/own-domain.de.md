---
title: A7s über Ihre eigene Domain laden
description: Skript und Ereignisse laufen über eine eigene Adresse, mit einem DNS-Eintrag und ohne Server.
---

Manche Netze erreichen `a7s.ai` nicht. Besucher dort öffnen Ihre Website, aber A7s erfährt nichts davon. Mit einer eigenen Adresse wie `s.example.com` laufen Skript und Ereignisse über Ihre Domain. So kann jeder gezählt werden, der Ihre Website öffnen kann. A7s betreibt die Adresse samt Zertifikat. Sie legen einen DNS-Eintrag an.

## Eigene Domain oder Proxy

|  | Eigene Domain (diese Seite) | [Eigener Proxy](/de/docs/script) |
| --- | --- | --- |
| Was Sie einrichten | Einen CNAME-Eintrag | Eine Weiterleitung auf Server, Worker oder Framework und ein Token |
| Adresse | Eine Subdomain wie `s.example.com` | Pfade auf Ihrer Website wie `example.com/js/…` |
| Wer es betreibt | A7s | Sie |
| Passend, wenn | es ohne Pflege laufen soll. Das gilt für die meisten Websites | Sie keine DNS-Einträge anlegen können oder Anfragen auf demselben Hostnamen bleiben müssen |

Eines von beiden genügt. Laufen Ihre Ereignisse bereits über einen Proxy, lassen Sie ihn, wie er ist.

## Einrichten

1. Öffnen Sie **Einstellungen → A7s über Ihre eigene Domain laden**. Eingetragen ist `s.` mit Ihrer Domain. Verwenden Sie den Namen schon, ändern Sie den ersten Teil.
2. Wählen Sie **Einrichten** und übertragen Sie den angezeigten Eintrag zu Ihrem DNS-Anbieter.
3. Lassen Sie die Seite offen oder kommen Sie später wieder. Sie prüft selbst, besorgt das Zertifikat und meldet, wenn die Adresse bereit ist. Das dauert meist wenige Minuten, sobald der Eintrag sichtbar ist.
4. Ersetzen Sie das Skript-Tag auf Ihrer Website durch das neue.

## Den DNS-Eintrag anlegen

Der Eintrag ist überall gleich: Typ `CNAME`, Name `s`, Wert `cname.a7s.ai`. Nur die Feldnamen unterscheiden sich.

| Anbieter | Ort | Feld für den Namen | Feld für den Wert |
| --- | --- | --- | --- |
| Cloudflare | DNS → Einträge → Eintrag hinzufügen | Name: `s` | Ziel: `cname.a7s.ai`, Proxy-Status **mit Proxy** (orange Wolke) |
| GoDaddy | Domain → DNS → Neuen Eintrag hinzufügen | Name: `s` | Wert: `cname.a7s.ai` |
| Namecheap | Domain List → Manage → Advanced DNS | Host: `s` | Target: `cname.a7s.ai` |
| Amazon Route 53 | Gehostete Zonen → Datensatz erstellen | Datensatzname: `s` | Wert: `cname.a7s.ai` |
| IONOS, Strato und andere | DNS-Einstellungen der Domain | Hostname oder Präfix: `s` | Ziel: `cname.a7s.ai` |

Tragen Sie als Namen nur `s` ein, nicht die ganze Adresse. Die meisten Anbieter ergänzen Ihre Domain selbst. Der Name darf keinen anderen Eintrag haben. Ist `s` vergeben, wählen Sie in A7s einen anderen ersten Teil.

## Das Tag ersetzen

Ist die Adresse bereit, zeigen **Einstellungen** und **Installation**, die Prompts für Coding-Agenten und der MCP-Server das Tag mit Ihrer Adresse:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://s.example.com/js/a7s-privacy.js" onerror="…"></script>
```

**Fügen Sie diesem Tag kein `integrity`-Attribut hinzu.** Damit vergleicht der Browser die Datei mit einer festen Prüfsumme. Nach unserem nächsten Update würde er das Skript ablehnen, und es kämen keine Daten mehr an.

Kopieren Sie das Tag aus den Einstellungen, denn der Teil `onerror` ist länger als hier gezeigt. Antwortet Ihre Adresse nicht, lädt er das Skript stattdessen von `a7s.ai`. Ein Besuch zählt trotzdem nur einmal. Das alte Tag funktioniert weiter, Sie können sich also Zeit lassen und verlieren keine Daten. Im [WordPress-Snippet](/de/docs/wordpress) ersetzen Sie `https://a7s.ai` in der Skriptadresse durch Ihre Adresse. Sendet Ihre Website eine Content-Security-Policy, erlauben Sie die Adresse in `script-src` und `connect-src`.

Lassen Sie in JSX (React, Next.js) das Attribut `onerror` weg. Es lädt das Skript nur dann von `a7s.ai`, wenn die eigene Adresse der Website nicht antwortet.

## Wenn etwas nicht stimmt

| Die Einstellungen melden | Was zu tun ist |
| --- | --- |
| Der DNS-Eintrag ist noch nicht zu sehen | Vergleichen Sie Typ, Name und Wert. Bei manchen Anbietern dauert es Stunden. |
| Ihre Domain lässt das Zertifikat nicht zu | CAA-Einträge legen fest, wer Zertifikate ausstellen darf. Legen Sie für jeden dieser Werte einen mit dem Tag `issue` an oder löschen Sie die CAA-Einträge: `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, `ssl.com`. |
| Der Schutz Ihrer Domain blockiert Besucher | Schalten Sie bei Cloudflare den Modus Under Attack aus oder legen Sie für die Adresse eine Konfigurationsregel mit der Sicherheitsstufe **Essentially Off** an. Prüfen Sie auch Firewall-, Bot- und Rate-Limit-Regeln. |
| Etwas anderes antwortet | Der Name zeigt noch auf einen anderen Server. Ersetzen Sie den Eintrag oder wählen Sie einen anderen Namen. |

## Entfernen

1. Ändern Sie Ihre Adresse im Tag Ihrer Website zurück auf `a7s.ai` und veröffentlichen Sie die Änderung.
2. Wählen Sie in den Einstellungen **Adresse entfernen** und bestätigen Sie. Seiten, die noch von dort laden, senden keine Daten mehr.
3. Löschen Sie den DNS-Eintrag.

## Gut zu wissen

- Die Adresse muss eine Subdomain der eigenen Domain der Website sein. Die Domain selbst, `www` und Adressen, die Ihre Website verwendet, werden abgelehnt, weil der Eintrag die Website lahmlegen würde.
- Websites eines Workspace mit derselben Domain können sich eine Adresse teilen, verschiedene Workspaces nicht.
- Eine Adresse ohne DNS-Eintrag wird nach 7 Tagen entfernt. Sie können sie neu einrichten.
- A7s prüft die Adresse laufend. Fällt sie aus, sagen es Dashboard und Einstellungen, und neue Installationscodes verwenden so lange `a7s.ai`.
- Content-Blocker können auch nach Pfaden blockieren. Hier geht es um Netze, die `a7s.ai` nicht erreichen.
