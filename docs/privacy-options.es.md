---
title: Opciones de privacidad
description: Qué guarda el script en el navegador, cómo funciona el modo sin cookies y qué no guarda nunca A7s.
---

## Lo predeterminado: un ID de visitante aleatorio

De forma predeterminada, el script guarda un ID aleatorio en el almacenamiento local del navegador, con el nombre `a7s_vid`, para que un visitante que vuelve mañana se cuente como el mismo visitante. El ID se crea en el navegador y no dice nada sobre la persona. A7s solo guarda un hash unidireccional de ese ID combinado con el sitio, así que el mismo navegador tiene ID sin relación entre sí en dos sitios distintos.

Esto es lo que hace que sean precisos los visitantes recurrentes, las visitas a lo largo de varios días y la atribución de los pagos a la primera fuente. `a7s('visitor')` devuelve el ID, para que tu servidor pueda indicar quién es el comprador cuando [registra un pago](/es/docs/revenue).

## Modo sin cookies

Algunos sitios no pueden guardar nada en el navegador. Para ellos:

1. Agrega `data-cookieless` a la etiqueta:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   ```

2. Activa **Sin cookies** en la configuración del sitio, para que se ignore el ID que envíe una página que todavía tenga la etiqueta antigua.

A partir de ahí, el script no guarda nada. Un visitante se reconoce por un hash de un valor aleatorio que cambia cada día a las 00:00 UTC, el sitio, la dirección IP y el user agent. El valor diario anterior se descarta, así que no se puede relacionar a la misma persona de un día a otro, y el hash no se puede convertir de nuevo en una dirección.

Lo que pierdes: un visitante que vuelve otro día cuenta como un visitante nuevo, y un pago hecho otro día se atribuye a la visita de ese día. `a7s('visitor')` devuelve `null`, así que un servidor que registra pagos envía en su lugar la dirección IP y el user agent del comprador, que solo coinciden el mismo día.

Si además envías los eventos a través de un [proxy en tu propio dominio](/es/docs/script), todas las visitas llegan con la dirección del proxy, y el recuento sin cookies une a los visitantes cuyos navegadores envían el mismo user agent.

## Lo que A7s nunca guarda

- Direcciones IP. Se usan mientras se atiende una solicitud y no se escriben en la base de datos de analítica.
- El texto completo del user agent. Solo se guardan el navegador, el sistema operativo y el dispositivo que se deducen de él.
- Cadenas de consulta, excepto `utm_source`, `utm_medium` y `utm_campaign`.
- Cualquier cosa que siga a una persona de un sitio a otro.

## Consentimiento

A7s no muestra un banner de consentimiento. Que tu sitio tenga que pedir el consentimiento de sus visitantes depende de las leyes que se le apliquen y de las demás herramientas que use. Esta página y nuestra [política de privacidad](/es/privacy) describen exactamente qué guarda A7s, para que puedas decidir; con el modo sin cookies, el script no guarda absolutamente nada en el navegador.

## Dónde están los datos

Las estadísticas se guardan en servidores en Estados Unidos.
