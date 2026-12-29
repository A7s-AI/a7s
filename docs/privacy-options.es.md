---
title: Opciones de privacidad
description: Filtra las URL en el navegador, oculta rutas dinámicas y elige cómo identificar a los visitantes que regresan.
---

## Filtrar las URL antes de enviarlas

El filtrado de URL, el almacenamiento del identificador de visitante y el consentimiento se controlan por separado. Incluso sin cookies, los scripts originales `a7s.js` y `a7s-quality.js` pueden enviar la URL completa de la página, incluida la consulta y el fragmento, y la referencia que proporciona el navegador. Sustituye el script y vuelve a desplegar el sitio. Los atributos nuevos por sí solos no funcionan con los archivos originales.

Usa `standard` para medir campañas. Si no necesitas datos de campañas ni referencias, elige `strict`. Ambos conservan el origen y la ruta, eliminan el fragmento y cuentan la visita aunque se quiten parámetros.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**No añadas el atributo `integrity` a esta etiqueta.** Hace que el navegador compare el archivo con un hash fijo, así que tras nuestra próxima actualización rechazaría el script y dejarían de llegar datos.

`standard` conserva hasta cinco campos de campaña (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) y solo el origen de la referencia. Sustituye los identificadores de clic publicitario reconocidos por marcas de presencia como `gclid=1`. Elimina los demás parámetros, incluidos `ref` y `source`. `strict` elimina toda la consulta y la referencia, por lo que más visitas pueden aparecer como directas.

Por ejemplo, un sitio de viajes puede conservar el nombre de la campaña y eliminar el término de búsqueda sin perder la visita.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

Para omitir toda la consulta y la referencia, usa `data-url-privacy="strict"`. Los filtros se aplican a las rutas de una SPA, los eventos automáticos y personalizados y los ingresos. Para medir la calidad del tráfico, usa `a7s-quality-privacy.js` con los mismos atributos.

Conserva solo valores UTM cuyo contenido controles. Las rutas y los valores permitidos también pueden contener datos personales. Esta etiqueta conserva dos campos UTM, elimina la referencia y oculta los segmentos dinámicos de dos rutas.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

La regla `/orders/:id` convierte `/orders/42/items` en `/orders/:id/items`. Se comparan segmentos completos desde el inicio de la ruta, distinguiendo mayúsculas y minúsculas. Admite hasta 32 patrones separados por comas, de hasta 256 caracteres cada uno, sin barra final y con un marcador como `:id`. Un patrón inválido puede impedir el envío.

Para eliminar una propiedad o cancelar un evento, define una función global síncrona en tu JavaScript **antes** del script de análisis. Añade `data-before-send="filterA7s"` a la etiqueta. Usa solo el nombre de la función, sin paréntesis ni puntos. Si tu propio código inserta la etiqueta, por ejemplo tras el consentimiento, tampoco pongas `integrity` ahí.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

La función recibe `name`, `url`, `referrer` y `props` tras el filtrado. Conserva el nombre, modifica si quieres la URL absoluta del mismo origen o las propiedades y devuelve el evento. Se filtra la URL de nuevo. Devuelve `null` o `false` para cancelar el envío.

> **Advertencia:** Si la función falta, lanza un error o devuelve una promesa o un resultado inválido, el envío se omite en silencio. **Nunca definas esta función solo para usuarios con sesión iniciada; de lo contrario, todos los visitantes sin sesión omitirán el envío y todo el sitio dejará de contarse.** Defínela en todas las páginas para devolver el evento a los visitantes normales y `null` en las visitas que quieras excluir.

## Comprobar las solicitudes

En la pestaña Red del navegador, inspecciona la descarga del script y las peticiones a `/api/event` en la primera carga, al cambiar de ruta en una SPA y con un evento personalizado. Revisa la página (`u`), la referencia (`r`), las propiedades (`p`) y la cabecera HTTP `Referer`. `referrerpolicy="no-referrer"` se aplica a la descarga. El script de privacidad omite la cabecera al enviar eventos, incluso con un proxy del mismo origen.

La base de datos de estadísticas guarda el host y la ruta de la página, los campos UTM disponibles y, para las referencias externas, el host y la ruta cuando se proporciona. La URL almacenada no contiene la consulta original. Con scripts originales o eventos del servidor, `ref` o `source` pueden indicar la fuente si falta `utm_source`. Los nombres de parámetros publicitarios pueden influir en la clasificación del canal.

Evita datos personales en los nombres de eventos, propiedades y URL. Enmascara las rutas sensibles de forma explícita. Filtra por separado los eventos enviados por tu servidor y los registros del proxy. Mantén los controles de consentimiento. Los cambios solo se aplican a solicitudes futuras.

## Lo predeterminado: un ID de visitante aleatorio

