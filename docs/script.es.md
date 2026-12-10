---
title: La etiqueta de script
description: Qué hace el script de A7s (< 2 KB), qué atributos lee y cómo funciona la función a7s().
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

La segunda línea es la etiqueta (`< 2 KB` comprimida con gzip): colócala dentro de `<head>` en todas las páginas que quieras contar. Con `defer`, el navegador renderiza primero la página. La primera línea, un pequeño código auxiliar, es opcional. Guarda las llamadas a `a7s()` que tu código realiza antes de que se cargue el script, y el script las envía después de su primera página vista.

## Qué hace

- Envía una página vista cuando se carga una página, y de nuevo cuando la ruta cambia mediante la History API del navegador, como ocurre en las aplicaciones de una sola página (SPA). Una nueva cadena de consulta o un `#` en la misma ruta no cuenta como una página nueva (salvo que actives `data-hash-routing`). Una página prerrenderizada por el navegador se cuenta cuando alguien la visualiza.
- Guarda un identificador aleatorio en el almacenamiento local del navegador para que un visitante que regresa se cuente una sola vez. [Opciones de privacidad](/es/docs/privacy-options) explica cómo funciona y cómo desactivarlo.
- Define `a7s()` para tus propios eventos, para pagos y para obtener el ID de visitante.
- No envía nada desde `localhost`, `127.0.0.1` ni otras direcciones locales, salvo que la etiqueta incluya `data-debug`.

Cada evento es una pequeña solicitud con la dirección de la página, la dirección de referencia, el ancho de la ventana, si el navegador indica que está automatizado y el identificador de visitante. El país, el navegador, el sistema operativo, el dispositivo y la fuente de la visita se determinan en nuestro lado. La dirección IP no se almacena.

## Atributos

| Atributo | Significado |
| --- | --- |
| `data-site` | La clave del sitio. Obligatorio. |
| `data-cookieless` | No guarda nada en el navegador. Úsalo junto con el ajuste Sin cookies del sitio; consulta [Opciones de privacidad](/es/docs/privacy-options). |
| `data-debug` | También envía desde `localhost` y registra cada evento en la consola del navegador. |
| `data-api` | Envía los eventos a esta dirección en su lugar, para usar un proxy en tu propio dominio. Consulta más abajo. |
| `data-outbound-links` | Registra automáticamente los clics en enlaces externos `http(s)` como `outbound` con `{ url }`. |
| `data-file-downloads` | Registra automáticamente los clics en enlaces de archivos descargables comunes (PDF, ZIP, CSV, DMG, etc.) como `file_download` con `{ url }`. |
| `data-scroll-depth` | Envía un único evento `engagement` sujeto a visibilidad (`{ scroll_depth, engagement_time_ms }`) cuando el visitante sale o navega a otra página. Excluido del cálculo de rebote. |
| `data-hash-routing` | Cuenta los cambios de navegación por hash `#` como páginas vistas (para SPA basadas en hash). |
| `data-form-submissions` | Registra automáticamente los envíos nativos de `<form>` como `form_submit` con `{ form }` (usando `data-a7s-form`, `id`, `name` o la ruta). |

También puedes medir clics directamente en HTML sin escribir JavaScript usando `data-a7s-event="signup"` (con atributos opcionales `data-a7s-prop-<key>="value"`), o mantener las clases existentes `class="plausible-event-name=Signup plausible-event-prop-plan=pro"`, donde `+` se convierte en un espacio.

## La función a7s()

```js
a7s('signup');                                                          // un evento personalizado
a7s('signup', { plan: 'pro' });                                         // con propiedades
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // un pago
a7s('visitor');                                                         // el ID de visitante de este navegador
a7s('visitor', (id) => {});                                             // lo mismo, también antes de que se cargue el script
```

[Eventos personalizados](/es/docs/custom-events) e [Ingresos](/es/docs/revenue) describen estas llamadas.

Sin el código auxiliar, `a7s` solo existe una vez que se ha ejecutado el script. En ese caso, llámala como `window.a7s?.()` después del evento `load` de la página para que nada falle si un bloqueador de contenido ha detenido el script:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

En TypeScript, declárala una sola vez, por ejemplo en `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Tus propias visitas

Para mantener tus propias visitas fuera de las estadísticas, abre tu sitio, luego la consola del navegador y ejecuta:

```js
localStorage.setItem('a7s_ignore', 'true');
```

A partir de ese momento ese navegador no enviará nada para el sitio. Elimina esa entrada para volver a contarte.

## Un proxy en tu propio dominio

Algunos bloqueadores de contenido detienen las solicitudes a servicios de analítica. Con `data-api`, el script envía sus eventos a una dirección de tu propio dominio en su lugar, por ejemplo `data-api="/a7s/event"`. Esa dirección debe reenviar cada solicitud a `https://a7s.ai/api/event` con el cuerpo intacto y con la cabecera `User-Agent` del navegador, que A7s necesita para distinguir a las personas de los clientes automatizados.

Entonces A7s ve la dirección IP de tu proxy en lugar de la de cada visitante. Esto tiene tres efectos: el límite de 600 eventos por minuto desde una misma dirección hacia un sitio se aplica a todos tus visitantes en conjunto (1.200 por minuto si tu proxy es un Cloudflare Worker, cuya dirección A7s cuenta por sitio), el país de cada visita queda vacío y el conteo sin cookies ya no puede distinguir a los visitantes cuyos navegadores envían el mismo user agent, por lo que los agrupa.

## Qué eventos se conservan

Un evento solo se conserva si la página pertenece al sitio: a su dominio principal, a uno de sus subdominios o a cualquier **dominio alias** configurado (en Configuración del sitio → General). Las copias de tu etiqueta en dominios ajenos no cuentan nada.

Los navegadores con bloqueadores de contenido pueden detener el script, y esas visitas no se cuentan. La [recopilación en el servidor](/es/docs/server-side) y la [integración con Cloudflare](/es/docs/integrations#cloudflare) no se ven afectadas por los bloqueadores y capturan con precisión tanto rastreadores de IA automatizados como eventos verificados del servidor.
