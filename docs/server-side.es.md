---
title: Recopilación en el servidor
description: Cuenta los rastreadores y asistentes de IA que nunca ejecutan JavaScript, desde tu servidor o desde el borde de la red.
---

[Privacidad de las URL](/es/docs/privacy-options) · Los filtros de URL del navegador no cubren las peticiones del servidor. Reduce las URL de la página y la referencia antes del envío. Elimina rutas y valores sensibles, también de las propiedades personalizadas.

Los rastreadores de las empresas de IA, y los asistentes que leen una página para responder a la pregunta de alguien, descargan tu HTML y se van. Nunca ejecutan el script de A7s. Aun así, tu servidor, o el borde de la red (edge) que tiene delante, ve cada una de esas solicitudes, y unas pocas líneas de código ahí pueden enviarlas a A7s.

## Cómo funciona

Tu código revisa cada solicitud. Cuando el user agent parece automatizado o la solicitud lleva un encabezado `Signature-Agent` con la URL de un agente, envía un registro breve a A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Campo | Significado |
| --- | --- |
| `t` | Cuándo llegó la solicitud, en segundos desde 1970 (hora Unix). Si falta, el momento actual; como máximo, 7 días de antigüedad. |
| `u` | La dirección completa que se solicitó. |
| `ua` | El encabezado `User-Agent`. |
| `ip` | La dirección IP del cliente. |
| `r` | El encabezado `Referer`, o una cadena vacía. |
| `st` | El código de estado de la respuesta. Envía `0`, u omítelo, si tu código se ejecuta antes de que exista la respuesta. |
| `sa` | Encabezado `Signature-Agent` opcional (hasta 256 caracteres, sin caracteres de control; también se acepta `signatureAgent`) para ayudar a clasificar agentes de IA. |

