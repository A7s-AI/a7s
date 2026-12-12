---
title: Serverseitige Erfassung
description: Zählen Sie die KI-Crawler und Assistenten, die nie JavaScript ausführen, auf Ihrem Server oder im Edge-Netzwerk.
---

[URL-Datenschutz](/de/docs/privacy-options) · Der URL-Filter im Browser gilt nicht für Serveranfragen. Kürzen Sie Seiten- und Verweisadressen vor dem Versand und entfernen Sie sensible Pfade und Werte, auch in eigenen Eigenschaften.

Crawler von KI-Unternehmen und Assistenten, die eine Seite abrufen, um die Frage eines Menschen zu beantworten, laden Ihr HTML herunter und sind wieder weg. Das A7s-Skript führen sie nie aus. Ihr Server oder das Edge-Netzwerk davor sieht jede dieser Anfragen trotzdem, und ein paar Zeilen Code dort können sie an A7s melden.

## So funktioniert es

Ihr Code prüft jede Anfrage. Sieht der User-Agent automatisiert aus, sendet er einen kurzen Datensatz an A7s:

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

Eine Anfrage enthält bis zu 500 Ereignisse und höchstens 256 KB. A7s antwortet mit `202` und dem, was es behalten hat, zum Beispiel `{"accepted": 3, "dropped": 0}`. Mehr als 600 Anfragen pro Minute für eine Website werden mit `429` und einem `Retry-After`-Header beantwortet, gleich, woher sie kommen; ein Server, dessen Adresse sich andere Kunden teilen (ein Cloudflare Worker, eine Serverless-Funktion), hat also sein eigenes Kontingent. Anfragen mit falschem geheimen Schlüssel werden mit `401` beantwortet, und mit `429`, sobald eine Adresse davon mehr als 60 pro Minute sendet.

Derselbe Endpunkt nimmt Zahlungen, Verlängerungen und Rückerstattungen an, auf Wunsch in derselben Anfrage; siehe [Umsatz](/de/docs/revenue).

A7s entscheidet, was jeder Client ist: ein KI-Crawler, ein KI-Assistent, der eine Seite live abruft, ein KI-Agent oder ein anderer Bot. Anfragen, die sich als menschlich herausstellen, werden verworfen, weil das Skript Menschen bereits zählt. Die IP-Adresse hilft, Clients auseinanderzuhalten, und wird nicht gespeichert.

## Der geheime Schlüssel

Der `Authorization`-Header enthält den geheimen Website-Schlüssel (`a7s_sk_…`). Das Dashboard zeigt ihn beim Hinzufügen einmal an. MCP gibt ihn nie zurück. Prüfen Sie zuerst die Hosting-Umgebung. Ein neuer Schlüssel in den Website-Einstellungen macht den alten ungültig. Lesen Sie ihn nur aus der Servervariable `A7S_SECRET_KEY` und halten Sie ihn aus Browsercode und Repository heraus.

## Was die Beispiele senden

Alle Beispiele unten verwenden dieselben zwei Muster. `AUTOMATED` passt auf User-Agents, die sich zu senden lohnen, und auf keinen gewöhnlichen Browser; A7s ordnet das Eingehende mit einer eigenen, längeren Liste ein. `ASSET` überspringt Bilder, Skripte und Stylesheets, aber nicht `robots.txt`, Sitemaps oder `llms.txt`, die KI-Crawler lesen.

Integrieren Sie das passende Beispiel in Ihre Middleware und behalten Sie Routing und Zugriffskontrollen bei. Nutzen Sie `waitUntil` nur, wenn die Laufzeit es bereitstellt. Express verwendet `finish`. Der Versand läuft im Hintergrund, bricht nach fünf Sekunden ab und ignoriert Fehler.

Verwenden Sie nur eine Client-IP, die Ihr Hoster oder ein vertrauenswürdiger Proxy fälschungssicher setzt. Das Next.js-Beispiel setzt `x-forwarded-for` von Vercel voraus. Passen Sie diese Zeile für andere Umgebungen an und verzichten Sie auf `request.ip`. Übergeben Sie Hono eine Funktion für die verifizierte Adresse Ihrer Laufzeit. Ohne sichere Adresse entfällt die Meldung.

## Next.js

In `proxy.ts` im Stammverzeichnis des Projekts. Vor Next.js 16 heißt die Datei `middleware.ts` und die Funktion `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const ua = request.headers.get('user-agent') ?? '';
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (key && ip && AUTOMATED.test(ua) && !ASSET.test(request.nextUrl.pathname)) {
    event.waitUntil(
      fetch('https://a7s.ai/api/collect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              t: Math.floor(Date.now() / 1000),
              u: request.url,
              ua,
              ip,
              r: request.headers.get('referer') ?? '',
              st: 0, // die Seite ist noch nicht gerendert
            },
          ],
        }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {})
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

export function a7s(key = process.env.A7S_SECRET_KEY) {
  return (req, res, next) => {
    const ua = req.get('user-agent') ?? '';
    const ip = req.ip;
    if (key && ip && AUTOMATED.test(ua) && !ASSET.test(req.path)) {
      const t = Math.floor(Date.now() / 1000);
      res.on('finish', () => {
        fetch('https://a7s.ai/api/collect', {
          method: 'POST',
          headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            events: [
              {
                t,
                u: `${req.protocol}://${req.get('host')}${req.originalUrl}`,
                ua,
                ip,
                r: req.get('referer') ?? '',
                st: res.statusCode,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {});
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
// app.set('trust proxy', 1); // hinter einem Proxy, damit req.ip die Adresse des Clients ist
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

export const a7s = (
  clientIp: (c: Context) => string | undefined,
): MiddlewareHandler => async (c, next) => {
  await next();
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  const ua = c.req.header('user-agent') ?? '';
  if (!key || !AUTOMATED.test(ua) || ASSET.test(c.req.path)) return;
  let ip: string | undefined;
  try {
    ip = clientIp(c);
  } catch {
    return;
  }
  if (!ip) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: c.req.url,
          ua,
          ip,
          r: c.req.header('referer') ?? '',
          st: c.res.status,
        },
      ],
    }),
    signal: AbortSignal.timeout(5000),
  }).catch(() => {});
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

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    const ua = request.headers.get('user-agent') ?? '';
    const { pathname } = new URL(request.url);
    const ip = request.headers.get('cf-connecting-ip');
    if (env.A7S_SECRET_KEY && ip && AUTOMATED.test(ua) && !ASSET.test(pathname)) {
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
                u: request.url,
                ua,
                ip,
                r: request.headers.get('referer') ?? '',
                st: response.status,
              },
            ],
          }),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {})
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
