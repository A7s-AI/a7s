---
title: 伺服器端採集
description: 在伺服器端或邊緣統計那些不執行 JavaScript 的 AI 爬蟲和 AI 助手。
---

AI 公司的爬蟲，以及為了回答某個問題即時讀取頁面的 AI 助手，下載完 HTML 就走了，從不執行 A7s 指令碼。但你的伺服器，或者它前面的邊緣節點，能看到每一個這樣的請求。在那裡加幾行程式碼，就能把它們上報給 A7s。

## 工作方式

你的程式碼檢查每個請求。如果 User-Agent 看起來像自動化客戶端，就給 A7s 發一條簡短的記錄：

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| 欄位 | 含義 |
| --- | --- |
| `t` | 請求到達的時間，Unix 時間戳（秒）。不傳就是當前時間；最多 7 天前。 |
| `u` | 被請求的完整地址。 |
| `ua` | `User-Agent` 請求頭。 |
| `ip` | 客戶端的 IP 地址。 |
| `r` | `Referer` 請求頭，沒有就傳空字串。 |
| `st` | 響應狀態碼。如果你的程式碼在響應生成之前執行，傳 `0` 或者不傳。 |
| `sa` | 可選的 `Signature-Agent` 請求頭（最多 256 字元，不含控制字元；也接受 `signatureAgent`），用於輔助識別宣告身份的 AI Agent。 |

一次請求最多帶 500 個事件，大小不超過 256 KB。A7s 返回 `202`，並說明收下了多少，比如 `{"accepted": 3, "dropped": 0}`。同一網站每分鐘超過 600 個請求時，會返回 `429`，並帶上 `Retry-After` 請求頭。這個限制按網站計算，與請求來自哪個地址無關，所以即使你的伺服器與其他客戶共用地址（比如 Cloudflare Worker 或無伺服器函式），也有自己的額度。金鑰錯誤的請求返回 `401`；同一地址每分鐘發出超過 60 個這樣的請求後，返回 `429`。

付款、續費和退款也發到這個介面，願意的話可以放在同一個請求裡，見[收入](/zh-Hant/docs/revenue)。

每個客戶端是什麼由 A7s 判斷：AI 爬蟲、即時讀取頁面的 AI 助手、AI Agent，還是其他機器人。判定為真人的請求會被丟棄，因為真人已經由指令碼統計了。IP 地址用來幫助區分客戶端，不會被儲存。

## 金鑰

`Authorization` 請求頭裡放的是網站金鑰，以 `a7s_sk_` 開頭。新增網站時 A7s 只顯示一次。你可以在網站設定裡生成新的金鑰，舊的隨即失效。請把它放在環境變數裡（下面的示例讀取 `A7S_SECRET_KEY`），絕不要寫進在瀏覽器裡執行的程式碼，也不要提交到倉庫。

## 示例上報哪些請求

下面的示例都使用同樣的兩個正則。`AUTOMATED` 匹配值得上報的 User-Agent，不會匹配普通瀏覽器；收到的請求再由 A7s 用它自己更完整的名單來分類。`ASSET` 跳過圖片、指令碼和樣式檔案，但不跳過 `robots.txt`、網站地圖和 `llms.txt`，因為 AI 爬蟲會讀它們。

每個示例都在請求處理完之後才傳送，五秒後放棄，並忽略錯誤，所以 A7s 慢了或連不上，都不會拖慢或影響你的網站。

## Next.js

放在專案根目錄的 `proxy.ts` 裡。Next.js 16 之前，檔名是 `middleware.ts`，函式名是 `middleware`。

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

適用於 Node.js、Bun、Deno 和 Cloudflare Workers。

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

把 Worker 部署在網站前面的路由上（比如 `example.com/*`）。它把每個請求轉給你的源站，同時上報其中的自動化請求。如果你的網站本身就是一個 Worker，把同樣幾行加進它的 `fetch` 處理函式即可。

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

把金鑰存成 Worker 的 secret，比如用 `wrangler secret put A7S_SECRET_KEY`。

## 檢查一下

部署後，用爬蟲的 User-Agent 請求一個頁面：

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

然後開啟這個網站的儀表板，切換到 AI：這次請求就在裡面。
