---
title: การเก็บข้อมูลฝั่งเซิร์ฟเวอร์
description: นับจำนวนโปรแกรม AI ที่ใช้ในการดึงข้อมูลและผู้ช่วยที่ไม่ได้ทำงานกับ JavaScript โดยมาจากเซิร์ฟเวอร์หรืออุปกรณ์ปลายทาง
---

โปรแกรมจากบริษัท AI และผู้ช่วยที่ดึงข้อมูลจากหน้าเว็บเพื่อตอบคำถามของผู้ใช้งาน จะดาวน์โหลดไฟล์ HTML ของคุณ และจากไป โปรแกรมเหล่านี้จะไม่รันสคริปต์ A7s แต่อย่างใด เซิร์ฟเวอร์ของคุณ หรือเซิร์ฟเวอร์ที่อยู่ด้านหน้า จะยังคงรับคำขอเหล่านั้น และโค้ดบางส่วนสามารถส่งข้อมูลเหล่านั้นไปยัง A7s ได้

## หลักการทำงานคือ

โค้ดของคุณตรวจสอบทุกคำขอ เมื่อผู้ใช้งานใช้ระบบอัตโนมัติ โค้ดจะส่งข้อมูลสั้นๆ ไปยัง A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| สนาม | ความหมาย |
| --- | --- |
| `t` | เมื่อมีการร้องขอเกิดขึ้น ภายในไม่กี่วินาที นับจากปี 1970 (เวลา Unix) และปัจจุบัน หากไม่มีการร้องขอ จะเป็นเวลาไม่เกิน 7 วัน |
| `u` | ที่อยู่เต็มรูปแบบที่ต้องการ |
| `ua` | หัวข้อ `User-Agent` |
| `ip` | ที่อยู่ IP ของผู้ใช้งาน |
| `r` | ส่วนหัว `Referer` หรือสตริงว่าง |
| `st` | สถานะการตอบกลับ ค่าที่ส่งคือ `0` หรือไม่ส่งก็ได้ เมื่อโค้ดของคุณทำงานก่อนที่การตอบกลับจะได้รับ |
| `sa` | ส่วนหัวคำขอเพิ่มเติม `Signature-Agent` (สูงสุด 256 ตัวอักษร, ไม่มีตัวอักษรควบคุม; `signatureAgent` ก็สามารถใช้ได้) เพื่อช่วยในการจำแนกประเภทตัวแทน AI |

คำขอหนึ่งสามารถรองรับเหตุการณ์ได้สูงสุด 500 รายการ และมีขนาดข้อมูลไม่เกิน 256 KB คำตอบสำหรับ A7s `202` โดยเฉพาะสิ่งที่เก็บรักษาไว้ `{"accepted": 3, "dropped": 0}`มีการร้องขอมากกว่า 600 ครั้งต่อนาทีสำหรับเว็บไซต์หนึ่ง `429`, พร้อมกับ `Retry-After` ส่วนหัว (header) ไม่ว่ามาจากที่ใดก็ตาม ดังนั้น เซิร์ฟเวอร์ที่มีที่อยู่ซึ่งลูกค้าคนอื่นใช้ (เช่น Cloudflare Worker หรือฟังก์ชันแบบไรเซิร์ฟ) จะมีสิทธิ์ใช้งานของตัวเอง หากมีการส่งคำขอพร้อมคีย์ลับที่ไม่ถูกต้อง `401`, และ `429` เมื่อมีที่อยู่ที่หนึ่งส่งข้อมูลมากกว่า 60 ที่ในหนึ่งนาที

จุดปลายทางเดียวกันนี้สามารถใช้สำหรับการรับชำระเงิน, การต่ออายุ และการคืนเงิน หากคุณต้องการ ראהที่ [รายได้](/th/docs/revenue)]

A7s ตัดสินว่าลูกค้าแต่ละรายคืออะไร: เป็นโปรแกรมค้นหาด้วย AI, เป็นผู้ช่วย AI ที่ดึงข้อมูลจากหน้าเว็บแบบเรียลไทม์, เป็นตัวแทน AI, หรือเป็นบอทอื่นๆ คำขอที่มาจากผู้คนจะถูกละเว้น เนื่องจากสคริปต์ได้นับจำนวนผู้คนอยู่แล้ว ที่อยู่ IP ช่วยในการแยกแยะลูกค้า และจะไม่ถูกเก็บรักษา

## กุญแจสำคัญ

ส่วนหัว `Authorization` จะมีคีย์ลับของเว็บไซต์ ซึ่งเริ่มต้นด้วย `a7s_sk_` A7s จะแสดงให้เห็นเมื่อคุณเพิ่มเว็บไซต์นี้ คุณสามารถสร้างคีย์ใหม่ได้ในส่วนการตั้งค่าของเว็บไซต์ ซึ่งจะแทนที่คีย์เดิม เก็บไว้ในตัวแปรสภาพแวดล้อม (ตัวอย่างเช่น `A7S_SECRET_KEY`) ห้ามเก็บไว้ในโค้ดที่ทำงานในเบราว์เซอร์ และห้ามเก็บไว้ใน repository ของคุณ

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

## แสดงออก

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

## โฮโน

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

## Worker ของ Cloudflare

พนักงานที่อยู่ในเส้นทางด้านหน้าไซต์ของคุณ (เช่น `example.com/*`) จะส่งคำขอทั้งหมดไปยังไซต์ของคุณ และรายงานคำขอที่ทำงานโดยอัตโนมัติ หากไซต์ของคุณเป็นพนักงานด้วย ให้เพิ่มบรรทัดเดียวกันลงใน `fetch` handler ของไซต์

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

เก็บกุญแจไว้เป็นความลับของ Worker ตัวหนึ่ง โดยตัวอย่างเช่น เก็บไว้ใน `wrangler secret put A7S_SECRET_KEY`

## ตรวจสอบ

หลังจากที่คุณได้ติดตั้งแล้ว กรุณาขอหน้าเว็บที่มี User-Agent ของโปรแกรมสแกนเว็บ

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

จากนั้นเปิดแดชบอร์ดของเว็บไซต์ และเลือกไปที่ส่วน "AI" ซึ่งจะพบคำขอ
