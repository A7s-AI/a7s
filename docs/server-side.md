---
title: Server-side collection
description: Count the AI crawlers and assistants that never run JavaScript, from your server or edge.
---

[URL privacy](/docs/privacy-options) · Browser URL filtering does not cover server requests. Minimize page and referral URLs before building the payload. Omit sensitive paths and values, including in custom properties.

Crawlers from AI companies, and assistants that fetch a page to answer someone's question, download your HTML and leave. They never run the A7s script. Your server, or the edge in front of it, still sees each of those requests, and a few lines of code there can report them to A7s.

## How it works

Your code looks at every request. When the user agent looks automated, it sends a short record to A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Field | Meaning |
| --- | --- |
| `t` | When the request arrived, in seconds since 1970 (Unix time). Now when absent; at most 7 days old. |
| `u` | The full address that was requested. |
| `ua` | The `User-Agent` header. |
| `ip` | The client's IP address. |
| `r` | The `Referer` header, or an empty string. |
| `st` | The response status. Send `0`, or leave it out, when your code runs before the response exists. |
| `sa` | Optional `Signature-Agent` request header (up to 256 characters, no control characters; `signatureAgent` is also accepted) to aid AI agent classification. |

One request carries up to 500 events and at most 256 KB. A7s answers `202` with what it kept, for example `{"accepted": 3, "dropped": 0}`. More than 600 requests a minute for one site are answered `429`, with a `Retry-After` header, from wherever they come, so a server whose address other customers share (a Cloudflare Worker, a serverless function) has its own allowance. Requests with a wrong secret key are answered `401`, and `429` once one address sends more than 60 of them in a minute.

The same endpoint takes payments, renewals and refunds, in the same request if you like; see [Revenue](/docs/revenue).

A7s decides what each client is: an AI crawler, an AI assistant fetching a page live, an AI agent, or another bot. Requests that turn out to come from people are dropped, because the script already counts people. The IP address helps to tell clients apart and is not stored.

## The secret key

The `Authorization` header uses the site's secret key (`a7s_sk_…`). The dashboard shows it once when adding a site. MCP never returns it. If you need a key, check the hosting environment first. Generating a new key in site settings invalidates the old one. Use only the server environment variable `A7S_SECRET_KEY` and keep the key out of browser code and the repository.

## What the examples send

All examples below use the same two patterns. `AUTOMATED` matches user agents that are worth sending and no ordinary browser; A7s classifies what arrives with its own, longer list. `ASSET` skips images, scripts and styles, but not `robots.txt`, sitemaps or `llms.txt`, which AI crawlers read.

Merge the matching example into your existing middleware, preserving routing and access checks. Use `waitUntil` only where the runtime provides it. Express uses `finish`. Reporting runs in the background with a five-second timeout and ignores delivery errors.

Use only a client IP that your hosting platform or trusted proxy sets and protects from spoofing. The Next.js example assumes Vercel's `x-forwarded-for`. For other deployments, adapt that line instead of using `request.ip`. The Hono example expects a function that reads the verified address for your runtime. Skip reporting when the address is unknown.

## Next.js

In `proxy.ts` at the root of the project. Before Next.js 16 the file is `middleware.ts` and the function is called `middleware`.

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
              st: 0, // the page has not been rendered yet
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
// app.set('trust proxy', 1); // behind one proxy, so that req.ip is the client's address
app.use(a7s());
```

## Hono

Works on Node.js, Bun, Deno and Cloudflare Workers.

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
    // Node.js, Bun and Deno have no execution context; the request finishes on its own.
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

A Worker on a route in front of your site (for example `example.com/*`) passes every request to your origin and reports the automated ones. If your site is itself a Worker, add the same lines to its `fetch` handler.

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

Store the key as a secret of the Worker, for example with `wrangler secret put A7S_SECRET_KEY`.

## Check it

After you deploy, request a page with a crawler's user agent:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Then open the site's dashboard and switch to AI: the request is there.
