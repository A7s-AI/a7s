---
title: サーバーサイド計測
description: JavaScript を実行しない AI クローラーや AI アシスタントを、サーバーやエッジで計測します。
---

[URL のプライバシー](/ja/docs/privacy-options) · ブラウザの URL フィルターはサーバーリクエストには適用されません。送信前にページと参照元の URL を必要最小限に絞り、カスタムプロパティも含めて機密性のあるパスや値を除いてください。

AI 企業のクローラーや、誰かの質問に答えるためにページを取得する AI アシスタントは、HTML をダウンロードしたら去っていきます。A7s のスクリプトを実行することはありません。それでも、サーバーやその手前のエッジには、そうしたリクエストが 1 件ずつ届いています。そこに数行のコードを加えれば、それらを A7s に送信できます。

## しくみ

コードがすべてのリクエストを調べ、ユーザーエージェントが自動化されたクライアントのものに見えるか、エージェントの URL を示す `Signature-Agent` ヘッダーが付いている場合に、短い記録を A7s に送ります。

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| フィールド | 意味 |
| --- | --- |
| `t` | リクエストが届いた日時。1970 年からの秒数（Unix 時間）です。省略すると現在時刻になります。最大 7 日前まで。 |
| `u` | リクエストされた完全なアドレス。 |
| `ua` | `User-Agent` ヘッダー。 |
| `ip` | クライアントの IP アドレス。 |
| `r` | `Referer` ヘッダー。ない場合は空文字列。 |
| `st` | レスポンスのステータス。レスポンスができる前にコードが動く場合は、`0` を送るか省略します。 |
| `sa` | 任意の `Signature-Agent` リクエストヘッダー（最大 256 文字、制御文字なし。`signatureAgent` も可）。AI エージェントの分類に役立てます。 |