De forma predeterminada, el script guarda un ID aleatorio en el almacenamiento local del navegador, con el nombre `a7s_vid`, para que un visitante que vuelve mañana se cuente como el mismo visitante. El ID se crea en el navegador y no dice nada sobre la persona. A7s solo guarda un hash unidireccional de ese ID combinado con el sitio, así que el mismo navegador tiene ID sin relación entre sí en dos sitios distintos.

Esto es lo que hace que sean precisos los visitantes recurrentes, las visitas a lo largo de varios días y la atribución de los pagos a la primera fuente. `a7s('visitor')` devuelve el ID, para que tu servidor pueda indicar quién es el comprador cuando [registra un pago](/es/docs/revenue).

## Modo sin cookies

Algunos sitios no pueden guardar nada en el navegador. Para ellos:

1. Agrega `data-cookieless` a la etiqueta:

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. Activa **Sin cookies** en la configuración del sitio, para que se ignore el ID que envíe una página que todavía tenga la etiqueta antigua.

A partir de ahí, el script no guarda nada. Un visitante se reconoce por un hash de un valor aleatorio que cambia cada día a las 00:00 UTC, el sitio, la dirección IP y el user agent. El valor diario anterior se descarta, así que no se puede relacionar a la misma persona de un día a otro, y el hash no se puede convertir de nuevo en una dirección.

Lo que pierdes: un visitante que vuelve otro día cuenta como un visitante nuevo, y un pago hecho otro día se atribuye a la visita de ese día. `a7s('visitor')` devuelve `null`, así que un servidor que registra pagos envía en su lugar la dirección IP y el user agent del comprador, que solo coinciden el mismo día.

Si envías eventos mediante un [proxy de origen propio de confianza](/es/docs/script) con `X-A7s-Proxy-Token` y `X-A7s-Client-IP`, el modo sin cookies vuelve a aplicar el hash diario con sal a partir de la dirección IP real de cada visitante. Solo los proxies antiguos sin token (que omiten `X-A7s-Proxy-Token`) llegan con la dirección del proxy y agrupan a los visitantes que comparten el mismo user agent.

## Eventos que no se pudieron entregar

Cuando una solicitud falla o nuestro servidor responde con un error, el script vuelve a enviar el evento: a los pocos segundos, después cada vez con menos frecuencia y, si el visitante ya se ha ido, en la siguiente página de tu sitio que abra. Mientras tanto espera en el almacenamiento local con el nombre `a7s_q_` y la clave de tu sitio, como máximo 30 eventos y 24 horas. Para entonces ya se le han aplicado el filtrado de URL, las máscaras de ruta y tu función de eventos. Cada evento lleva un número aleatorio, así que se cuenta una sola vez aunque llegue dos veces, y se cuenta en el momento en que ocurrió.

Con `data-cookieless` no se escribe nada en el navegador: los eventos solo esperan en la página abierta. Activar `a7s_ignore` también borra los eventos en espera.

## Límites de privacidad del proxy de origen propio de confianza

- **Geolocalización solo local, sin APIs externas:** Cuando tu proxy envía cabeceras geográficas explícitas válidas (`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`), A7s las usa primero. Cuando faltan — o cuando es necesario completar región/ciudad dentro del mismo país — A7s resuelve `X-A7s-Client-IP` localmente en nuestros servidores con la base de datos integrada **DB-IP City Lite** (CC BY 4.0, [db-ip.com](https://db-ip.com)). Nunca se envían direcciones IP de visitantes a APIs externas de geolocalización.
- **Sin almacenamiento de IP sin procesar y límites con HMAC unidireccional:** En modo proxy, A7s aplica un hash HMAC unidireccional a las claves de límite de velocidad (IPv4 o IPv6 `/64`) y nunca escribe direcciones IP reales en los eventos analíticos, registros de ingresos ni logs de la aplicación. Los registros de acceso de tu CDN o proxy inverso propio siguen bajo tus propias políticas de retención y anonimización.
- **Solo hashes de tokens de proxy:** El token de proxy del sitio se muestra una única vez al generarlo o rotarlo. A7s solo guarda un hash unidireccional y un prefijo corto en la base de datos, nunca el token en texto claro.

## Lo que A7s nunca guarda

- Direcciones IP. Se usan mientras se atiende una solicitud y no se escriben en la base de datos de analítica.
- El texto completo del user agent. Solo se guardan el navegador, el sistema operativo y el dispositivo que se deducen de él.
- Cualquier cosa que siga a una persona de un sitio a otro.

## Consentimiento

A7s no muestra un banner de consentimiento. Que tu sitio tenga que pedir el consentimiento de sus visitantes depende de las leyes que se le apliquen y de las demás herramientas que use. Esta página y nuestra [política de privacidad](/es/privacy) describen exactamente qué guarda A7s, para que puedas decidir; con el modo sin cookies, el script no guarda absolutamente nada en el navegador.

## Dónde están los datos

Las estadísticas se guardan en servidores en Estados Unidos.