Una solicitud lleva hasta 500 eventos y como máximo 256 KB. A7s responde `202` con lo que conservó, por ejemplo `{"accepted": 3, "dropped": 0}`. Si descarta algo, `reasons` indica el motivo (consulta [Compruébalo](#compruébalo)). Si llegan más de 600 solicitudes por minuto para un mismo sitio, la respuesta es `429`, con un encabezado `Retry-After`, vengan de donde vengan; por eso un servidor cuya dirección comparten otros clientes (un Cloudflare Worker, una función sin servidor) tiene su propio cupo. Los sitios con mucho tráfico que se acerquen a 600 solicitudes automatizadas por minuto pueden agrupar hasta 500 eventos por solicitud en un servidor persistente o usar la [integración con Cloudflare](/es/docs/integrations#cloudflare). Las solicitudes con una clave secreta incorrecta reciben `401`, y `429` cuando una misma dirección envía más de 60 de ellas en un minuto.

El mismo endpoint acepta pagos, renovaciones y reembolsos, en la misma solicitud si quieres; consulta [Ingresos](/es/docs/revenue).

A7s decide qué es cada cliente: un rastreador de IA, un asistente de IA que lee una página en vivo, un agente de IA u otro bot. Las solicitudes que resultan venir de personas se descartan, porque el script ya cuenta a las personas. La dirección IP ayuda a distinguir los clientes y no se guarda.

## La clave secreta

El encabezado `Authorization` lleva la clave secreta del sitio (`a7s_sk_…`). El panel la muestra una sola vez al añadir el sitio. MCP nunca la devuelve. Revisa primero el entorno de alojamiento. Generar una clave nueva en los ajustes del sitio invalida la anterior. Usa solo la variable de entorno del servidor `A7S_SECRET_KEY`. No guardes la clave en el navegador ni en el repositorio.

## Qué envían los ejemplos

Todos los ejemplos de abajo usan las mismas reglas. `AUTOMATED` coincide con los user agents que vale la pena enviar y con ningún navegador normal; A7s clasifica lo que llega con su propia lista, más larga. `SIGNATURE_AGENT` también deja pasar solicitudes cuyo encabezado `Signature-Agent` contiene una URL entre comillas (limpiada y enviada como `sa`), para no perder agentes de IA que usan un `User-Agent` de navegador normal. Todos los ejemplos informan solo solicitudes `GET` y `HEAD` y envían por defecto `origin + pathname` sin parámetros de consulta. `ASSET` omite imágenes, scripts y hojas de estilo, pero conserva `robots.txt`, los mapas del sitio y `llms.txt`, que los rastreadores de IA leen. `SKIP_PATH` omite los endpoints `/api/` y las sondas habituales de escáneres de vulnerabilidades, y el ejemplo de Next.js omite además las peticiones prefetch del enrutador.

Integra el ejemplo adecuado en el middleware existente sin alterar las rutas ni el control de acceso. Usa `waitUntil` solo si el entorno lo ofrece. Express utiliza `finish`. El envío se ejecuta en segundo plano, con un límite de cinco segundos, y no retrasa ninguna página. Si A7s rechaza un envío, los ejemplos escriben el estado y la respuesta en tu registro.

Usa solo una IP de cliente de un único valor establecida por el alojamiento o por un proxy inverso de confianza sin que el cliente pueda falsificarla, y rechaza valores con comas o espacios en blanco. Nunca recurras al primer elemento de `X-Forwarded-For`. El ejemplo de Next.js lee el encabezado de valor único `x-real-ip` de Vercel cuando el sitio se expone directamente a Internet; si tu sitio está detrás de la nube naranja de Cloudflare, usa el ejemplo de Cloudflare Worker; en despliegues autoalojados, lee el encabezado de valor único sobrescrito incondicionalmente por tu proxy inverso externo (por ejemplo `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`) en lugar de `request.ip` (consulta las [plantillas de proxy first-party](/es/docs/script)). En Hono, pasa una función que lea la dirección única de confianza de tu entorno. Si falta la dirección o no es un único valor, omite el envío.

## Next.js

En `proxy.ts`, en la raíz del proyecto. Antes de Next.js 16, el archivo es `middleware.ts` y la función se llama `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const method = request.method;
  const isPrefetch =
    Boolean(request.headers.get('next-router-prefetch')) ||
    Boolean(request.headers.get('next-router-segment-prefetch')) ||
    /prefetch/i.test(request.headers.get('purpose') ?? '') ||
    /prefetch/i.test(request.headers.get('sec-purpose') ?? '');
  const { pathname } = request.nextUrl;
  // El host que pidió el visitante: si alojas Next.js por tu cuenta, nextUrl.origin puede ser localhost o el nombre de un contenedor.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // Vercel expuesto directamente a Internet (nunca uses x-forwarded-for.split(',')[0]).
  // Detrás de la nube naranja de Cloudflare, usa el ejemplo de Cloudflare Worker; en autoalojamiento, lee el encabezado único sobrescrito por tu proxy.
  const ip = request.headers.get('x-real-ip')?.trim();
  const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

  if (
    key &&
    host &&
    singleIp &&
    (method === 'GET' || method === 'HEAD') &&
    !isPrefetch &&
    !ASSET.test(pathname) &&
    !SKIP_PATH.test(pathname) &&
    (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
  ) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: `https://${host}${pathname}`,
              ua,
              ip: singleIp,
              r: request.headers.get('referer') ?? '',
              st: 0, // la página aún no se ha generado
              ...(sa ? { sa } : {}),
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      })
        .then(async (res) => {
          if (!res.ok) console.warn('A7s', res.status, await res.text());
        })
        .catch(() => {})
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

## Express

```js
// a7s.js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const method = req.method;
    const host = req.get('host');
    const pathname = req.originalUrl.split('?')[0] || req.path;
    const ua = req.get('user-agent') ?? '';
    const sa = (req.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    const ip = req.ip?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      key &&
      host &&
      singleIp &&
      (method === 'GET' || method === 'HEAD') &&
      !ASSET.test(pathname) &&
      !SKIP_PATH.test(pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${host}${pathname}`,
                ua,
                ip: singleIp,
                r: req.get('referer') ?? '',
                st: res.statusCode,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {});
      });
    }
    next();
  };
}
```

```js
// app.js
import express from 'express';
import { a7s } from './a7s.js';

