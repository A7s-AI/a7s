---
title: Serverseitige Erfassung
description: Zählen Sie die KI-Crawler und Assistenten, die nie JavaScript ausführen, auf Ihrem Server oder im Edge-Netzwerk.
---

[URL-Datenschutz](/de/docs/privacy-options) · Der URL-Filter im Browser gilt nicht für Serveranfragen. Kürzen Sie Seiten- und Verweisadressen vor dem Versand und entfernen Sie sensible Pfade und Werte, auch in eigenen Eigenschaften.

Crawler von KI-Unternehmen und Assistenten, die eine Seite abrufen, um die Frage eines Menschen zu beantworten, laden Ihr HTML herunter und sind wieder weg. Das A7s-Skript führen sie nie aus. Ihr Server oder das Edge-Netzwerk davor sieht jede dieser Anfragen trotzdem, und ein paar Zeilen Code dort können sie an A7s melden.

## So funktioniert es

Ihr Code prüft jede Anfrage. Sieht der User-Agent automatisiert aus oder enthält die Anfrage einen `Signature-Agent`-Header mit einer Agent-URL, sendet er einen kurzen Datensatz an A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Feld | Bedeutung |
| --- | --- |
| `t` | Wann die Anfrage eintraf, in Sekunden seit 1970 (Unix-Zeit). Ohne Angabe gilt jetzt; höchstens 7 Tage alt. |
| `u` | Die vollständige angefragte Adresse. |
| `ua` | Der `User-Agent`-Header. |
| `ip` | Die IP-Adresse des Clients. |
| `r` | Der `Referer`-Header oder ein leerer String. |
| `st` | Der Statuscode der Antwort. Senden Sie `0` oder lassen Sie das Feld weg, wenn Ihr Code läuft, bevor es die Antwort gibt. |
| `sa` | Optionaler `Signature-Agent`-Header (höchstens 256 Zeichen, ohne Steuerzeichen; `signatureAgent` wird ebenfalls akzeptiert) zur Unterstützung der KI-Agent-Einordnung. |

