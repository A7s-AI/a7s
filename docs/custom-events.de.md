---
title: Eigene Ereignisse
description: Registrierungen, Downloads und andere Aktionen mit a7s() zählen.
---

Seitenaufrufe werden von selbst gezählt. Alles andere, was Sie zählen möchten, benennen und senden Sie selbst:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Senden Sie das Ereignis dort, wo die Aktion gelingt: nachdem die Registrierung angenommen wurde, nicht beim Klick auf die Schaltfläche. Aufrufe, bevor das Skript geladen ist, brauchen den Platzhalter aus [Das Skript-Tag](/de/docs/script).

## Namen und Eigenschaften

- Ein Name hat höchstens 64 Zeichen; ein längerer wird gekürzt. Verwenden Sie für dieselbe Aktion überall denselben Namen und behalten Sie ihn bei: Ein umbenanntes Ereignis beginnt eine neue Zählung.
- `pageview` und `revenue` sind vergeben. Zahlungen laufen über [Umsatz](/de/docs/revenue).
- Ein Ereignis kann bis zu 16 Eigenschaften tragen. Werte dürfen Strings, Zahlen oder Booleans sein; sie werden als Text mit bis zu 256 Zeichen gesendet, andere Werte werden weggelassen.
- Schreiben Sie nie personenbezogene Daten in einen Namen oder eine Eigenschaft: keine Namen, E-Mail-Adressen, Telefonnummern oder Konto-IDs. A7s braucht sie nicht, und die [Nutzungsbedingungen](/de/terms) erlauben sie nicht.

Ereignisse werden pro Name gezählt, für Menschen und KI getrennt, und jeder Bericht lässt sich nach Ereignis filtern.

## Beispiele

Eine Schaltfläche in React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Ein Formular, das den Erfolg erst meldet, nachdem der Server es angenommen hat:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Abrechnung

Eigene Ereignisse werden nicht auf Ihren Tarif angerechnet. In jedem Kalendermonat (UTC) kann ein Workspace bis zum Zehnfachen seines monatlichen Kontingents an Seitenaufrufen als eigene Ereignisse erfassen. Darüber hinaus speichert A7s keine weiteren eigenen Ereignisse, bis der nächste Monat beginnt oder ein größerer Tarif die Grenze anhebt; Seitenaufrufe und Zahlungen werden weiter erfasst. Siehe [Tarife und Limits](/de/docs/plans-and-limits).
