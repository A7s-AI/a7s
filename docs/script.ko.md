---
title: 스크립트 태그
description: 스크립트 태그, 개인정보 보호 설정, 맞춤 이벤트 및 a7s() 함수 안내.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

두 번째 줄이 태그입니다. 집계하려는 모든 페이지의 `<head>` 안에 넣으세요. `defer`가 있으므로 브라우저는 페이지를 먼저 렌더링합니다. 첫 번째 줄인 스텁은 선택 사항입니다. 스크립트가 로드되기 전에 코드가 호출한 `a7s()`를 보관해 두었다가, 스크립트가 첫 페이지뷰를 보낸 뒤 이 호출들을 전송합니다.

**이 태그에 `integrity` 속성을 추가하지 마세요.** 브라우저가 파일을 고정된 해시 값과 비교하게 되어, 다음에 스크립트가 업데이트되면 로드를 거부하고 데이터가 더 이상 들어오지 않습니다.

[URL 개인정보 보호](/ko/docs/privacy-options) · 개인정보 보호 스크립트를 사용하면 브라우저가 전송 전에 URL을 필터링합니다. 기존 태그를 교체하고 동의 절차와 프록시 설정은 유지하세요.

**[트래픽 품질](/ko/docs/traffic-quality)** · `a7s-quality-privacy.js`를 사용해 첫 페이지뷰를 유지하면서 신뢰할 수 있는 입력 유무에 따라 방문을 비교합니다. 기존 태그를 교체하세요.

## 하는 일

- 페이지가 로드될 때 페이지뷰를 보내고, 싱글 페이지 앱처럼 브라우저의 History API로 경로가 바뀔 때 다시 보냅니다. 같은 경로에서 쿼리 문자열이나 `#`만 바뀌는 것은 새 페이지로 보지 않습니다(`data-hash-routing`을 명시적으로 켠 경우는 예외). 브라우저가 미리 렌더링한 페이지는 누군가 실제로 볼 때 집계됩니다.
- 다시 찾아온 방문자를 한 번만 세기 위해 브라우저의 로컬 스토리지에 무작위 식별자 하나를 저장합니다. 이 방식과 끄는 방법은 [개인정보 옵션](/ko/docs/privacy-options)에서 설명합니다.
- 이벤트를 전달하지 못하면 다시 보내고 한 번만 집계합니다. 그동안 무엇을 보관하는지는 [개인정보 옵션](/ko/docs/privacy-options)에서 설명합니다.
- 맞춤 이벤트, 결제, 방문자 ID 조회를 위한 `a7s()` 함수를 정의합니다.
- 태그에 `data-debug`가 없으면 `localhost`, `127.0.0.1` 등 로컬 주소에서는 아무것도 보내지 않습니다.

이벤트에는 페이지 URL, 유입 URL, 창 너비, 자동화 신호와 방문자 ID가 포함될 수 있습니다. 필터링 규칙과 예제를 확인하세요. [URL 개인정보 보호](/ko/docs/privacy-options)

## 속성

