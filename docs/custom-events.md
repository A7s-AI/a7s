---
title: Custom events
description: Count sign-ups, downloads and other actions with a7s().
---

Page views are counted on their own. Anything else you want counted, you name and send:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Send the event where the action succeeds: after the sign-up was accepted, not when the button was pressed. Calls made before the script has loaded need the stub from [The script tag](/docs/script).

## Names and properties

- A name has at most 64 characters; a longer one is cut. Use the same name for the same action everywhere, and keep it: a renamed event starts a new count.
- `pageview` and `revenue` are taken. Payments go through [Revenue](/docs/revenue).
- An event can carry up to 16 properties. Values may be strings, numbers or booleans; they are sent as text of up to 256 characters, and other values are left out.
- Never put personal data in a name or a property: no names, email addresses, phone numbers or account ids. A7s does not need them, and the [terms](/terms) do not allow them.

Events are counted per name, for people and AI separately, and every report can be filtered by event.

## Examples

A button in React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

A form that reports success only after the server accepted it:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Billing

Custom events do not count toward your plan. In each calendar month (UTC) a workspace can record up to ten times its monthly page view quota in custom events. Beyond that, A7s stores no more custom events until the next month begins or a larger plan raises the limit; page views and payments are still recorded. See [Plans and limits](/docs/plans-and-limits).
