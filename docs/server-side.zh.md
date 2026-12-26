---
title: 服务端采集
description: 在服务端或边缘统计那些不执行 JavaScript 的 AI 爬虫和 AI 助手。
---

[网址隐私保护](/zh/docs/privacy-options) · 浏览器里的网址过滤不适用于服务端请求。请在构造上报内容前精简页面网址和来源网址，移除敏感路径和值，并检查自定义属性。

AI 公司的爬虫，以及为了回答某个问题实时读取页面的 AI 助手，下载完 HTML 就走了，从不执行 A7s 脚本。但你的服务器，或者它前面的边缘节点，能看到每一个这样的请求。在那里加几行代码，就能把它们上报给 A7s。

## 工作方式

你的代码检查每个请求。如果 User-Agent 看起来像自动化客户端，或者请求携带了包含 Agent 网址的 `Signature-Agent` 请求头，就给 A7s 发一条简短的记录：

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

一次请求最多带 500 个事件，大小不超过 256 KB。A7s 返回 `202`，并说明收下了多少，比如 `{"accepted": 3, "dropped": 0}`。如果有没收下的，`reasons` 会说明原因（见[检查一下](#检查一下)）。同一站点每分钟超过 600 个请求时，会返回 `429`，并带上 `Retry-After` 请求头。这个限制按站点计算，与请求来自哪个地址无关，所以即使你的服务器与其他客户共用地址（比如 Cloudflare Worker 或无服务器函数），也有自己的额度。高流量站点如果每分钟自动化请求接近 600 次，可在常驻服务中按批聚合发送（每次最多 500 条事件），或改用 [Cloudflare 集成](/zh/docs/integrations#cloudflare)。密钥错误的请求返回 `401`；同一地址每分钟发出超过 60 个这样的请求后，返回 `429`。

付款、续费和退款也发到这个接口，愿意的话可以放在同一个请求里，见[收入](/zh/docs/revenue)。

每个客户端是什么由 A7s 判断：AI 爬虫、实时读取页面的 AI 助手、AI Agent，还是其他机器人。判定为真人的请求会被丢弃，因为真人已经由脚本统计了。IP 地址用来帮助区分客户端，不会被保存。

## 密钥

`Authorization` 使用站点的服务端密钥（`a7s_sk_…`）。在控制台建站时只显示一次，MCP 不会返回密钥。先检查部署环境是否已配置。在站点设置中生成新密钥会使旧密钥失效。只从服务端环境变量 `A7S_SECRET_KEY` 读取，切勿写入前端代码或仓库。

## 示例上报哪些请求

下面的示例都遵循同一套过滤规则。`AUTOMATED` 匹配值得上报的 User-Agent，不会匹配普通浏览器；收到的请求再由 A7s 用它自己更完整的名单来分类。`SIGNATURE_AGENT` 还会放行在 `Signature-Agent` 头中声明带引号网址的请求（清洗后作为 `sa` 上报），避免漏掉使用普通浏览器 User-Agent 的 AI Agent。所有示例仅上报 `GET` 和 `HEAD` 请求，默认仅发送不含查询参数的 `origin + pathname`。`ASSET` 跳过图片、脚本和样式文件，同时保留 `robots.txt`、站点地图和 `llms.txt`，因为 AI 爬虫会读它们。`SKIP_PATH` 跳过 `/api/` 接口和常见漏洞扫描探测路径，Next.js 示例还会跳过路由 prefetch 请求。

按运行时选用示例，合并到现有中间件，保留路由和权限检查。仅在运行时支持时使用 `waitUntil`。Express 使用 `finish` 事件。上报在后台执行，超时为 5 秒，不影响正常响应。如果 A7s 拒收，示例会把状态码和说明写进你的日志。

只采用托管平台或可信反向代理设置且客户端无法伪造的单值 IP，拒绝包含逗号或空白字符的值，切勿回退读取 `X-Forwarded-For` 首项。Next.js 示例读取直接面向公网的 Vercel 写入的单值 `x-real-ip`；如果站点前面套了 Cloudflare 橙云代理，请改用下方的 Cloudflare Worker 示例；自托管部署请改读外层反向代理无条件覆写的单值可信请求头（例如 `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`），切勿使用 `request.ip`（详见[第一方代理模板](/zh/docs/script)）。Hono 示例需要传入按当前运行时读取可信单值地址的函数。地址缺失或非单值时跳过上报。

## Next.js

放在项目根目录的 `proxy.ts` 里。Next.js 16 之前，文件名是 `middleware.ts`，函数名是 `middleware`。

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
  // 访客实际访问的域名：自己部署 Next.js 时，nextUrl.origin 可能是 localhost 或容器名。
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // 仅适用于直接面向公网的 Vercel（切勿回退取 x-forwarded-for.split(',')[0]）。
  // 若套了 Cloudflare 橙云，请改用 Cloudflare Worker 示例；自托管请改读反代无条件覆写的单值头。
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
              st: 0, // 此时页面还没有渲染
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
// app.set('trust proxy', 1); // 按实际可信代理层数填写（切勿设为 `true`），让 req.ip 取到客户端地址
app.use(a7s());
```

## Hono

适用于 Node.js、Bun、Deno 和 Cloudflare Workers。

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
    // Node.js、Bun 和 Deno 没有执行上下文，请求会自己完成。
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

把 Worker 部署在网站前面的路由上（比如 `example.com/*`）。它把每个请求转给你的源站，同时上报其中的自动化请求。如果你的网站本身就是一个 Worker，把同样几行加进它的 `fetch` 处理函数即可。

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
    // 保持 Cloudflare Pseudo IPv4 的 "Overwrite headers" 关闭，确保 cf-connecting-ip 为真实客户端 IP。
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

把密钥存成 Worker 的 secret，比如用 `wrangler secret put A7S_SECRET_KEY`。

## 检查一下

部署后，用爬虫的 User-Agent 请求一个页面：

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

然后打开这个站点的仪表盘，切换到 AI：这次请求就在里面。

没看到？先看服务器日志。A7s 拒收时，示例会写一行以 `A7s` 开头的日志，带上状态码和修改办法。`401` 表示 `A7S_SECRET_KEY` 没有设置、不完整，或者填成了别的密钥。

返回 `202` 时，也可能有事件没收下。测试时可以把返回内容打印一次。`reasons` 会按原因列出数量，比如 `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`：

| 原因 | 含义 |
| --- | --- |
| `wrong_host` | `u` 里的域名不是站点域名、子域名或别名。请发送对外的域名，或在站点设置的“附加域名（别名）”里加上它。 |
| `human_on_collect` | 这次请求看起来是真人访问。真人由脚本统计，所以这是正常的。 |
| `bad_timestamp` | `t` 早于 7 天前，或比当前时间超前 5 分钟以上。 |
| `invalid` | 缺少字段，或字段格式不对。 |
| `paused`、`fair_use` | 你的工作区已达到本月上限。 |
| `buffer_full` | A7s 当时暂时收不下这个事件。 |

发到 `/api/collect` 的 `localhost`、内网地址和不含点的主机名，都会算作站点自己的域名。
