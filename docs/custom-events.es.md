---
title: Eventos personalizados
description: Cuenta registros, descargas y otras acciones con a7s().
---

Las páginas vistas se cuentan solas. Cualquier otra cosa que quieras contar, le pones un nombre y la envías:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Envía el evento donde la acción se completa: después de que se haya aceptado el registro, no al hacer clic en el botón. Las llamadas que se hacen antes de que se cargue el script necesitan el código auxiliar de [La etiqueta de script](/es/docs/script).

## Nombres y propiedades

- Un nombre tiene como máximo 64 caracteres; si es más largo, se corta. Usa el mismo nombre para la misma acción en todas partes y no lo cambies: un evento con otro nombre empieza un recuento nuevo.
- `pageview` y `revenue` están reservados. Los pagos se registran como se explica en [Ingresos](/es/docs/revenue).
- Un evento puede llevar hasta 16 propiedades. Los valores pueden ser cadenas, números o booleanos; se envían como texto de hasta 256 caracteres, y los demás valores se descartan.
- Nunca pongas datos personales en un nombre o en una propiedad: ni nombres, ni direcciones de correo electrónico, ni números de teléfono, ni ID de cuenta. A7s no los necesita y los [términos](/es/terms) no los permiten.

Los eventos se cuentan por nombre, por separado para personas y para IA, y todos los informes se pueden filtrar por evento.

## Ejemplos

Un botón en React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Un formulario que registra el éxito solo después de que el servidor lo haya aceptado:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Facturación

Los eventos personalizados no cuentan para tu plan. En cada mes calendario (UTC), un espacio de trabajo puede registrar en eventos personalizados hasta diez veces su cuota mensual de páginas vistas. A partir de ahí, A7s no guarda más eventos personalizados hasta que empiece el mes siguiente o un plan mayor amplíe el límite; las páginas vistas y los pagos se siguen registrando. Consulta [Planes y límites](/es/docs/plans-and-limits).
