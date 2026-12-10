---
title: Coleta no servidor
description: Conte os rastreadores e assistentes de IA que nunca executam JavaScript, a partir do seu servidor ou da borda.
---

Rastreadores de empresas de IA e assistentes que carregam uma página para responder à pergunta de alguém baixam o seu HTML e vão embora. Eles nunca executam o script do A7s. Mesmo assim, o seu servidor, ou a borda à frente dele, vê cada uma dessas requisições, e algumas linhas de código ali podem informá-las ao A7s.

## Como funciona

O seu código examina cada requisição. Quando o user agent parece automatizado, ele envia um registro curto ao A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Campo | Significado |
| --- | --- |
| `t` | Quando a requisição chegou, em segundos desde 1970 (tempo Unix). O momento atual, se ausente; no máximo 7 dias atrás. |
| `u` | O endereço completo que foi solicitado. |
| `ua` | O cabeçalho `User-Agent`. |
| `ip` | O endereço IP do cliente. |
| `r` | O cabeçalho `Referer`, ou uma string vazia. |
| `st` | O status da resposta. Envie `0`, ou omita o campo, quando o seu código roda antes de a resposta existir. |

Uma requisição leva até 500 eventos e no máximo 256 KB. O A7s responde `202` com o que manteve, por exemplo `{"accepted": 3, "dropped": 0}`. Mais de 600 requisições por minuto para um mesmo site recebem `429`, com um cabeçalho `Retry-After`, venham de onde vierem; por isso um servidor cujo endereço outros clientes compartilham (um Cloudflare Worker, uma função serverless) tem a sua própria cota. Requisições com uma chave secreta errada recebem `401`, e `429` quando um mesmo endereço envia mais de 60 delas em um minuto.

O mesmo endpoint aceita pagamentos, renovações e reembolsos, na mesma requisição se você quiser; veja [Receita](/pt/docs/revenue).

O A7s decide o que é cada cliente: um rastreador de IA, um assistente de IA lendo uma página em tempo real, um agente de IA ou outro bot. Requisições que se revelam vindas de pessoas são descartadas, porque o script já conta as pessoas. O endereço IP ajuda a distinguir os clientes e não é armazenado.

## A chave secreta

O cabeçalho `Authorization` leva a chave secreta do site, que começa com `a7s_sk_`. O A7s mostra essa chave uma única vez, quando você adiciona o site. Você pode gerar uma nova nas configurações do site, o que desativa a antiga. Guarde-a em uma variável de ambiente (os exemplos leem `A7S_SECRET_KEY`), nunca em código que roda no navegador e nunca no seu repositório.

## O que os exemplos enviam

Todos os exemplos abaixo usam os mesmos dois padrões. `AUTOMATED` reconhece os user agents que vale a pena enviar e nenhum navegador comum; o A7s classifica o que chega com a sua própria lista, mais longa. `ASSET` ignora imagens, scripts e estilos, mas não `robots.txt`, sitemaps ou `llms.txt`, que os rastreadores de IA leem.

Cada exemplo envia depois que a requisição é tratada, desiste após cinco segundos e ignora erros, para que um A7s lento ou fora do ar nunca deixe o seu site lento nem o quebre.

## Next.js

Em `proxy.ts`, na raiz do projeto. Antes do Next.js 16, o arquivo é `middleware.ts` e a função se chama `middleware`.

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const key = process.env.A7S_SECRET_KEY;
  const ua = request.headers.get('user-agent') ?? '';
  if (key && AUTOMATED.test(ua) && !ASSET.test(request.nextUrl.pathname)) {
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
              // Na Vercel, o primeiro endereço é o do cliente. Atrás de outro
              // proxy, use o cabeçalho que esse proxy define.
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
              r: request.headers.get('referer') ?? '',
              st: 0, // a página ainda não foi renderizada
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
    if (key && AUTOMATED.test(ua) && !ASSET.test(req.path)) {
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
                ip: req.ip ?? '',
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
app.set('trust proxy', 1); // atrás de um proxy, para que req.ip seja o endereço do cliente
app.use(a7s());
```

## Hono

Funciona em Node.js, Bun, Deno e Cloudflare Workers.

```ts
import type { MiddlewareHandler } from 'hono';
import { env } from 'hono/adapter';

const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export const a7s = (): MiddlewareHandler => async (c, next) => {
  await next();
  const key = env<{ A7S_SECRET_KEY?: string }>(c).A7S_SECRET_KEY;
  const ua = c.req.header('user-agent') ?? '';
  if (!key || !AUTOMATED.test(ua) || ASSET.test(c.req.path)) return;
  const sent = fetch('https://a7s.ai/api/collect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      events: [
        {
          t: Math.floor(Date.now() / 1000),
          u: c.req.url,
          ua,
          ip:
            c.req.header('cf-connecting-ip') ??
            c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ??
            '',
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
    // Node.js, Bun e Deno não têm contexto de execução; a requisição termina sozinha.
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## Cloudflare Worker

Um Worker em uma rota à frente do seu site (por exemplo `example.com/*`) repassa cada requisição para o seu servidor de origem e informa as automatizadas. Se o seu site já é um Worker, adicione as mesmas linhas ao handler `fetch` dele.

```js
const AUTOMATED =
  /bot|crawl|spider|slurp|scrap|fetch|preview|headless|python|curl|wget|http-?client|okhttp|axios|undici|go-http|java\/|ChatGPT|OpenAI|Claude|Anthropic|Perplexity|GoogleOther|Bytespider|meta-external|Mistral|cohere|DeepSeek/i;
const ASSET = /\.(?:js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm)$/i;

export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request);
    const ua = request.headers.get('user-agent') ?? '';
    const { pathname } = new URL(request.url);
    if (env.A7S_SECRET_KEY && AUTOMATED.test(ua) && !ASSET.test(pathname)) {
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
                ip: request.headers.get('cf-connecting-ip') ?? '',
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

Guarde a chave como um segredo do Worker, por exemplo com `wrangler secret put A7S_SECRET_KEY`.

## Confira

Depois do deploy, solicite uma página com o user agent de um rastreador:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Em seguida, abra o painel do site e selecione IA: a requisição está lá.
