---
title: Pengumpulan data di sisi server
description: Hitung jumlah crawler dan asisten AI yang tidak menjalankan JavaScript, baik dari server Anda maupun dari edge.
---

Program-program dari perusahaan AI, dan asisten yang mengambil halaman untuk menjawab pertanyaan seseorang, akan mengunduh HTML Anda dan kemudian berhenti. Mereka tidak pernah menjalankan skrip A7s. Server Anda, atau perangkat di depannya, masih melihat setiap permintaan tersebut, dan beberapa baris kode dapat mengirimkannya ke A7s.

## Bagaimana cara kerjanya

Kode Anda memeriksa setiap permintaan. Ketika agen pengguna terlihat otomatis, kode tersebut mengirimkan catatan singkat ke A7s:

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| Bidang | Makna |
| --- | --- |
| `t` | Ketika permintaan diterima, dalam hitungan detik sejak tahun 1970 (waktu Unix). Saat ini, permintaan tersebut tidak aktif; paling lama 7 hari. |
| `u` | Alamat lengkap yang diminta. |
| `ua` | Header `User-Agent`. |
| `ip` | Alamat IP dari klien. |
| `r` | Header `Referer`, atau string kosong. |
| `st` | Status respons. Kirim `0`, atau biarkan kosong, ketika kode Anda berjalan sebelum respons diterima. |
| `sa` | Header permintaan opsional `Signature-Agent` (hingga 256 karakter, tanpa karakter kontrol; `signatureAgent` juga diterima) untuk membantu klasifikasi agen AI. |

Satu permintaan dapat membawa hingga 500 kejadian dan maksimal 256 KB. A7s menjawab `202` dengan apa yang disimpan, misalnya `{"accepted": 3, "dropped": 0}`. Lebih dari 600 permintaan per menit untuk satu situs web dijawab `429`, dengan header `Retry-After`, dari mana pun asalnya, sehingga sebuah server yang alamatnya dibagikan oleh pelanggan lain (seperti Cloudflare Worker, fungsi tanpa server) memiliki batas sendiri. Permintaan dengan kunci rahasia yang salah dijawab `401`, dan `429` jika satu alamat mengirimkan lebih dari 60 permintaan dalam satu menit.

Titik akhir yang sama digunakan untuk menerima pembayaran, perpanjangan, dan pengembalian dana, dalam satu permintaan, jika Anda mau; lihat [Pendapatan](/id/docs/revenue).

A7s menentukan jenis setiap klien: yaitu, sebuah crawler AI, asisten AI yang mengambil halaman secara langsung, agen AI, atau bot lainnya. Permintaan yang berasal dari manusia akan diabaikan, karena skrip sudah dapat mengidentifikasi manusia. Alamat IP membantu membedakan klien dan tidak disimpan.

## Kunci rahasia

Header `Authorization` berisi kunci rahasia situs, yang dimulai dengan `a7s_sk_`. A7s menampilkannya sekali, saat Anda menambahkan situs tersebut. Anda dapat membuat yang baru di pengaturan situs, yang akan menggantikan yang lama. Simpan di variabel lingkungan (contohnya seperti `A7S_SECRET_KEY`), tetapi jangan di dalam kode yang berjalan di browser dan jangan di repositori Anda.

## Apa yang dikirimkan oleh contoh-contoh tersebut

Semua contoh di bawah menggunakan dua pola yang sama. `AUTOMATED` mencocokkan agen pengguna yang layak untuk dikirim dan bukan browser biasa; A7s mengklasifikasikan apa yang diterima dengan daftar sendiri yang lebih panjang. `ASSET` melewati gambar, skrip, dan gaya, tetapi tidak `robots.txt`, peta situs, atau `llms.txt`, yang dibaca oleh crawler AI.

Setiap contoh mengirimkan setelah permintaan diproses, berhenti setelah 5 detik, dan mengabaikan kesalahan. Oleh karena itu, jika ada perangkat A7s yang lambat atau tidak terhubung, hal tersebut tidak akan memperlambat atau merusak situs Anda.

## Next.js

Pada `proxy.ts` di bagian dasar proyek. Sebelum Next.js 16, file tersebut adalah `middleware.ts` dan fungsi tersebut bernama `middleware`.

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

## Menyatakan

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

Berfungsi pada Node.js, Bun, Deno, dan Cloudflare Workers.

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

## Pekerja Cloudflare

Seorang pekerja di rute yang berada di depan lokasi Anda (misalnya `example.com/*`) akan meneruskan setiap permintaan ke origin Anda dan melaporkan permintaan yang otomatis. Jika situs Anda sendiri adalah seorang pekerja, tambahkan baris yang sama ke handler `fetch`-nya.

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

Simpan kunci tersebut sebagai rahasia dari Worker, misalnya dengan `wrangler secret put A7S_SECRET_KEY`.

## Periksa

Setelah Anda melakukan penyebaran, minta halaman dengan *user agent* dari *crawler*:

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

Kemudian, buka dasbor situs tersebut dan pilih opsi "AI": permintaan tersebut sudah ada.