| 속성 | 의미 |
| --- | --- |
| `data-site` | 사이트 키. 필수입니다. |
| `data-url-privacy` | 개인정보 보호 스크립트 전용입니다. `standard`는 허용된 캠페인 필드를 남기고 `strict`는 쿼리 전체와 유입 URL을 제거합니다. |
| `data-utm-allowlist` | UTM 이름 5개 중에서 선택하고 쉼표로 구분합니다. 빈 값은 모든 UTM을 제거합니다. 표준 모드에서는 광고 클릭 표시가 남습니다. |
| `data-referrer` | `origin`(표준 모드 기본값) 또는 `none`입니다. 엄격 모드에서는 항상 유입 URL을 생략합니다. |
| `data-mask-paths` | `/orders/:id,/users/:name` 같은 패턴으로 경로 구간을 마스킹합니다. |
| `data-before-send` | `window`에 정의한 동기 함수 이름입니다. 예를 들어 `filterA7s`에서 `null`을 반환하면 이벤트를 건너뜁니다. |
| `referrerpolicy` | 자체 프록시를 사용해도 스크립트 태그에 `no-referrer`를 설정하세요. |
| `data-cookieless` | 브라우저에 아무것도 저장하지 않습니다. 사이트의 쿠키리스 설정과 함께 사용하세요. [개인정보 옵션](/ko/docs/privacy-options)을 참고하세요. |
| `data-debug` | `localhost`에서도 전송하고, 각 이벤트를 브라우저 콘솔에 기록합니다. |
| `data-api` | 이벤트를 이 주소로 대신 보냅니다. 자체 도메인의 프록시에 사용합니다. 아래를 참고하세요. |
| `data-outbound-links` | 외부 `http(s)` 링크 클릭을 `outbound`(`{ url }` 포함)로 자동 기록합니다. |
| `data-file-downloads` | 일반 다운로드 파일 링크(PDF, ZIP, CSV, DMG 등) 클릭을 `file_download`(`{ url }` 포함)로 자동 기록합니다. |
| `data-scroll-depth` | 방문자가 페이지를 떠나거나 이동할 때 가시성 기반 `engagement` 이벤트(`{ scroll_depth, engagement_time_ms }`)를 한 번 전송합니다. 이탈률 계산에서는 제외됩니다. |
| `data-hash-routing` | `#` 해시 탐색 변경을 페이지뷰로 집계합니다(해시 기반 SPA용). |
| `data-form-submissions` | 네이티브 `<form>` 제출을 `form_submit`(`{ form }` 포함, `data-a7s-form`, `id`, `name`, 경로 순으로 사용)으로 자동 기록합니다. |

JavaScript를 작성하지 않고 HTML에서 바로 클릭을 추적할 수도 있습니다. `data-a7s-event="signup"`(선택적 `data-a7s-prop-<key>="value"` 속성 포함) 또는 기존 `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` 클래스(`+`는 공백으로 변환됨)를 사용하세요.

## a7s() 함수

```js
a7s('signup');                                                          // 맞춤 이벤트
a7s('signup', { plan: 'pro' });                                         // 속성 포함
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // 결제
a7s('visitor');                                                         // 이 브라우저의 방문자 ID
a7s('visitor', (id) => {});                                             // 스크립트 로드에 성공한 경우에만 실행
```

이 호출들은 [맞춤 이벤트](/ko/docs/custom-events)와 [매출](/ko/docs/revenue)에서 자세히 설명합니다.

스텁이 없으면 `a7s`는 스크립트가 실행된 뒤에야 존재합니다. 이때는 페이지의 `load` 이벤트 이후에 `window.a7s?.()`로 호출하세요. 그러면 콘텐츠 차단기가 스크립트를 막았을 때도 오류가 발생하지 않습니다.

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

TypeScript에서는 예를 들어 `a7s.d.ts`에 한 번만 선언해 두세요.

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null | undefined;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## 데이터가 갑자기 끊긴 이유는 무엇인가요?

사이트를 열고 브라우저 콘솔을 확인하세요. A7s 스크립트가 `integrity` 속성 때문에 차단되었다고 나오면, 태그에 이전 버전 스크립트의 해시 값이 들어 있는 것입니다. 코딩 에이전트가 추가하는 경우가 있습니다.

1. HTML이나 태그를 삽입하는 코드에서 A7s 태그를 찾으세요.
2. `integrity="…"` 부분만 삭제하세요. 나머지는 그대로 두세요.
3. 다시 배포하세요. 새 방문이 바로 들어옵니다.

그동안의 방문은 전송된 적이 없어 복구할 수 없습니다.

콘솔에 그런 메시지가 없다면 태그가 아직 페이지에 있는지 확인하세요. 디자인 개편이나 템플릿 교체 때 자주 빠집니다.

## 내 방문 제외하기

내 방문을 통계에서 빼려면 사이트를 열고 브라우저 콘솔을 연 뒤 다음을 실행하세요.

```js
localStorage.setItem('a7s_ignore', 'true');
```

그때부터 해당 브라우저는 이 사이트에 대해 아무것도 전송하지 않습니다. 다시 집계되게 하려면 이 항목을 삭제하세요.

A7s에는 사이트 단위로 IP 주소나 로그인한 사용자를 제외하는 설정이 없습니다. 여러 기기에서 팀원이나 로그인한 사용자를 제외하려면 다음 방법을 사용하세요.

