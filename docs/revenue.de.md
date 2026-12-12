---
title: Umsatz
description: Zahlungen aus dem Browser oder von Ihrem Server melden und sehen, was jede Quelle einbringt.
---

Wenn Sie eine Zahlung melden, ordnet A7s sie dem Besucher zu, der bezahlt hat, und damit der Quelle, die ihn gebracht hat: einer Suchmaschine, einem KI-Assistenten, einem Newsletter, einem Link auf einer anderen Website. Berichte zeigen dann den Umsatz neben den Besuchern.

Wählen Sie pro Zahlung einen Meldeweg. Nutzen Sie einen nativen Zahlungsdienst, wenn möglich. Andernfalls melden Sie bestätigte Zahlungen, Verlängerungen und Erstattungen per Webhook. Nur ohne Backend melden Sie den Kauf einmal auf der Bestätigungsseite im Browser. Sobald Serverzahlungen eingehen, ignoriert A7s Zahlungen aus dem Browser.

## Aus dem Browser

Auf der Seite, die die Zahlung bestätigt, einmal pro Bestellung:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Eigenschaft | Bedeutung |
| --- | --- |
| `amount` | Der gezahlte Betrag in Einheiten der Währung: `19.99`, nicht `1999`. |
| `currency` | Der dreistellige Code nach ISO 4217, in Groß- oder Kleinbuchstaben: `EUR`, `usd`, `CNY`. |
| `orderId` | Ihre ID für die Bestellung. Optional, aber senden Sie sie mit: Eine neu geladene Danke-Seite zählt dann einmal, ebenso eine Bestellung, die Ihr Server zusätzlich meldet. |

Senden Sie den Aufruf erst, wenn die Zahlung erfolgreich war. Ein Aufruf ohne gültigen Betrag und gültige Währung wird nicht gesendet; mit [`data-debug`](/de/docs/script) sagt die Konsole des Browsers, warum. Zahlungen aus einem automatisierten Browser, der kein KI-Agent ist, etwa aus einem Test Ihres Checkouts, werden nicht gezählt.

## Von Ihrem Server

Zahlungen, die ein Webhook bestätigt, Verlängerungen und Rückerstattungen gehen an denselben Endpunkt wie die [serverseitige Erfassung](/de/docs/server-side), mit dem geheimen Schlüssel der Website:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Feld | Bedeutung |
| --- | --- |
| `kind` | `payment`, `renewal` oder `refund`. Pflichtfeld. |
| `order_id` | Ihre ID für die Bestellung oder Rechnung, bis zu 256 Zeichen. Pflichtfeld. |
| `amount` | In Einheiten der Währung. Eine Rückerstattung darf mit beiden Vorzeichen gesendet werden. Pflichtfeld. |
| `currency` | Der dreistellige Code nach ISO 4217. Pflichtfeld. |
| `visitor` | Die Besucher-ID des Käufers aus dem Browser, siehe unten. |
| `t` | Wann es geschah, in Unix-Sekunden; ohne Angabe gilt jetzt. Höchstens 7 Tage alt. |
| `ip`, `ua` | Auf einer cookielosen Website statt `visitor`: IP-Adresse und User-Agent des Käufers. |

Wenn Sie dieselbe Kombination aus `kind` und `order_id` erneut melden, ändert sich nichts. Ein Webhook, der zweimal eintrifft, richtet also keinen Schaden an, und eine Rückerstattung steht neben ihrer Zahlung. Zahlungen können sich eine Anfrage mit [Crawler-Ereignissen](/de/docs/server-side) teilen. A7s antwortet mit `202` und dem, was es behalten hat, zum Beispiel `{"accepted": 1, "dropped": 0}`.

### Die Besucher-ID durch den Checkout reichen

Lesen Sie die Besucher-ID zu Beginn des Checkouts einmal im Browser aus. Ergänzen Sie die vorhandenen Zahlungsmetadaten um die zurückgegebenen Felder und setzen Sie den Checkout sofort fort.

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

**Warten Sie beim Checkout nie auf A7s.** Ohne Cookies liefert das Skript `null`. Wird es blockiert, liefert der Platzhalter `undefined` und der Callback wird unter Umständen nie ausgeführt. Lassen Sie `a7s_visitor_id` ohne gültige ID weg. Auch im eigenen Webhook senden Sie `visitor` nur mit gültiger ID.

Eine [cookielose Website](/de/docs/privacy-options) hat keine Besucher-ID. Senden Sie stattdessen `ip` und `ua` des Käufers, erfasst beim Start des Checkouts; A7s findet dann den Besuch, allerdings nur am selben Tag (UTC).

## Wie Zahlungen zugeordnet werden

Eine Zahlung wird dem Erstkontakt des Besuchers zugeordnet, also der Quelle und der Seite, über die er zuerst kam, und dem Besuch, in dem die Zahlung stattfand. Der Erstkontakt wird 90 Tage aufbewahrt und nach jeder Zahlung 400 Tage, damit Verlängerungen ihn noch finden. A7s bewahrt Erstkontakte erst auf, sobald eine Website ihre erste Zahlung hatte; vorher wird eine Zahlung dem Besuch zugeordnet, in dem sie stattfand. Eine Website behält Erstkontakte für bis zu 5.000 neue Besucher pro Tag und für bis zu 50.000, sobald Ihr Server Zahlungen meldet; die Zahlung eines Besuchers jenseits dieser Grenze wird dem Besuch zugeordnet, in dem sie stattfand.

Eine Zahlung von Ihrem Server ohne Besucher-ID (oder, auf einer cookielosen Website, ohne `ip` und `ua`) zählt in den Summen, wird aber keiner Quelle zugeordnet.

## Währungen

Jede Währung nach ISO 4217 wird angenommen. Berichte zeigen US-Dollar, umgerechnet zum Referenzkurs der Europäischen Zentralbank am Tag der Zahlung. Eine Währung, für die die Bank keinen Kurs veröffentlicht, wird gespeichert, hat aber keinen Dollarwert und fehlt in Dollarsummen.

## Was Sie nicht senden sollten

Verwenden Sie keine E-Mail-Adresse und keine Kunden-ID als Bestell-ID, und senden Sie nie Kartendaten, Namen oder Adressen.

## Native Zahlungs-Konnektoren (Stripe, Creem, Waffo, Dodo Payments)

Unter **Website-Einstellungen → Zahlungen** lassen sich **Stripe**, **Creem**, **Waffo Pancake** und **Dodo Payments** ohne eigenen Webhook-Code verbinden — inklusive automatischer Webhook-Registrierung, **365-Tage-Backfill** und Live Delivery Inspector. Details unter [Integrationen](/de/docs/integrations).