1 回のリクエストで送れるのは最大 500 イベント、256 KB までです。A7s は `202` を返し、受け付けた件数を示します（例：`{"accepted": 3, "dropped": 0}`）。受け付けなかったものがあれば、`reasons` に理由が入ります（[確認する](#確認する)を参照）。1 つのサイトに対して 1 分間に 600 を超えるリクエストがあると、送信元がどこであっても、`Retry-After` ヘッダー付きの `429` を返します。そのため、他の顧客とアドレスを共有しているサーバー（Cloudflare Worker やサーバーレス関数など）でも、サイトごとに独自の上限で数えられます。自動化リクエストが毎分 600 件に近づく大規模サイトでは、常駐サーバー側で 1 リクエスト最大 500 イベントにまとめて送信するか、[Cloudflare 連携](/ja/docs/integrations#cloudflare)を利用してください。シークレットキーが間違っているリクエストには `401` を返し、1 つのアドレスから 1 分間に 60 を超えて送られると `429` を返します。

同じエンドポイントで支払い、更新、返金も受け付けます。同じリクエストにまとめてもかまいません。[収益](/ja/docs/revenue)を参照してください。

各クライアントが何者か、つまり AI クローラーか、ページをその場で取得する AI アシスタントか、AI エージェントか、その他のボットかは A7s が判定します。人間からのものと判明したリクエストは破棄します。人間はすでにスクリプトで数えているからです。IP アドレスはクライアントの見分けに使いますが、保存はしません。

## シークレットキー

`Authorization` ヘッダーにはサイトのシークレットキー（`a7s_sk_…`）を使います。ダッシュボードでサイトを追加した際に一度だけ表示され、MCP からは返されません。まずデプロイ先の環境設定を確認してください。サイト設定で再発行すると古いキーは無効になります。サーバーの環境変数 `A7S_SECRET_KEY` からのみ読み取り、ブラウザ用のコードやリポジトリには含めないでください。

## 例で送信するもの

以下の例では、どれも同じルールを使います。`AUTOMATED` は、送信する価値のあるユーザーエージェントに一致し、通常のブラウザには一致しません。届いたリクエストは、A7s が独自のより長いリストで分類します。`SIGNATURE_AGENT` は、`Signature-Agent` ヘッダーに引用符付き URL を含むリクエストも通過させ（整形して `sa` として送信）、通常のブラウザ `User-Agent` を使う AI エージェントを取りこぼさないようにします。すべての例は `GET` と `HEAD` のみを計測し、プライバシー保護のため既定でクエリ文字列を除いた `origin + pathname` を送ります。`ASSET` は画像、スクリプト、スタイルシートを除外しつつ、AI クローラーが読む `robots.txt`、サイトマップ、`llms.txt` は残します。`SKIP_PATH` は `/api/` や一般的な脆弱性スキャナーの探索パスを除外し、Next.js の例ではルーターの prefetch リクエストも除外します。

実行環境に合う例を既存のミドルウェアに組み込み、ルーティングやアクセス制御を維持します。`waitUntil` は対応する環境でのみ使います。Express では `finish` を使います。送信はバックグラウンドで行い、5 秒でタイムアウトし、ページの表示を遅らせません。A7s が受け付けなかったときは、ステータスと応答をログに書き出します。

ホスティング環境または信頼できるリバースプロキシが設定し、利用者が偽装できない単一値の IP のみ使用し、カンマや空白を含む値は拒否します。`X-Forwarded-For` の先頭要素には絶対にフォールバックしないでください。Next.js の例では、インターネットに直接公開されている Vercel が設定する単一値の `x-real-ip` を読み取ります。前面に Cloudflare のオレンジクラウドがある場合は Cloudflare Worker の例を使ってください。セルフホスト環境では `request.ip` ではなく、外側のリバースプロキシが無条件に上書きする単一値ヘッダー（例：`A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`）を読み取ります（[ファーストパーティプロキシのテンプレート](/ja/docs/script)を参照）。Hono では環境に応じて信頼できる単一アドレスを取得する関数を渡します。アドレスが不明または単一値でない場合は送信を省略します。

## Next.js

プロジェクトのルートにある `proxy.ts` に書きます。Next.js 16 より前のバージョンでは、ファイル名は `middleware.ts`、関数名は `middleware` です。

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
  // 訪問者が実際にアクセスしたホスト。Next.js を自分でホストすると、nextUrl.origin は localhost やコンテナ名になることがある。
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // インターネットに直接公開されている Vercel 向け（x-forwarded-for.split(',')[0] にはフォールバックしない）。
  // Cloudflare のオレンジクラウド配下では Cloudflare Worker の例を使い、セルフホストではプロキシが上書きする単一値ヘッダーを読む。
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
              st: 0, // この時点ではまだページをレンダリングしていない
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
// app.set('trust proxy', 1); // 信頼できるプロキシの正確な段数を指定する（`true` は不可）。req.ip がクライアントのアドレスになる
app.use(a7s());
```

## Hono

Node.js、Bun、Deno、Cloudflare Workers で動きます。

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
    // Node.js、Bun、Deno には実行コンテキストがない。リクエストはそのまま完了する。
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

サイトの手前のルート（例：`example.com/*`）に置いた Worker が、すべてのリクエストをオリジンに渡しつつ、自動化されたクライアントからのリクエストを送信します。サイト自体が Worker の場合は、その `fetch` ハンドラーに同じコードを加えてください。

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
    // Cloudflare Pseudo IPv4 の "Overwrite headers" は無効のままにし、cf-connecting-ip に実際のクライアント IP が残るようにする。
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

キーは Worker のシークレットとして保存してください。たとえば `wrangler secret put A7S_SECRET_KEY` を使います。

## 確認する

デプロイしたら、クローラーのユーザーエージェントでページをリクエストします。

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

続けてサイトのダッシュボードを開き、AI に切り替えると、そのリクエストが表示されています。

表示されない場合は、サーバーのログを確認してください。A7s が受け付けなかったとき、例のコードは `A7s` で始まる行に、ステータスと直し方を書き出します。`401` は、`A7S_SECRET_KEY` が未設定、途中で切れている、または別の種類のキーであることを示します。

`202` でもイベントが破棄されることがあります。確認するには、テスト中に一度、応答をログに出してください。`reasons` に理由ごとの件数が入ります（例：`{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`）。

| 理由 | 意味 |
| --- | --- |
| `wrong_host` | `u` のホストが、サイトのドメイン、サブドメイン、エイリアスのいずれでもありません。公開されているホストを送るか、サイト設定の「追加ドメイン（エイリアス）」に追加してください。 |
| `human_on_collect` | 人によるアクセスと判断されました。人はスクリプトが数えるため、正常な動作です。 |
| `bad_timestamp` | `t` が 7 日より前、または 5 分より先の時刻です。 |
| `invalid` | フィールドが足りないか、形式が正しくありません。 |
| `paused`、`fair_use` | ワークスペースが今月の上限に達しています。 |
| `buffer_full` | その時点では A7s がイベントを受け取れませんでした。 |

`/api/collect` では、`localhost`、プライベートアドレス、ドットを含まない名前は、サイト自身のドメインとして数えます。