- **WordPress**: [WordPress 가이드](/ko/docs/wordpress)의 검증된 코드를 사용해 로그인한 사용자, 미리보기, 피드에는 태그를 출력하지 않도록 합니다.
- **기타 서버 렌더링 프레임워크**(Rails, Django, Laravel, Next.js SSR 등): 로그인한 사용자 요청에는 템플릿에서 A7s `<script>` 태그 자체를 출력하지 않는 것이 일반적입니다.
- **브라우저 측 필터링**: [개인정보 옵션](/ko/docs/privacy-options)의 `data-before-send`로 제외할 방문에 `null`을 반환합니다(함수는 모든 페이지에 정의해야 합니다).

자세한 제외 방법과 검증 절차는 [다른 도구와 숫자 비교](/ko/docs/comparing-numbers)를 참고하세요.

## 자체 도메인의 프록시

대부분의 사이트에는 서버 없이 DNS 레코드 하나로 되는 더 쉬운 방법이 있습니다: [내 도메인에서 A7s 불러오기](/ko/docs/own-domain). DNS 레코드를 추가할 수 없거나 요청이 같은 호스트 이름에 머물러야 할 때 프록시를 사용하세요.

일부 콘텐츠 차단기는 서드파티 분석 도메인으로 직접 향하는 요청을 차단합니다. 스크립트와 이벤트 엔드포인트를 모두 자체 도메인에서 제공하려면 태그가 프록시 경로를 가리키도록 설정하세요.

```html
<script defer data-site="SITE_KEY" data-api="/api/event" data-url-privacy="standard" referrerpolicy="no-referrer" src="/js/a7s-privacy.js"></script>
```

### 신뢰할 수 있는 퍼스트파티 프록시(권장)

**사이트 설정 → 퍼스트파티 프록시**(`#proxy-token`)에서 사이트별 프록시 토큰을 발급하세요. 평문 토큰(`a7s_px_...`)은 생성 또는 순환 시 **단 한 번만** 표시됩니다. 반드시 서버 측 환경 변수나 접근이 제한된 비밀 파일에만 보관하고, 브라우저 프런트엔드 코드에는 절대 넣지 마세요.

프록시는 `POST /api/event`의 본문을 변경하지 않고 `https://a7s.ai/api/event`로 전달하며, 방문자의 `User-Agent`와 아래 헤더를 함께 전송합니다.

| 헤더 | 요구 사항 | 설명 |
| --- | --- | --- |
| `X-A7s-Proxy-Token` | 필수(단일 값) | 해당 사이트의 서버 측 프록시 토큰(`a7s_px_...`). |
| `X-A7s-Client-IP` | 유효한 토큰 사용 시 필수(단일 값) | 실제 방문자의 공인 유니캐스트 IP 주소. 누락·복수 값·사설/예약 IP인 경우 프록시 IP로 대체하지 않고 `400 Bad Request`를 반환합니다. |
| `X-A7s-Country` | 선택(단일 값) | ISO 3166-1 alpha-2 국가 코드(예: `US`, `DE`, `JP`). |
| `X-A7s-Region`, `X-A7s-City` | 선택(단일 값) | 신뢰된 엣지 계층에서 전달하는 지역 및 도시. 표시 가능한 ASCII 또는 생 쉼표가 없는 단일 UTF-8 퍼센트 인코딩 문자열이어야 합니다. |

