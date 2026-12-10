---
title: 服务端采集
description: 在服务端或边缘统计那些不执行 JavaScript 的 AI 爬虫和 AI 助手。
---

AI 公司的爬虫，以及为了回答某个问题实时读取页面的 AI 助手，下载完 HTML 就走了，从不执行 A7s 脚本。但你的服务器，或者它前面的边缘节点，能看到每一个这样的请求。在那里加几行代码，就能把它们上报给 A7s。

## 工作方式

你的代码检查每个请求。如果 User-Agent 看起来像自动化客户端，就给 A7s 发一条简短的记录：

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| 字段 | 含义 |
| --- | --- |
| `t` | 请求到达的时间，Unix 时间戳（秒）。不传就是当前时间；最多 7 天前。 |
| `u` | 被请求的完整地址。 |
| `ua` | `User-Agent` 请求头。 |
| `ip` | 客户端的 IP 地址。 |
| `r` | `Referer` 请求头，没有就传空字符串。 |
| `st` | 响应状态码。如果你的代码在响应生成之前运行，传 `0` 或者不传。 |
| `sa` | 可选的 `Signature-Agent` 请求头（最多 256 字符，不含控制字符；也接受 `signatureAgent`），用于辅助识别声明身份的 AI Agent。 |

一次请求最多带 500 个事件，大小不超过 256 KB。A7s 返回 `202`，并说明收下了多少，比如 `{"accepted": 3, "dropped": 0}`。同一站点每分钟超过 600 个请求时，会返回 `429`，并带上 `Retry-After` 请求头。这个限制按站点计算，与请求来自哪个地址无关，所以即使你的服务器与其他客户共用地址（比如 Cloudflare Worker 或无服务器函数），也有自己的额度。密钥错误的请求返回 `401`；同一地址每分钟发出超过 60 个这样的请求后，返回 `429`。

付款、续费和退款也发到这个接口，愿意的话可以放在同一个请求里，见[收入](/zh/docs/revenue)。

每个客户端是什么由 A7s 判断：AI 爬虫、实时读取页面的 AI 助手、AI Agent，还是其他机器人。判定为真人的请求会被丢弃，因为真人已经由脚本统计了。IP 地址用来帮助区分客户端，不会被保存。

## 密钥

`Authorization` 请求头里放的是站点密钥，以 `a7s_sk_` 开头。添加站点时 A7s 只显示一次。你可以在站点设置里生成新的密钥，旧的随即失效。请把它放在环境变量里（下面的示例读取 `A7S_SECRET_KEY`），绝不要写进在浏览器里运行的代码，也不要提交到仓库。

## 示例上报哪些请求

下面的示例都使用同样的两个正则。`AUTOMATED` 匹配值得上报的 User-Agent，不会匹配普通浏览器；收到的请求再由 A7s 用它自己更完整的名单来分类。`ASSET` 跳过图片、脚本和样式文件，但不跳过 `robots.txt`、站点地图和 `llms.txt`，因为 AI 爬虫会读它们。

每个示例都在请求处理完之后才发送，五秒后放弃，并忽略错误，所以 A7s 慢了或连不上，都不会拖慢或影响你的网站。

## Next.js

放在项目根目录的 `proxy.ts` 里。Next.js 16 之前，文件名是 `middleware.ts`，函数名是 `middleware`。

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
              // 在 Vercel 上，第一个地址就是客户端地址；
              // 如果前面是别的代理，请改用那个代理设置的请求头。
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
              r: request.headers.get('referer') ?? '',
              st: 0, // 此时页面还没有渲染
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
app.set('trust proxy', 1); // 前面有一层代理时，让 req.ip 取到客户端地址
app.use(a7s());
```

## Hono

适用于 Node.js、Bun、Deno 和 Cloudflare Workers。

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
    // Node.js、Bun 和 Deno 没有执行上下文，请求会自己完成。
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## Cloudflare Worker

把 Worker 部署在网站前面的路由上（比如 `example.com/*`）。它把每个请求转给你的源站，同时上报其中的自动化请求。如果你的网站本身就是一个 Worker，把同样几行加进它的 `fetch` 处理函数即可。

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

把密钥存成 Worker 的 secret，比如用 `wrangler secret put A7S_SECRET_KEY`。

## 检查一下

部署后，用爬虫的 User-Agent 请求一个页面：

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

然后打开这个站点的仪表盘，切换到 AI：这次请求就在里面。
