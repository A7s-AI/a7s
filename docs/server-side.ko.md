---
title: 서버 측 수집
description: JavaScript를 실행하지 않는 AI 크롤러와 어시스턴트를 서버나 엣지에서 집계합니다.
---

[URL 개인정보 보호](/ko/docs/privacy-options) · 브라우저의 URL 필터는 서버 요청에 적용되지 않습니다. 전송 전에 페이지와 유입 URL을 최소화하세요. 맞춤 속성을 포함해 민감한 경로와 값을 제거하세요.

AI 기업의 크롤러, 그리고 누군가의 질문에 답하려고 페이지를 실시간으로 조회하는 어시스턴트는 HTML만 내려받고 떠납니다. A7s 스크립트는 실행하지 않습니다. 하지만 서버나 그 앞단의 엣지는 이런 요청을 모두 보며, 그곳에 코드 몇 줄을 넣으면 A7s에 보고할 수 있습니다.

## 작동 방식

코드가 모든 요청을 살펴보다가 사용자 에이전트가 자동화된 클라이언트로 보이거나, 에이전트 URL을 담은 `Signature-Agent` 헤더가 포함되어 있으면 A7s에 짧은 기록을 보냅니다.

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
| `sa` | 선택적 `Signature-Agent` 요청 헤더(최대 256자, 제어 문자 불가, `signatureAgent`도 허용). AI 에이전트 분류에 사용됩니다. |