- **외부 API로 IP를 전송하지 않는 로컬 위치 판별:** 프록시가 유효한 지리 헤더를 보내면 A7s가 이를 우선 사용합니다. 헤더가 없거나 `X-A7s-Country`만 제공되어 같은 국가 내 지역·도시를 보완해야 하는 경우, A7s는 서버에 내장된 로컬 **DB-IP City Lite** 데이터베이스(CC BY 4.0, [db-ip.com](https://db-ip.com))로 `X-A7s-Client-IP`에서 국가·지역·도시를 판별합니다. 방문자 IP 주소를 외부 제3자 위치 정보 API로 전송하지 않습니다.
- **순환·폐기 및 적용 범위:** 프록시 토큰 순환 또는 폐기는 **최대 60초 이내**에 반영됩니다. 이 모드는 활성화 이후 수집되는 **새 이벤트에만** 적용되며 과거 데이터는 덮어쓰지 않습니다.
- **토큰 없는 기존 프록시 하위 호환:** `X-A7s-Proxy-Token` 없이 전달하는 기존 프록시도 계속 동작하지만, A7s에는 프록시 서버 IP만 보이므로 주소별 속도 제한이 모든 방문자에게 공유되고 방문자별 위치 판별이 불가하며 쿠키리스 모드에서는 동일한 `User-Agent` 방문자가 하나로 합쳐집니다. 자세한 데이터 경계는 [개인정보 옵션](/ko/docs/privacy-options)을 참고하세요.

### 프로덕션 프록시 템플릿

아래 프로덕션용 템플릿 중 하나를 사용하세요. 코드에는 평문 토큰이 포함되지 않으며, 항상 권한이 제한된 비밀 파일이나 서버 측 시크릿으로 주입해야 합니다.

#### Nginx

IP 소스는 **Option A**(인터넷에 직접 노출된 Nginx의 `$remote_addr`)와 **Option B**(자체 Cloudflare Zone의 Zone/Hostname 범위 AOP 또는 Cloudflare Tunnel 뒤에서의 `$http_cf_connecting_ip` + `$http_cf_ipcountry`, 전역 공유 AOP 금지) 중 **반드시 하나만** 선택하고 `X-A7s-Client-IP`를 중복 설정하지 마세요. 업스트림 3xx 리디렉션은 토큰 유출 방지를 위해 `502`로 변환됩니다.

```nginx
# /etc/nginx/conf.d/a7s-proxy.conf
# Token file (/etc/nginx/secrets/a7s-proxy-token.conf, root:nginx 0640):
#   set $a7s_proxy_token "a7s_px_your_token_here";
#
# Option B ONLY: in your `server { ... }` block, require Zone/Hostname-scoped AOP
# (NEVER global shared AOP) or isolate origin behind Cloudflare Tunnel:
#   ssl_verify_client on;
#   ssl_client_certificate /etc/nginx/certs/cf-zone-aop-ca.pem;

location @a7s_bad_gateway {
    internal;
    add_header Cache-Control "no-store" always;
    return 502;
}

location = /js/a7s-privacy.js {
    limit_except GET HEAD { deny all; }

    proxy_pass https://a7s.ai/js/a7s-privacy.js;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Accept-Encoding $http_accept_encoding;
    proxy_set_header If-None-Match $http_if_none_match;
    proxy_set_header If-Modified-Since $http_if_modified_since;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}

location = /api/event {
    limit_except POST { deny all; }

    include /etc/nginx/secrets/a7s-proxy-token.conf;
    if ($a7s_proxy_token = "") { return 500; }

    client_max_body_size 8k;
    client_body_buffer_size 8k;
    client_body_timeout 10s; # per-read interval; enforce total request deadline at outer LB

    proxy_pass https://a7s.ai/api/event;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Content-Type $http_content_type;
    proxy_set_header User-Agent $http_user_agent;
    proxy_set_header X-A7s-Proxy-Token $a7s_proxy_token;

    # === Choose EXACTLY ONE option (mutually exclusive — never set X-A7s-Client-IP twice) ===

    # Option A — Direct Nginx (no CDN in front; A7s resolves geo via built-in DB-IP City Lite):
    proxy_set_header X-A7s-Client-IP $remote_addr;

    # Option B — Behind YOUR Cloudflare Zone with Zone/Hostname-scoped AOP or Cloudflare Tunnel
    #            (Pseudo IPv4 Overwrite disabled; Region/City filled by A7s DB-IP City Lite;
    #            NEVER forward raw $http_cf_region or $http_cf_ipcity without ASCII percent-encoding):
    # proxy_set_header X-A7s-Client-IP $http_cf_connecting_ip;
    # proxy_set_header X-A7s-Country   $http_cf_ipcountry;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}
```

#### Next.js App Router

`export const runtime = 'nodejs'`가 필수입니다. 셀프 호스팅 환경에서는 Next.js Node 리스너를 공용 인터넷 직접 접근으로부터 격리(예: 리버스 프록시 뒤 `127.0.0.1`)하고 필요 시 `A7S_TRUSTED_PROXY_HOP_SECRET`을 적용하세요. 앞단 리버스 프록시는 `x-trusted-client-ip`를 단일 값으로 무조건 덮어써야 하며 `X-Forwarded-For`의 첫 항목으로 폴백해서는 안 됩니다. 논블로킹 8 KB 제한 본문 리더(`readBoundedBody`)를 사용합니다.

```ts
// app/js/a7s-privacy.js/route.ts
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function proxyScript(req: NextRequest, method: 'GET' | 'HEAD') {
  const headers = new Headers();
  const inm = req.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = req.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 200, headers: out });
    }
    return new NextResponse(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}

export const GET = (req: NextRequest) => proxyScript(req, 'GET');
export const HEAD = (req: NextRequest) => proxyScript(req, 'HEAD');
```

```ts
// app/api/event/route.ts
// Self-hosted hard prerequisites:
// 1. Isolate the Next.js Node listener from direct public internet access (firewall / 127.0.0.1)
//    and/or enforce A7S_TRUSTED_PROXY_HOP_SECRET between your reverse proxy and Next.js.
// 2. Your controlled reverse proxy must unconditionally strip and overwrite x-trusted-client-ip
//    (single value) and optional pre-encoded ASCII x-trusted-client-{country,region,city}.
//    NEVER fall back to the first entry of X-Forwarded-For.
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);
const VISIBLE_ASCII_NO_COMMA = /^[\x20-\x2B\x2D-\x7E]+$/;
const BAD_PERCENT_SEQ = /%(?![0-9A-Fa-f]{2})/;

const _textEncoder = new TextEncoder();

function constantTimeEqual(a: string, b: string): boolean {
  const bytesA = _textEncoder.encode(a);
  const bytesB = _textEncoder.encode(b);
  const len = Math.max(bytesA.length, bytesB.length);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < len; i++) {
    diff |= (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
  }
  return diff === 0;
}

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readSingleTrustedIp(req: NextRequest): string | null {
  const name = process.env.A7S_TRUSTED_IP_HEADER || 'x-trusted-client-ip';
  const raw = req.headers.get(name)?.trim();
  if (!raw || raw.includes(',') || /\s/.test(raw)) return null;
  return raw;
}

/** Validates single pre-encoded ASCII value from trusted proxy; never re-encodes. */
function readPreEncodedAsciiHeader(
  req: NextRequest,
  name: string
): string | null | 'invalid' {
  const raw = req.headers.get(name);
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!VISIBLE_ASCII_NO_COMMA.test(trimmed) || BAD_PERCENT_SEQ.test(trimmed)) {
    return 'invalid';
  }
  return trimmed;
}

export async function POST(req: NextRequest) {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return NextResponse.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const hopSecret = process.env.A7S_TRUSTED_PROXY_HOP_SECRET?.trim();
  if (hopSecret) {
    const provided = req.headers.get('x-trusted-proxy-secret') ?? '';
    if (!constantTimeEqual(provided, hopSecret)) {
      return NextResponse.json(
        { error: 'Untrusted direct access' },
        { status: 403 }
      );
    }
  }
  const clientIp = readSingleTrustedIp(req);
  if (!clientIp) {
    return NextResponse.json(
      { error: 'Trusted single client IP unavailable' },
      { status: 400 }
    );
  }

  const headers = new Headers({
    'content-type':
      req.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': req.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  if (process.env.A7S_TRUST_EDGE_GEO === 'true') {
    const country = readPreEncodedAsciiHeader(req, 'x-trusted-client-country');
    const region = readPreEncodedAsciiHeader(req, 'x-trusted-client-region');
    const city = readPreEncodedAsciiHeader(req, 'x-trusted-client-city');
    if (country === 'invalid' || region === 'invalid' || city === 'invalid') {
      return NextResponse.json(
        { error: 'Malformed trusted geo header' },
        { status: 400 }
      );
    }
    if (country) headers.set('x-a7s-country', country);
    if (region) headers.set('x-a7s-region', region);
    if (city) headers.set('x-a7s-city', city);
  }

  const bodyRes = await readBoundedBody(req, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') {
      return new NextResponse(null, { status: 499 });
    }
    return new NextResponse(null, { status: bodyRes.status });
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}
```

#### Cloudflare Worker

클라이언트 연결 끊김이 `request.signal`로 전달되도록 `wrangler.toml`에 `compatibility_date >= "2026-11-17"`과 `compatibility_flags = ["enable_request_signal"]`을 유지하세요. 토큰은 `wrangler secret put A7S_PROXY_TOKEN`으로 주입하고 Cloudflare Pseudo IPv4의 "Overwrite headers"는 비활성화 상태로 유지하세요.

```toml
# wrangler.toml — Cloudflare Worker first-party proxy for A7s
# Inject your site proxy token via:
#   wrangler secret put A7S_PROXY_TOKEN

name = "a7s-first-party-proxy"
main = "worker.ts"
compatibility_date = "2026-11-17"
compatibility_flags = ["enable_request_signal"]

# Bind routes to your own domain, for example:
# routes = [
#   { pattern = "example.com/js/a7s-privacy.js", zone_name = "example.com" },
#   { pattern = "example.com/api/event", zone_name = "example.com" }
# ]
```

```ts
// worker.ts
// Deploy prerequisites:
// 1. Keep compatibility_date >= "2026-11-17" and compatibility_flags = ["enable_request_signal"]
//    in wrangler.toml so client disconnect cancellation propagates via request.signal.
// 2. Inject secret via: wrangler secret put A7S_PROXY_TOKEN
// 3. Keep Cloudflare Pseudo IPv4 "Overwrite headers" disabled; do not front other Zone Workers.

interface Env {
  A7S_PROXY_TOKEN?: string;
}

const UPSTREAM_ORIGIN = 'https://a7s.ai';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readCfString(
  cf: Record<string, unknown> | undefined,
  key: string
): string | null {
  const val = cf?.[key];
  return typeof val === 'string' && val.trim() ? val.trim() : null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/js/a7s-privacy.js') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405 });
      }
      const headers = new Headers();
      const inm = request.headers.get('if-none-match');
      if (inm) headers.set('if-none-match', inm);
      const ims = request.headers.get('if-modified-since');
      if (ims) headers.set('if-modified-since', ims);
      try {
        const res = await fetch(`${UPSTREAM_ORIGIN}/js/a7s-privacy.js`, {
          method: request.method,
          headers,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (res.status !== 200 && res.status !== 304) {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({
          'content-type': 'text/javascript; charset=utf-8',
          'cache-control':
            res.headers.get('cache-control') ??
            'public, max-age=86400, stale-while-revalidate=604800',
          'x-content-type-options': 'nosniff',
        });
        const etag = res.headers.get('etag');
        if (etag) out.set('etag', etag);
        if (res.status === 304 || request.method === 'HEAD') {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: res.status, headers: out });
        }
        return new Response(res.body, { status: 200, headers: out });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    if (url.pathname === '/api/event') {
      if (request.method !== 'POST') return new Response(null, { status: 405 });
      const token = env.A7S_PROXY_TOKEN?.trim();
      if (!token) {
        return Response.json(
          { error: 'Proxy token not configured' },
          { status: 500 }
        );
      }
      const clientIp = request.headers.get('cf-connecting-ip')?.trim();
      if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
        return Response.json(
          { error: 'Single CF-Connecting-IP unavailable' },
          { status: 400 }
        );
      }

      const bodyRes = await readBoundedBody(request, {
        maxBytes: 8 * 1024,
        timeoutMs: 10_000,
      });
      if (!bodyRes.ok) {
        if (bodyRes.reason === 'aborted') {
          return new Response(null, { status: 499 });
        }
        return new Response(null, { status: bodyRes.status });
      }

      const headers = new Headers({
        'content-type':
          request.headers.get('content-type') || 'text/plain; charset=utf-8',
        'user-agent': request.headers.get('user-agent') || '',
        'x-a7s-proxy-token': token,
        'x-a7s-client-ip': clientIp,
      });

      const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
      const country = readCfString(cf, 'country');
      const region = readCfString(cf, 'region');
      const city = readCfString(cf, 'city');
      if (country && !country.includes(',')) {
        headers.set('x-a7s-country', country);
      }
      if (region) headers.set('x-a7s-region', encodeURIComponent(region));
      if (city) headers.set('x-a7s-city', encodeURIComponent(city));

      try {
        const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/event`, {
          method: 'POST',
          headers,
          body: bodyRes.bytes as unknown as BodyInit,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (!FORWARDED_STATUSES.has(upstream.status)) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({ 'cache-control': 'no-store' });
        const retryAfter = upstream.headers.get('retry-after');
        if (retryAfter) out.set('retry-after', retryAfter);
        if (
          upstream.status === 202 ||
          upstream.status === 408 ||
          upstream.status === 413
        ) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: upstream.status, headers: out });
        }
        out.set('content-type', 'application/json; charset=utf-8');
        return new Response(await upstream.text(), {
          status: upstream.status,
          headers: out,
        });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    return fetch(request);
  },
};
```

#### Vercel

`vercel.json`에 `supportsCancellation: true`를 유지하고 `A7S_PROXY_TOKEN`을 암호화된 Vercel 환경 변수로 설정하세요. 이 템플릿은 Vercel이 공용 인터넷에 직접 노출된 경우에만 사용하세요(앞단에 Cloudflare 오렌지 클라우드가 있으면 Cloudflare Worker 템플릿 사용). 단일 값 `x-real-ip`와 `x-vercel-ip-country`를 전달하며, 지역과 도시는 A7s의 DB-IP City Lite가 보완합니다.

```json
{
  "functions": {
    "api/event.ts": {
      "supportsCancellation": true,
      "maxDuration": 15
    },
    "api/js/a7s.ts": {
      "supportsCancellation": true,
      "maxDuration": 10
    }
  },
  "rewrites": [
    {
      "source": "/js/a7s-privacy.js",
      "destination": "/api/js/a7s"
    }
  ]
}
```

```ts
// api/js/a7s.ts (standalone Vercel Web API Function — GET / HEAD)
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function handleScript(
  request: Request,
  method: 'GET' | 'HEAD'
): Promise<Response> {
  const headers = new Headers();
  const inm = request.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = request.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 200, headers: out });
    }
    return new Response(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}