const app = express();
// app.set('trust proxy', 1); // indica el número exacto de proxies de confianza (nunca `true`) para que req.ip sea la dirección del cliente
app.use(a7s());
```

## Hono

Funciona en Node.js, Bun, Deno y Cloudflare Workers.

```ts
import type { Context, MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export const a7s = (
  clientIp: (c: Context) => string | undefined,
): MiddlewareHandler => async (c, next) => {
  await next();
  const method = c.req.method;
  if (method !== 'GET' && method !== 'HEAD') return;
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  if (!key) return;
  const url = new URL(c.req.url);
  if (ASSET.test(url.pathname) || SKIP_PATH.test(url.pathname)) return;
  const ua = c.req.header('user-agent') ?? '';
  const sa = (c.req.header('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  if (!AUTOMATED.test(ua) && !SIGNATURE_AGENT.test(sa)) return;
  let ip: string | undefined;
  try {
    ip = clientIp(c)?.trim();
  } catch {
    return;
  }
  if (!ip || ip.includes(',') || /\s/.test(ip)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: `${url.origin}${url.pathname}`,
          ua,
          ip,
          r: c.req.header('referer') ?? '',
          st: c.res.status,
          ...(sa ? { sa } : {}),
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  })
    .then(async (res) => {
      if (!res.ok) console.warn('A7s', res.status, await res.text());
    })
    .catch(() => {});
  try {
    c.executionCtx.waitUntil(sent); // Cloudflare Workers
  } catch {
    // Node.js, Bun y Deno no tienen contexto de ejecución; la solicitud termina por sí sola.
  }
};
```

```ts
// Cloudflare Workers
import { Hono } from 'hono';
import { a7s } from './a7s';

const app = new Hono();
app.use(a7s((c) => c.req.header('cf-connecting-ip')));
```

## Cloudflare Worker

Un Worker en una ruta delante de tu sitio (por ejemplo `example.com/*`) pasa cada solicitud a tu origen y envía las automatizadas. Si tu sitio ya es un Worker, agrega las mismas líneas a su controlador `fetch`.

```js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;
const SIGNATURE_AGENT = /"https?:\/\/[^"]+"/i;
const SKIP_PATH =
  /^\/(?:api(?:\/|$)|\.env(?:\.|$)|\.git(?:\/|$)|wp-login\.php|wp-admin(?:\/|$)|xmlrpc\.php|phpmyadmin(?:\/|$))/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return response;
    const url = new URL(request.url);
    const ua = request.headers.get('user-agent') ?? '';
    const sa = (request.headers.get('signature-agent') ?? '')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .trim()
      .slice(0, 256);
    // Mantén desactivada la opción "Overwrite headers" de Cloudflare Pseudo IPv4 para que cf-connecting-ip siga siendo la IP real del cliente.
    const ip = request.headers.get('cf-connecting-ip')?.trim();
    const singleIp = ip && !ip.includes(',') && !/\s/.test(ip) ? ip : '';

    if (
      env.A7S_SECRET_KEY &&
      singleIp &&
      !ASSET.test(url.pathname) &&
      !SKIP_PATH.test(url.pathname) &&
      (AUTOMATED.test(ua) || SIGNATURE_AGENT.test(sa))
    ) {
      ctx.waitUntil(
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.A7S_SECRET_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            events: [
              {
                t: Math.floor(Date.now() / 1000),
                u: `${url.origin}${url.pathname}`,
                ua,
                ip: singleIp,
                r: request.headers.get('referer') ?? '',
                st: response.status,
                ...(sa ? { sa } : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        })
          .then(async (res) => {
            if (!res.ok) console.warn('A7s', res.status, await res.text());
          })
          .catch(() => {})
      );
    }
    return response;
  },
};
```

Guarda la clave como secreto del Worker, por ejemplo con `wrangler secret put A7S_SECRET_KEY`.

## Compruébalo

Después de desplegar, solicita una página con el user agent de un rastreador:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Luego abre el panel del sitio y cambia a IA: la solicitud aparece ahí.

¿No aparece? Mira el registro de tu servidor. Cuando A7s rechaza un envío, los ejemplos escriben una línea que empieza por `A7s`, con el estado y lo que hay que cambiar. Un `401` significa que `A7S_SECRET_KEY` falta, está incompleta o es otro tipo de clave.

Con un `202` también se pueden descartar eventos. Para verlo, escribe la respuesta en el registro una vez mientras pruebas. `reasons` los cuenta, por ejemplo `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`:

| Motivo | Qué significa |
| --- | --- |
| `wrong_host` | El host de `u` no es el dominio del sitio, ni un subdominio, ni un alias. Envía el host público o añade el dominio en **Dominios adicionales (alias)**, en los ajustes del sitio. |
| `human_on_collect` | La solicitud parece de una persona. A las personas las cuenta el script, así que es normal. |
| `bad_timestamp` | `t` tiene más de 7 días o está más de 5 minutos en el futuro. |
| `invalid` | Falta un campo o su formato no es válido. |
| `paused`, `fair_use` | Tu espacio de trabajo ha alcanzado su límite de este mes. |
| `buffer_full` | A7s no pudo aceptar el evento en ese momento. |

En `/api/collect`, `localhost`, las direcciones privadas y los nombres sin punto cuentan como el dominio del sitio.
