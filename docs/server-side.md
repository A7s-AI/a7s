---
title: Server-side collection
description: Count the AI crawlers and assistants that never run JavaScript, from your server or edge.
---

[URL privacy](/docs/privacy-options) · Browser URL filtering does not cover server requests. Minimize page and referral URLs before building the payload. Omit sensitive paths and values, including in custom properties.

Crawlers from AI companies, and assistants that fetch a page to answer someone's question, download your HTML and leave. They never run the A7s script. Your server, or the edge in front of it, still sees each of those requests, and a few lines of code there can report them to A7s.

## How it works

Your code looks at every request. When the user agent looks automated, or the request carries a `Signature-Agent` header naming an agent URL, it sends a short record to A7s:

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

One request carries up to 500 events and at most 256 KB. A7s answers `202` with what it kept, for example `{"accepted": 3, "dropped": 0}`. When it drops something, `reasons` says why (see [Check it](#check-it)). More than 600 requests a minute for one site are answered `429`, with a `Retry-After` header, from wherever they come, so a server whose address other customers share (a Cloudflare Worker, a serverless function) has its own allowance. High-traffic sites approaching 600 automated requests a minute can batch up to 500 events per request in a long-lived server, or use the [Cloudflare integration](/docs/integrations#cloudflare). Requests with a wrong secret key are answered `401`, and `429` once one address sends more than 60 of them in a minute.

The same endpoint takes payments, renewals and refunds, in the same request if you like; see [Revenue](/docs/revenue).

A7s decides what each client is: an AI crawler, an AI assistant fetching a page live, an AI agent, or another bot. Requests that turn out to come from people are dropped, because the script already counts people. The IP address helps to tell clients apart and is not stored.

## The secret key

The `Authorization` header uses the site's secret key (`a7s_sk_…`). The dashboard shows it once when adding a site. MCP never returns it. If you need a key, check the hosting environment first. Generating a new key in site settings invalidates the old one. Use only the server environment variable `A7S_SECRET_KEY` and keep the key out of browser code and the repository.

## What the examples send

All examples below use the same rules. `AUTOMATED` matches user agents that are worth sending and no ordinary browser; A7s classifies what arrives with its own, longer list. `SIGNATURE_AGENT` also lets through requests with a quoted URL in `Signature-Agent` (sanitized and forwarded as `sa`), so AI agents that send an ordinary browser `User-Agent` are not missed. Every example reports `GET` and `HEAD` requests only and sends `origin + pathname` without query parameters by default. `ASSET` skips images, scripts and styles, while keeping `robots.txt`, sitemaps and `llms.txt`, which AI crawlers read. `SKIP_PATH` skips `/api/` endpoints and common vulnerability-scanner probes, and the Next.js example also skips router prefetch requests.

Merge the matching example into your existing middleware, preserving routing and access checks. Use `waitUntil` only where the runtime provides it. Express uses `finish`. Reporting runs in the background with a five-second timeout and never holds up a page. When A7s refuses a report, the examples write its status and answer to your log.

Use only a single-value client IP that your hosting platform or trusted reverse proxy sets and protects from spoofing, and reject values containing commas or whitespace. Never fall back to the first entry of `X-Forwarded-For`. The Next.js example reads Vercel's single-value `x-real-ip` for deployments facing the public internet directly; if your site sits behind Cloudflare orange cloud, use the Cloudflare Worker example instead; for self-hosted deployments, read the single-value header unconditionally overwritten by your outer reverse proxy (for example `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`) instead of `request.ip` (see [First-party proxy templates](/docs/script)). The Hono example expects a function that reads the trusted single address for your runtime. Skip reporting when the address is missing or not a single value.

## Next.js

In `proxy.ts` at the root of the project. Before Next.js 16 the file is `middleware.ts` and the function is called `middleware`.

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
  // The host the visitor asked for: when you host Next.js yourself, nextUrl.origin can be localhost or a container's name.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // Vercel facing the public internet directly (never fall back to x-forwarded-for.split(',')[0]).
  // Behind Cloudflare orange cloud, use the Cloudflare Worker example; self-hosted, read your proxy's overwritten single-value header.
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
              st: 0, // the page has not been rendered yet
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
// app.set('trust proxy', 1); // set the exact number of trusted proxies (never `true`) so req.ip is the client's address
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
    // Keep Cloudflare Pseudo IPv4 "Overwrite headers" disabled so cf-connecting-ip stays the client's real IP.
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

Store the key as a secret of the Worker, for example with `wrangler secret put A7S_SECRET_KEY`.

## Check it

After you deploy, request a page with a crawler's user agent:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Then open the site's dashboard and switch to AI: the request is there.

Not there? Look at your server's log. When A7s refuses a report, the examples write a line that starts with `A7s`, with the status and what to change. A `401` means that `A7S_SECRET_KEY` is missing, cut off, or another kind of key.

A `202` can also drop events. To see it, log the answer once while you test. `reasons` counts them, for example `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`:

| Reason | What it means |
| --- | --- |
| `wrong_host` | The host in `u` is not the site's domain, a subdomain or an alias. Send the public host, or add the domain under **Additional domains (aliases)** in the site settings. |
| `human_on_collect` | The request looks like a person's. The script counts people, so this is expected. |
| `bad_timestamp` | `t` is more than 7 days old or more than 5 minutes ahead. |
| `invalid` | A field is missing or malformed. |
| `paused`, `fair_use` | Your workspace has reached its limit for this month. |
| `buffer_full` | A7s could not take the event at that moment. |

On `/api/collect`, `localhost`, private addresses and names without a dot count as the site's own domain.