export const GET = (request: Request) => handleScript(request, 'GET');
export const HEAD = (request: Request) => handleScript(request, 'HEAD');
```

```ts
// api/event.ts (standalone Vercel Web API Function — POST)
// Deploy prerequisites:
// 1. Only for Vercel deployments directly facing the public internet (if behind Cloudflare orange
//    cloud, use the Cloudflare Worker template instead).
// 2. Reads single-value x-real-ip ONLY (NEVER split(',').[0]).
// 3. Forwards x-vercel-ip-country ONLY; A7s built-in DB-IP City Lite fills English region/city.
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

export async function POST(request: Request): Promise<Response> {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return Response.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const clientIp = request.headers.get('x-real-ip')?.trim();
  if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
    return Response.json(
      { error: 'Single Vercel client IP unavailable' },
      { status: 400 }
    );
  }

  const bodyRes = await readBoundedBody(request, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') return new Response(null, { status: 499 });
    return new Response(null, { status: bodyRes.status });
  }

  const headers = new Headers({
    'content-type':
      request.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': request.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  const country = request.headers.get('x-vercel-ip-country')?.trim();
  if (country && !country.includes(',') && !/\s/.test(country)) {
    headers.set('x-a7s-country', country);
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}
```

## 보관되는 이벤트

이벤트는 페이지가 해당 사이트에 속할 때만 보관됩니다. 즉, 기본 도메인, 하위 도메인, 또는 설정된 **별칭 도메인**(사이트 설정 → 일반에서 설정)이어야 합니다. 관련 없는 도메인에 복사된 태그는 아무것도 집계하지 않습니다.

콘텐츠 차단기를 쓰는 브라우저는 스크립트를 막을 수 있으며, 그런 방문은 집계되지 않습니다. [서버 측 수집](/ko/docs/server-side)과 [Cloudflare 연동](/ko/docs/integrations#cloudflare)은 차단기의 영향을 받지 않으며, 자동화된 AI 크롤러와 검증된 서버 이벤트를 깔끔하게 기록합니다.
