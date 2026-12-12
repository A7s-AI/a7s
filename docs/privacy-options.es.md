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

Si envías eventos mediante un [proxy de origen propio de confianza](/es/docs/script) con `X-A7s-Proxy-Token` y `X-A7s-Client-IP`, el modo sin cookies vuelve a aplicar el hash diario con sal a partir de la dirección IP real de cada visitante. Solo los proxies antiguos sin token (que omiten `X-A7s-Proxy-Token`) llegan con la dirección del proxy y agrupan a los visitantes que comparten el mismo user agent.

## Límites de privacidad del proxy de origen propio de confianza

- **Geolocalización solo local, sin APIs externas:** Cuando tu proxy envía cabeceras geográficas explícitas válidas (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), A7s las usa primero. Cuando faltan — o cuando es necesario completar región/ciudad dentro del mismo país — A7s resuelve `X-A7s-Client-IP` localmente en nuestros servidores con la base de datos integrada **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). Nunca se envían direcciones IP de visitantes a APIs externas de geolocalización.
- **Sin almacenamiento de IP sin procesar y límites con HMAC unidireccional:** En modo proxy, A7s aplica un hash HMAC unidireccional a las claves de límite de velocidad (IPv4 o IPv6 `/64`) y nunca escribe direcciones IP reales en los eventos analíticos, registros de ingresos ni logs de la aplicación. Los registros de acceso de tu CDN o proxy inverso propio siguen bajo tus propias políticas de retención y anonimización.
- **Solo hashes de tokens de proxy:** El token de proxy del sitio se muestra una única vez al generarlo o rotarlo. A7s solo guarda un hash unidireccional y un prefijo corto en la base de datos, nunca el token en texto claro.

## Lo que A7s nunca guarda

- Direcciones IP. Se usan mientras se atiende una solicitud y no se escriben en la base de datos de analítica.
- El texto completo del user agent. Solo se guardan el navegador, el sistema operativo y el dispositivo que se deducen de él.
- Cadenas de consulta, excepto `utm_source`, `utm_medium` y `utm_campaign`.
- Cualquier cosa que siga a una persona de un sitio a otro.

## Consentimiento

A7s no muestra un banner de consentimiento. Que tu sitio tenga que pedir el consentimiento de sus visitantes depende de las leyes que se le apliquen y de las demás herramientas que use. Esta página y nuestra [política de privacidad](/es/privacy) describen exactamente qué guarda A7s, para que puedas decidir; con el modo sin cookies, el script no guarda absolutamente nada en el navegador.

## Dónde están los datos

Las estadísticas se guardan en servidores en Estados Unidos.
