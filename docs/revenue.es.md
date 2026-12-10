---
title: Ingresos
description: Registra los pagos desde el navegador o desde tu servidor, y mira cuánto genera cada fuente.
---

Cuando registras un pago, A7s lo vincula al visitante que pagó y, por tanto, a la fuente que lo trajo: un buscador, un asistente de IA, un boletín, un enlace en otro sitio. Así, los informes muestran los ingresos junto a los visitantes.

Hay dos formas de registrar un pago. El navegador es adecuado para un proceso de pago que termina en tu propia página de confirmación. Tu servidor es adecuado para los pagos que confirma un webhook, las renovaciones y los reembolsos, y solo tu servidor puede dar fe de un pago: cualquiera puede enviar uno desde un navegador con la clave de tu sitio. En cuanto tu servidor registra pagos, los pagos enviados desde el navegador se ignoran para ese sitio. Un pedido que el navegador registró antes cuenta una sola vez, siempre que tu servidor lo registre con el mismo ID del pedido.

## Desde el navegador

En la página que confirma el pago, una vez por pedido:

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| Propiedad | Significado |
| --- | --- |
| `amount` | El importe pagado, en unidades de la moneda: `19.99`, no `1999`. |
| `currency` | El código ISO 4217 de tres letras, en mayúsculas o minúsculas: `EUR`, `usd`, `CNY`. |
| `orderId` | Tu ID del pedido. Es opcional, pero envíalo: así una página de agradecimiento recargada cuenta una sola vez, y también un pedido que tu servidor registre además. |

Envíalo solo cuando el pago se haya completado. Una llamada sin un importe y una moneda válidos no se envía; con [`data-debug`](/es/docs/script), la consola del navegador explica por qué. Los pagos registrados desde un navegador automatizado que no es un agente de IA, como una prueba de tu proceso de pago, no se cuentan.

## Desde tu servidor

Los pagos que confirma un webhook, las renovaciones y los reembolsos van al mismo endpoint que la [recopilación en el servidor](/es/docs/server-side), con la clave secreta del sitio:

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| Campo | Significado |
| --- | --- |
| `kind` | `payment`, `renewal` o `refund`. Obligatorio. |
| `order_id` | Tu ID del pedido o de la factura, de hasta 256 caracteres. Obligatorio. |
| `amount` | En unidades de la moneda. Un reembolso se puede enviar con cualquier signo. Obligatorio. |
| `currency` | El código ISO 4217 de tres letras. Obligatorio. |
| `visitor` | El ID de visitante del comprador, tomado del navegador; se explica más abajo. |
| `t` | Cuándo ocurrió, en segundos Unix; si falta, el momento actual. Como máximo, 7 días de antigüedad. |
| `ip`, `ua` | En un sitio sin cookies, en lugar de `visitor`: la dirección IP y el user agent del comprador. |

Volver a enviar el mismo `kind` y el mismo `order_id` no cambia nada, así que un webhook que llega dos veces no causa problemas, y un reembolso queda junto a su pago. Los pagos pueden compartir una solicitud con los [eventos de rastreadores](/es/docs/server-side). A7s responde `202` con lo que conservó, por ejemplo `{"accepted": 1, "dropped": 0}`.

### Pasar el visitante por el proceso de pago

Un pago que confirma tu servidor solo sabe quién pagó si el navegador lo indica. `a7s('visitor')` devuelve el ID de visitante de este navegador:

```js
const visitor = a7s('visitor'); // un ID de 32 caracteres, o null en un sitio sin cookies
```

`a7s('visitor', (id) => {})` hace lo mismo con una función de callback y también funciona antes de que se cargue el script, gracias al [código auxiliar](/es/docs/script). Pon el ID en el proceso de pago, por ejemplo en los metadatos del pedido de tu proveedor de pagos, y devuélvelo como `visitor` cuando tu webhook registre el pago.

Un [sitio sin cookies](/es/docs/privacy-options) no tiene ID de visitante. En su lugar, envía la `ip` y el `ua` del comprador, tomados cuando empieza el proceso de pago; A7s encuentra entonces la visita, pero solo el mismo día (UTC).

## Cómo se atribuyen los pagos

Un pago se atribuye al primer contacto del visitante (la fuente y la página que lo trajeron por primera vez) y a la visita en la que se hizo el pago. El primer contacto se conserva durante 90 días, y durante 400 días después de cada pago, para que las renovaciones lo sigan encontrando. A7s empieza a guardar los primeros contactos cuando un sitio recibe su primer pago; antes de eso, un pago se atribuye a la visita en la que se hizo. Un sitio guarda los primeros contactos de hasta 5000 visitantes nuevos al día, y de hasta 50 000 una vez que tu servidor registra pagos; el pago de un visitante que quede fuera de ese cupo se atribuye a la visita en la que se hizo.

Un pago de tu servidor sin ID de visitante (o, en un sitio sin cookies, sin `ip` ni `ua`) cuenta en los totales, pero no se atribuye a ninguna fuente.

## Monedas

Se acepta cualquier moneda ISO 4217. Los informes muestran dólares estadounidenses, convertidos al tipo de cambio de referencia del Banco Central Europeo del día del pago. Una moneda que el banco no cotiza se guarda, pero no tiene valor en dólares y queda fuera de los totales en dólares.

## Qué no enviar

No uses una dirección de correo electrónico ni un ID de cliente como ID del pedido, y nunca envíes datos de tarjetas, nombres ni direcciones.

## Conectores nativos de pago (Stripe, Creem, Waffo, Dodo Payments)

En **Ajustes del sitio → Pagos**, conecta **Stripe**, **Creem**, **Waffo Pancake** o **Dodo Payments** sin escribir código de webhooks: incluye registro automático, **respaldo histórico de 365 días** y Live Delivery Inspector. Más detalles en [Integraciones](/es/docs/integrations).
