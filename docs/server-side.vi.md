---
title: Thu thập dữ liệu phía máy chủ
description: Đếm số lượng trình duyệt và trợ lý AI không chạy JavaScript, từ máy chủ hoặc điểm cuối của bạn.
---

Các trình duyệt từ các công ty AI, và các trợ lý có chức năng tải một trang để trả lời câu hỏi của ai đó, sẽ tải xuống HTML của bạn và kết thúc. Chúng không bao giờ thực thi script A7s. Máy chủ của bạn, hoặc thiết bị ở phía trước nó, vẫn nhận được tất cả các yêu cầu đó, và một vài dòng mã có thể báo cáo chúng cho A7s.

## Cách hoạt động

Mã của bạn kiểm tra mọi yêu cầu. Khi trình duyệt tự động, nó sẽ gửi một bản ghi ngắn đến A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Lĩnh vực | Ý nghĩa |
| --- | --- |
| `t` | Khi yêu cầu đến, trong vòng vài giây kể từ năm 1970 (thời gian Unix). Hiện tại, nếu không có phản hồi, thời gian tối đa là 7 ngày. |
| `u` | Địa chỉ đầy đủ mà đã được yêu cầu. |
| `ua` | Tiêu đề `User-Agent`. |
| `ip` | Địa chỉ IP của khách hàng. |
| `r` | Tiêu đề `Referer`, hoặc một chuỗi rỗng. |
| `st` | Trạng thái phản hồi. Gửi `0` hoặc bỏ qua khi mã của bạn chạy trước khi phản hồi được nhận. |
| `sa` | Tiêu đề yêu cầu tùy chọn `Signature-Agent` (tối đa 256 ký tự, không bao gồm các ký tự điều khiển; `signatureAgent` cũng được chấp nhận) để hỗ trợ phân loại các tác nhân trí tuệ nhân tạo. |

Một yêu cầu có thể chứa tối đa 500 sự kiện và dung lượng tối đa là 256 KB. A7s trả lời `202` bằng những gì nó lưu trữ, ví dụ `{"accepted": 3, "dropped": 0}`. Hơn 600 yêu cầu mỗi phút cho một trang web được trả lời `429`, với tiêu đề `Retry-After`, từ bất kỳ nguồn nào, vì vậy một máy chủ mà địa chỉ được chia sẻ bởi các khách hàng khác (ví dụ: Cloudflare Worker, hàm không máy chủ) sẽ có giới hạn riêng. Các yêu cầu với khóa bí mật sai sẽ được trả lời `401`, và `429` nếu một địa chỉ gửi hơn 60 yêu cầu trong một phút.

Cùng một điểm cuối (endpoint) có thể xử lý thanh toán, gia hạn và hoàn tiền, tất cả trong cùng một yêu cầu, nếu bạn muốn. Xem [Doanh thu](/vi/docs/revenue).

A7s xác định từng khách hàng thuộc loại nào: trình duyệt AI, trợ lý AI lấy thông tin từ trang web theo thời gian thực, đại lý AI hoặc một bot khác. Các yêu cầu đến từ người dùng sẽ bị bỏ qua, vì script đã tự động nhận diện người dùng. Địa chỉ IP giúp phân biệt các khách hàng và không được lưu trữ.

## Khóa bí mật

Tiêu đề `Authorization` chứa khóa bí mật của trang web, bắt đầu bằng `a7s_sk_`. A7s hiển thị nó một lần khi bạn thêm trang web. Bạn có thể tạo một khóa mới trong cài đặt của trang web, từ đó loại bỏ khóa cũ. Lưu trữ nó trong một biến môi trường (ví dụ: `A7S_SECRET_KEY`), không bao giờ trong mã chạy trên trình duyệt và không bao giờ trong kho lưu trữ của bạn.

## Những ví dụ này gửi đi điều gì

Tất cả các ví dụ sau đều sử dụng cùng hai mẫu. `AUTOMATED` khớp với các trình duyệt và ứng dụng, nhưng không phải các trình duyệt thông thường; A7s phân loại các nội dung mà nó nhận được, với danh sách dài hơn. `ASSET` bỏ qua hình ảnh, script và kiểu, nhưng không phải `robots.txt`, bản đồ trang web hoặc `llms.txt`, mà các trình duyệt AI đọc.

Mỗi ví dụ sẽ gửi sau khi yêu cầu được xử lý, bỏ qua sau 5 giây và bỏ qua lỗi, do đó, một thiết bị A7s chậm hoặc không kết nối sẽ không làm chậm hoặc gây ra sự cố cho trang web của bạn.

## Next.js

Tại `proxy.ts`, ở phần gốc của dự án. Trước Next.js 16, tệp tin là `middleware.ts` và hàm được gọi là `middleware`.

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
              // On Vercel the first address is the client's. Behind another
              // proxy, use the header that proxy sets.
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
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

## Diễn đạt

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
app.set('trust proxy', 1); // behind one proxy, so that req.ip is the client's address
app.use(a7s());
```

## Hono

Hỗ trợ các nền tảng Node.js, Bun, Deno và Cloudflare Workers.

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
    // Node.js, Bun and Deno have no execution context; the request finishes on its own.
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## Người dùng trên Cloudflare

Một người làm việc trên một tuyến đường phía trước địa điểm của bạn (ví dụ: `example.com/*`) sẽ chuyển tất cả các yêu cầu đến nguồn gốc và báo cáo các yêu cầu tự động. Nếu trang web của bạn cũng là một người làm việc, hãy thêm các dòng tương tự vào trình xử lý `fetch` của nó.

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

Lưu khóa dưới dạng bí mật của Worker, ví dụ như với `wrangler secret put A7S_SECRET_KEY`.

## Kiểm tra

Sau khi bạn triển khai, hãy yêu cầu một trang hiển thị thông tin trình duyệt của trình thu thập dữ liệu (crawler).

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Sau đó, mở trang điều khiển của trang web và chuyển sang phần "AI": yêu cầu đã được thêm.