Eine Anfrage enthält bis zu 500 Ereignisse und höchstens 256 KB. A7s antwortet mit `202` und dem, was es behalten hat, zum Beispiel `{"accepted": 3, "dropped": 0}`. Verwirft es etwas, nennt `reasons` den Grund (siehe [Prüfen](#prüfen)). Mehr als 600 Anfragen pro Minute für eine Website werden mit `429` und einem `Retry-After`-Header beantwortet, gleich, woher sie kommen; ein Server, dessen Adresse sich andere Kunden teilen (ein Cloudflare Worker, eine Serverless-Funktion), hat also sein eigenes Kontingent. Stark frequentierte Websites nahe 600 automatisierten Anfragen pro Minute können Ereignisse auf einem dauerhaften Server zu Batches von bis zu 500 Einträgen bündeln oder die [Cloudflare-Integration](/de/docs/integrations#cloudflare) nutzen. Anfragen mit falschem geheimen Schlüssel werden mit `401` beantwortet, und mit `429`, sobald eine Adresse davon mehr als 60 pro Minute sendet.

Derselbe Endpunkt nimmt Zahlungen, Verlängerungen und Rückerstattungen an, auf Wunsch in derselben Anfrage; siehe [Umsatz](/de/docs/revenue).

A7s entscheidet, was jeder Client ist: ein KI-Crawler, ein KI-Assistent, der eine Seite live abruft, ein KI-Agent oder ein anderer Bot. Anfragen, die sich als menschlich herausstellen, werden verworfen, weil das Skript Menschen bereits zählt. Die IP-Adresse hilft, Clients auseinanderzuhalten, und wird nicht gespeichert.

## Der geheime Schlüssel

Der `Authorization`-Header enthält den geheimen Website-Schlüssel (`a7s_sk_…`). Das Dashboard zeigt ihn beim Hinzufügen einmal an. MCP gibt ihn nie zurück. Prüfen Sie zuerst die Hosting-Umgebung. Ein neuer Schlüssel in den Website-Einstellungen macht den alten ungültig. Lesen Sie ihn nur aus der Servervariable `A7S_SECRET_KEY` und halten Sie ihn aus Browsercode und Repository heraus.

## Was die Beispiele senden

Alle Beispiele unten verwenden dieselben Regeln. `AUTOMATED` passt auf User-Agents, die sich zu senden lohnen, und auf keinen gewöhnlichen Browser; A7s ordnet das Eingehende mit einer eigenen, längeren Liste ein. `SIGNATURE_AGENT` lässt zusätzlich Anfragen durch, deren `Signature-Agent`-Header eine URL in Anführungszeichen enthält (bereinigt und als `sa` gesendet), sodass KI-Agents mit normalem Browser-`User-Agent` nicht verloren gehen. Alle Beispiele melden ausschließlich `GET`- und `HEAD`-Anfragen und senden standardmäßig `origin + pathname` ohne Query-Parameter. `ASSET` überspringt Bilder, Skripte und Stylesheets, behält aber `robots.txt`, Sitemaps und `llms.txt` bei, die KI-Crawler lesen. `SKIP_PATH` überspringt `/api/`-Endpunkte und typische Scanner-Pfade; das Next.js-Beispiel überspringt zusätzlich Router-Prefetch-Anfragen.

Integrieren Sie das passende Beispiel in Ihre Middleware und behalten Sie Routing und Zugriffskontrollen bei. Nutzen Sie `waitUntil` nur, wenn die Laufzeit es bereitstellt. Express verwendet `finish`. Der Versand läuft im Hintergrund, bricht nach fünf Sekunden ab und hält keine Seite auf. Lehnt A7s eine Meldung ab, schreiben die Beispiele Status und Antwort in Ihr Log.

Verwenden Sie nur eine einzelne Client-IP, die Ihr Hoster oder ein vertrauenswürdiger Reverse-Proxy fälschungssicher setzt, und lehnen Sie Werte mit Kommas oder Leerzeichen ab. Greifen Sie niemals auf den ersten Eintrag von `X-Forwarded-For` zurück. Das Next.js-Beispiel liest Vercels Einzelwert-Header `x-real-ip` für Deployments mit direktem Internetzugang; hinter einer Cloudflare-Orange-Cloud nutzen Sie stattdessen das Cloudflare-Worker-Beispiel; bei Self-Hosting lesen Sie den von Ihrem äußeren Reverse-Proxy bedingungslos überschriebenen Einzelwert-Header (zum Beispiel `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`) statt `request.ip` (siehe [First-Party-Proxy-Vorlagen](/de/docs/script)). Übergeben Sie Hono eine Funktion für die vertrauenswürdige Einzeladresse Ihrer Laufzeit. Fehlt eine eindeutige Einzeladresse, entfällt die Meldung.

## Next.js

In `proxy.ts` im Stammverzeichnis des Projekts. Vor Next.js 16 heißt die Datei `middleware.ts` und die Funktion `middleware`.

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
  // Der Host, den der Besucher aufgerufen hat: Bei selbst gehostetem Next.js kann nextUrl.origin localhost oder ein Containername sein.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // Für Vercel mit direktem Internetzugang (nie auf x-forwarded-for.split(',')[0] zurückfallen).
  // Hinter Cloudflare-Orange-Cloud das Cloudflare-Worker-Beispiel nutzen; bei Self-Hosting den überschriebenen Einzelwert-Header des Proxys lesen.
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
              st: 0, // die Seite ist noch nicht gerendert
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
// app.set('trust proxy', 1); // exakte Anzahl vertrauenswürdiger Proxys angeben (nie `true`), damit req.ip die Client-Adresse ist
app.use(a7s());
```

## Hono

Läuft auf Node.js, Bun, Deno und Cloudflare Workers.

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
    // Node.js, Bun und Deno haben keinen Ausführungskontext; die Anfrage läuft von selbst zu Ende.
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

Ein Worker auf einer Route vor Ihrer Website (zum Beispiel `example.com/*`) reicht jede Anfrage an Ihren Origin-Server weiter und meldet die automatisierten. Ist Ihre Website selbst ein Worker, fügen Sie dieselben Zeilen in ihren `fetch`-Handler ein.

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
    // Cloudflare Pseudo IPv4 „Overwrite headers“ deaktiviert lassen, damit cf-connecting-ip die echte Client-IP bleibt.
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

Speichern Sie den Schlüssel als Secret des Workers, zum Beispiel mit `wrangler secret put A7S_SECRET_KEY`.

## Prüfen

Rufen Sie nach dem Deployment eine Seite mit dem User-Agent eines Crawlers ab:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Öffnen Sie dann das Dashboard der Website und schalten Sie auf KI um: Die Anfrage ist da.

Nicht da? Sehen Sie im Log Ihres Servers nach. Lehnt A7s eine Meldung ab, schreiben die Beispiele eine Zeile, die mit `A7s` beginnt, mit dem Status und dem, was zu ändern ist. `401` bedeutet, dass `A7S_SECRET_KEY` fehlt, unvollständig ist oder ein anderer Schlüssel ist.

Auch bei `202` können Ereignisse verworfen werden. Schreiben Sie die Antwort beim Testen einmal ins Log. `reasons` zählt sie, zum Beispiel `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`:

| Grund | Bedeutung |
| --- | --- |
| `wrong_host` | Der Host in `u` ist weder die Domain der Website noch eine Subdomain oder ein Alias. Senden Sie den öffentlichen Host oder tragen Sie die Domain in den Website-Einstellungen unter **Zusätzliche Domains (Aliase)** ein. |
| `human_on_collect` | Die Anfrage sieht nach einem Menschen aus. Menschen zählt das Skript, das ist also normal. |
| `bad_timestamp` | `t` liegt mehr als 7 Tage zurück oder mehr als 5 Minuten in der Zukunft. |
| `invalid` | Ein Feld fehlt oder hat das falsche Format. |
| `paused`, `fair_use` | Ihr Workspace hat sein Limit für diesen Monat erreicht. |
| `buffer_full` | A7s konnte das Ereignis in diesem Moment nicht annehmen. |

Bei `/api/collect` zählen `localhost`, private Adressen und Namen ohne Punkt als die eigene Domain der Website.
