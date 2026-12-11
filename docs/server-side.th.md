---
title: การเก็บข้อมูลฝั่งเซิร์ฟเวอร์
description: นับการเข้าชมจากครอว์เลอร์และผู้ช่วย AI ที่ไม่รัน JavaScript โดยเก็บจากเซิร์ฟเวอร์หรือ edge ของคุณ
---

โปรแกรมจากบริษัท AI และผู้ช่วยที่ดึงข้อมูลจากหน้าเว็บเพื่อตอบคำถามของผู้ใช้งาน จะดาวน์โหลดไฟล์ HTML ของคุณ และจากไป โปรแกรมเหล่านี้จะไม่รันสคริปต์ A7s แต่อย่างใด เซิร์ฟเวอร์ของคุณ หรือเซิร์ฟเวอร์ที่อยู่ด้านหน้า จะยังคงรับคำขอเหล่านั้น และโค้ดบางส่วนสามารถส่งข้อมูลเหล่านั้นไปยัง A7s ได้

## หลักการทำงานคือ

โค้ดของคุณตรวจสอบทุกคำขอ เมื่อ User-Agent ดูเป็นไคลเอนต์อัตโนมัติ โค้ดจะส่งบันทึกสั้น ๆ ไปยัง A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| ฟิลด์ | ความหมาย |
| --- | --- |
| `t` | เวลาที่คำขอมาถึง เป็นจำนวนวินาทีนับจากปี 1970 (เวลา Unix) หากไม่ระบุจะใช้เวลาปัจจุบัน ย้อนหลังได้ไม่เกิน 7 วัน |
| `u` | ที่อยู่เต็มรูปแบบที่ต้องการ |
| `ua` | หัวข้อ `User-Agent` |
| `ip` | ที่อยู่ IP ของผู้ใช้งาน |
| `r` | ส่วนหัว `Referer` หรือสตริงว่าง |
| `st` | สถานะการตอบกลับ ค่าที่ส่งคือ `0` หรือไม่ส่งก็ได้ เมื่อโค้ดของคุณทำงานก่อนที่การตอบกลับจะได้รับ |
| `sa` | ส่วนหัวคำขอเพิ่มเติม `Signature-Agent` (สูงสุด 256 ตัวอักษร, ไม่มีตัวอักษรควบคุม; `signatureAgent` ก็สามารถใช้ได้) เพื่อช่วยในการจำแนกประเภทตัวแทน AI |

หนึ่งคำขอส่งได้สูงสุด 500 เหตุการณ์และมีขนาดไม่เกิน 256 KB A7s ตอบ `202` พร้อมจำนวนที่เก็บ เช่น `{"accepted": 3, "dropped": 0}` หากเว็บไซต์หนึ่งได้รับมากกว่า 600 คำขอต่อนาที ระบบจะตอบ `429` พร้อมเฮดเดอร์ `Retry-After` โดยนับตามเว็บไซต์ไม่ว่าคำขอมาจากที่ใด เซิร์ฟเวอร์ที่ใช้ IP ร่วมกับลูกค้ารายอื่น เช่น Cloudflare Worker หรือฟังก์ชัน serverless จึงมีโควตาของตนเอง คำขอที่ใช้คีย์ลับผิดจะได้รับ `401` และเปลี่ยนเป็น `429` เมื่อ IP หนึ่งส่งคำขอที่ใช้คีย์ผิดเกิน 60 ครั้งต่อนาที

ปลายทางเดียวกันนี้รับข้อมูลการชำระเงิน การต่ออายุ และการคืนเงิน โดยส่งรวมในคำขอเดียวกันได้ ดู [รายได้](/th/docs/revenue)

A7s ตัดสินว่าลูกค้าแต่ละรายคืออะไร: เป็นโปรแกรมค้นหาด้วย AI, เป็นผู้ช่วย AI ที่ดึงข้อมูลจากหน้าเว็บแบบเรียลไทม์, เป็นตัวแทน AI, หรือเป็นบอทอื่นๆ คำขอที่มาจากผู้คนจะถูกละเว้น เนื่องจากสคริปต์ได้นับจำนวนผู้คนอยู่แล้ว ที่อยู่ IP ช่วยในการแยกแยะลูกค้า และจะไม่ถูกเก็บรักษา

## คีย์ลับ

เฮดเดอร์ `Authorization` ใช้คีย์ลับของเว็บไซต์ที่ขึ้นต้นด้วย `a7s_sk_` A7s แสดงคีย์เพียงครั้งเดียวเมื่อเพิ่มเว็บไซต์ คุณสร้างคีย์ใหม่ในการตั้งค่าเว็บไซต์ได้ ซึ่งจะทำให้คีย์เดิมใช้ไม่ได้ เก็บคีย์ในตัวแปรสภาพแวดล้อม (ตัวอย่างอ่านจาก `A7S_SECRET_KEY`) ห้ามใส่ในโค้ดที่ทำงานในเบราว์เซอร์หรือในคลังโค้ด

## ตัวอย่างที่ส่งมาคือ

ตัวอย่างทั้งหมดด้านล่างนี้ใช้รูปแบบเดียวกันสองรูปแบบ `AUTOMATED` จะจับคู่กับ user agents ที่มีคุณค่าและไม่ใช่เบราว์เซอร์ทั่วไปเท่านั้น A7s จะจัดประเภทสิ่งที่ได้รับโดยใช้รายการที่ยาวขึ้นของตัวเอง `ASSET` จะข้ามรูปภาพ, สคริปต์ และสไตล์ แต่ไม่ใช่ `robots.txt`, แผนผังเว็บไซต์ หรือ `llms.txt` ซึ่งเป็นสิ่งที่ crawler ที่ใช้ AI อ่าน

แต่ละตัวอย่างจะถูกส่งหลังจากที่คำขอได้รับการจัดการแล้ว จะหยุดทำงานหลังจาก 5 วินาที และละเว้นข้อผิดพลาด ดังนั้น หาก A7s ทำงานช้าหรือไม่สามารถเชื่อมต่อได้ จะไม่ส่งผลกระทบต่อเว็บไซต์ของคุณ

## Next.js

ใน `proxy.ts` ซึ่งเป็นส่วนเริ่มต้นของโครงการ ก่อนที่จะใช้ Next.js 16 ไฟล์มีชื่อ `middleware.ts` และฟังก์ชันถูกเรียกใช้ด้วย `middleware`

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
app.set('trust proxy', 1); // behind one proxy, so that req.ip is the client's address
app.use(a7s());
```

## Hono

สามารถทำงานบน Node.js, Bun, Deno และ Cloudflare Workers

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

## Cloudflare Worker

Worker บนเส้นทางหน้าเว็บไซต์ของคุณ (เช่น `example.com/*`) ส่งต่อทุกคำขอไปยังเซิร์ฟเวอร์ต้นทางและรายงานคำขอจากไคลเอนต์อัตโนมัติ หากเว็บไซต์ของคุณเป็น Worker อยู่แล้ว ให้เพิ่มโค้ดเดียวกันในตัวจัดการ `fetch`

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

เก็บคีย์เป็น secret ของ Worker เช่น ใช้ `wrangler secret put A7S_SECRET_KEY`

## ตรวจสอบ

หลังจากที่คุณได้ติดตั้งแล้ว กรุณาขอหน้าเว็บที่มี User-Agent ของโปรแกรมสแกนเว็บ

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

จากนั้นเปิดแดชบอร์ดของเว็บไซต์ และเลือกไปที่ส่วน "AI" ซึ่งจะพบคำขอ
