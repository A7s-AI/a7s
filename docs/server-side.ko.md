---
title: 서버 측 수집
description: JavaScript를 실행하지 않는 AI 크롤러와 어시스턴트를 서버나 엣지에서 집계합니다.
---

AI 기업의 크롤러, 그리고 누군가의 질문에 답하려고 페이지를 실시간으로 조회하는 어시스턴트는 HTML만 내려받고 떠납니다. A7s 스크립트는 실행하지 않습니다. 하지만 서버나 그 앞단의 엣지는 이런 요청을 모두 보며, 그곳에 코드 몇 줄을 넣으면 A7s에 보고할 수 있습니다.

## 작동 방식

코드가 모든 요청을 살펴보다가 사용자 에이전트가 자동화된 클라이언트로 보이면 A7s에 짧은 기록을 보냅니다.

```http
POST https://a7s.ai/api/collect
Authorization: Bearer A7S_SECRET_KEY
Content-Type: application/json

{ "events": [ { "t": 1796720000, "u": "https://example.com/docs/api", "ua": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "ip": "20.171.207.1", "r": "", "st": 200 } ] }
```

| 필드 | 의미 |
| --- | --- |
| `t` | 요청이 도착한 시각. 1970년 이후 경과한 초(Unix 시간)입니다. 없으면 현재 시각이며, 최대 7일 전까지 보낼 수 있습니다. |
| `u` | 요청된 전체 주소. |
| `ua` | `User-Agent` 헤더. |
| `ip` | 클라이언트의 IP 주소. |
| `r` | `Referer` 헤더 또는 빈 문자열. |
| `st` | 응답 상태 코드. 응답이 만들어지기 전에 코드가 실행된다면 `0`을 보내거나 생략하세요. |

요청 하나에는 이벤트를 500개까지, 최대 256KB까지 담을 수 있습니다. A7s는 `202`와 함께 보관한 결과를 응답합니다(예: `{"accepted": 3, "dropped": 0}`). 한 사이트로 분당 600건이 넘는 요청이 오면 `Retry-After` 헤더와 함께 `429`로 응답하며, 요청이 어디서 오든 마찬가지입니다. 그래서 다른 고객과 주소를 함께 쓰는 서버(Cloudflare Worker, 서버리스 함수)에는 자기만의 한도가 있습니다. 시크릿 키가 틀린 요청에는 `401`로 응답하고, 한 주소에서 그런 요청이 분당 60건을 넘으면 `429`로 응답합니다.

같은 엔드포인트로 결제, 갱신, 환불도 보낼 수 있으며, 원한다면 같은 요청에 함께 담아도 됩니다. [매출](/ko/docs/revenue)을 참고하세요.

각 클라이언트가 무엇인지는 A7s가 판단합니다. AI 크롤러, 페이지를 실시간으로 조회하는 AI 어시스턴트, AI 에이전트, 또는 기타 봇입니다. 사람에게서 온 것으로 판명된 요청은 버립니다. 사람은 이미 스크립트가 집계하기 때문입니다. IP 주소는 클라이언트를 구분하는 데 쓰이며 저장되지 않습니다.

## 시크릿 키

`Authorization` 헤더에는 사이트의 시크릿 키를 담습니다. 시크릿 키는 `a7s_sk_`로 시작하며, 사이트를 추가할 때 A7s가 한 번만 보여 줍니다. 사이트 설정에서 새 키를 만들 수 있고, 그러면 이전 키는 더 이상 쓸 수 없습니다. 키는 환경 변수에 보관하세요(아래 예제는 `A7S_SECRET_KEY`를 읽습니다). 브라우저에서 실행되는 코드나 저장소에는 절대 넣지 마세요.

## 예제가 보내는 것

아래 예제는 모두 같은 패턴 두 개를 씁니다. `AUTOMATED`는 보낼 가치가 있는 사용자 에이전트와 일치하고, 일반 브라우저와는 일치하지 않습니다. 도착한 요청은 A7s가 자체적으로 가진 더 긴 목록으로 분류합니다. `ASSET`은 이미지, 스크립트, 스타일시트를 건너뛰지만, AI 크롤러가 읽는 `robots.txt`, 사이트맵, `llms.txt`는 건너뛰지 않습니다.

각 예제는 요청을 처리한 뒤에 보내고, 5초가 지나면 포기하며, 오류는 무시합니다. 그래서 A7s가 느리거나 연결되지 않더라도 사이트가 느려지거나 멈추지 않습니다.

## Next.js

프로젝트 루트의 `proxy.ts`에 넣습니다. Next.js 16 이전 버전에서는 파일 이름이 `middleware.ts`이고 함수 이름이 `middleware`입니다.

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
              // Vercel에서는 첫 번째 주소가 클라이언트 주소입니다. 다른 프록시
              // 뒤에 있다면 그 프록시가 설정하는 헤더를 쓰세요.
              ip: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
              r: request.headers.get('referer') ?? '',
              st: 0, // 페이지가 아직 렌더링되지 않았음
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
app.set('trust proxy', 1); // 프록시 하나 뒤에 있을 때 req.ip가 클라이언트 주소가 되도록
app.use(a7s());
```

## Hono

Node.js, Bun, Deno, Cloudflare Workers에서 동작합니다.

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
    // Node.js, Bun, Deno에는 실행 컨텍스트가 없으며, 요청은 알아서 끝납니다.
  }
};
```

```ts
const app = new Hono();
app.use(a7s());
```

## Cloudflare Worker

사이트 앞단의 라우트(예: `example.com/*`)에 둔 Worker가 모든 요청을 오리진으로 넘기고, 자동화된 요청을 보고합니다. 사이트 자체가 Worker라면 그 `fetch` 핸들러에 같은 코드를 추가하세요.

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

키는 Worker의 시크릿으로 저장하세요. 예를 들어 `wrangler secret put A7S_SECRET_KEY`를 쓰면 됩니다.

## 확인하기

배포한 뒤 크롤러의 사용자 에이전트로 페이지를 요청해 보세요.

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

그런 다음 사이트의 대시보드를 열고 AI 보기로 전환하면 이 요청이 보입니다.