요청 하나에는 이벤트를 500개까지, 최대 256KB까지 담을 수 있습니다. A7s는 `202`와 함께 보관한 결과를 응답합니다(예: `{"accepted": 3, "dropped": 0}`). 버린 이벤트가 있으면 `reasons`에 이유가 담깁니다([확인하기](#확인하기) 참고). 한 사이트로 분당 600건이 넘는 요청이 오면 `Retry-After` 헤더와 함께 `429`로 응답하며, 요청이 어디서 오든 마찬가지입니다. 그래서 다른 고객과 주소를 함께 쓰는 서버(Cloudflare Worker, 서버리스 함수)에는 자기만의 한도가 있습니다. 자동화 요청이 분당 600건에 가까운 트래픽이 큰 사이트는 상시 실행 서버에서 요청당 최대 500개 이벤트로 묶어 보내거나 [Cloudflare 연동](/ko/docs/integrations#cloudflare)을 사용하세요. 시크릿 키가 틀린 요청에는 `401`로 응답하고, 한 주소에서 그런 요청이 분당 60건을 넘으면 `429`로 응답합니다.

같은 엔드포인트로 결제, 갱신, 환불도 보낼 수 있으며, 원한다면 같은 요청에 함께 담아도 됩니다. [매출](/ko/docs/revenue)을 참고하세요.

각 클라이언트가 무엇인지는 A7s가 판단합니다. AI 크롤러, 페이지를 실시간으로 조회하는 AI 어시스턴트, AI 에이전트, 또는 기타 봇입니다. 사람에게서 온 것으로 판명된 요청은 버립니다. 사람은 이미 스크립트가 집계하기 때문입니다. IP 주소는 클라이언트를 구분하는 데 쓰이며 저장되지 않습니다.

## 시크릿 키

`Authorization` 헤더에는 사이트 비밀 키(`a7s_sk_…`)를 사용합니다. 대시보드에서 사이트를 추가할 때 한 번만 표시되며 MCP는 이 키를 반환하지 않습니다. 먼저 배포 환경을 확인하세요. 사이트 설정에서 키를 새로 발급하면 이전 키는 무효화됩니다. 서버 환경 변수 `A7S_SECRET_KEY`에서만 읽고 브라우저 코드나 저장소에 넣지 마세요.

## 예제가 보내는 것

아래 예제는 모두 같은 규칙을 따릅니다. `AUTOMATED`는 보낼 가치가 있는 사용자 에이전트와 일치하고, 일반 브라우저와는 일치하지 않습니다. 도착한 요청은 A7s가 자체적으로 가진 더 긴 목록으로 분류합니다. `SIGNATURE_AGENT`는 `Signature-Agent` 헤더에 따옴표로 감싼 URL이 있는 요청도 통과시켜(정리 후 `sa`로 전달) 일반 브라우저 `User-Agent`를 보내는 AI 에이전트를 놓치지 않도록 합니다. 모든 예제는 `GET`과 `HEAD` 요청만 보고하며, 개인정보 보호를 위해 기본적으로 쿼리 문자열을 제외한 `origin + pathname`을 전송합니다. `ASSET`은 이미지, 스크립트, 스타일시트를 건너뛰면서도 AI 크롤러가 읽는 `robots.txt`, 사이트맵, `llms.txt`는 유지합니다. `SKIP_PATH`는 `/api/` 엔드포인트와 흔한 취약점 스캐너 탐색 경로를 건너뛰며, Next.js 예제는 라우터 prefetch 요청도 건너뜁니다.

실행 환경에 맞는 예제를 기존 미들웨어에 병합하고 라우팅과 접근 제어를 유지하세요. `waitUntil`은 지원하는 환경에서만 사용하세요. Express는 `finish`를 사용합니다. 전송은 백그라운드에서 처리하며 5초 후에 중단하고 페이지를 지연시키지 않습니다. A7s가 보고를 거부하면 예제가 상태 코드와 응답을 로그에 남깁니다.

호스팅 플랫폼이나 신뢰할 수 있는 리버스 프록시가 설정하고 클라이언트가 위조할 수 없는 단일 값 IP만 사용하며, 쉼표나 공백이 포함된 값은 거부하세요. `X-Forwarded-For`의 첫 번째 항목으로 절대 폴백하지 마세요. Next.js 예제는 인터넷에 직접 노출된 Vercel이 설정하는 단일 값 `x-real-ip`를 읽습니다. 사이트 앞단에 Cloudflare 오렌지 클라우드가 있다면 대신 Cloudflare Worker 예제를 사용하세요. 셀프 호스팅 환경에서는 `request.ip` 대신 외부 리버스 프록시가 무조건 덮어쓰는 단일 값 헤더(예: `A7S_TRUSTED_IP_HEADER` / `x-trusted-client-ip`)를 읽으세요([퍼스트파티 프록시 템플릿](/ko/docs/script) 참고). Hono에서는 실행 환경에 맞는 신뢰할 수 있는 단일 주소를 읽는 함수를 전달하세요. 주소가 없거나 단일 값이 아니면 전송을 건너뛰세요.

## Next.js

프로젝트 루트의 `proxy.ts`에 넣습니다. Next.js 16 이전 버전에서는 파일 이름이 `middleware.ts`이고 함수 이름이 `middleware`입니다.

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
  // 방문자가 실제로 접속한 호스트입니다. Next.js를 직접 호스팅하면 nextUrl.origin이 localhost나 컨테이너 이름일 수 있습니다.
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '')
    .split(',')[0]
    .trim();
  const ua = request.headers.get('user-agent') ?? '';
  const sa = (request.headers.get('signature-agent') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, 256);
  // 인터넷에 직접 노출된 Vercel 전용(x-forwarded-for.split(',')[0]으로 폴백 금지).
  // Cloudflare 오렌지 클라우드 뒤에서는 Cloudflare Worker 예제를 사용하고, 셀프 호스팅에서는 프록시가 덮어쓰는 단일 값 헤더를 읽으세요.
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
              st: 0, // 페이지가 아직 렌더링되지 않았음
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
// app.set('trust proxy', 1); // 신뢰하는 프록시의 정확한 개수를 지정(`true` 금지)해 req.ip가 클라이언트 주소가 되도록 설정
app.use(a7s());
```

## Hono

Node.js, Bun, Deno, Cloudflare Workers에서 동작합니다.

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
    // Node.js, Bun, Deno에는 실행 컨텍스트가 없으며, 요청은 알아서 끝납니다.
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

사이트 앞단의 라우트(예: `example.com/*`)에 둔 Worker가 모든 요청을 오리진으로 넘기고, 자동화된 요청을 보고합니다. 사이트 자체가 Worker라면 그 `fetch` 핸들러에 같은 코드를 추가하세요.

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
    // cf-connecting-ip가 실제 클라이언트 IP로 유지되도록 Cloudflare Pseudo IPv4의 "Overwrite headers"를 비활성화하세요.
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

키는 Worker의 시크릿으로 저장하세요. 예를 들어 `wrangler secret put A7S_SECRET_KEY`를 쓰면 됩니다.

## 확인하기

배포한 뒤 크롤러의 사용자 에이전트로 페이지를 요청해 보세요.

```sh
curl -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://example.com/
```

그런 다음 사이트의 대시보드를 열고 AI 보기로 전환하면 이 요청이 보입니다.

보이지 않나요? 서버 로그를 확인하세요. A7s가 보고를 거부하면 예제는 `A7s`로 시작하는 줄에 상태 코드와 고칠 내용을 남깁니다. `401`은 `A7S_SECRET_KEY`가 없거나, 잘렸거나, 다른 종류의 키라는 뜻입니다.

`202`라도 이벤트가 버려질 수 있습니다. 확인하려면 테스트할 때 응답을 한 번 로그에 남겨 보세요. `reasons`에 이유별 개수가 담깁니다(예: `{"accepted": 0, "dropped": 1, "reasons": {"wrong_host": 1}}`).

| 이유 | 의미 |
| --- | --- |
| `wrong_host` | `u`의 호스트가 사이트 도메인, 하위 도메인, 별칭 중 어디에도 속하지 않습니다. 공개 호스트를 보내거나 사이트 설정의 '추가 도메인(별칭)'에 도메인을 추가하세요. |
| `human_on_collect` | 사람의 요청으로 보입니다. 사람은 스크립트가 집계하므로 정상입니다. |
| `bad_timestamp` | `t`가 7일보다 오래되었거나 5분 넘게 앞서 있습니다. |
| `invalid` | 필드가 없거나 형식이 잘못되었습니다. |
| `paused`, `fair_use` | 워크스페이스가 이번 달 한도에 도달했습니다. |
| `buffer_full` | 그 순간 A7s가 이벤트를 받을 수 없었습니다. |

`/api/collect`에서는 `localhost`, 사설 주소, 점이 없는 이름을 사이트 자체 도메인으로 집계합니다.
