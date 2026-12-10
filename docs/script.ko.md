---
title: 스크립트 태그
description: gzip 기준 2 KB 미만인 A7s 스크립트가 하는 일, 읽는 속성, 그리고 a7s() 함수를 설명합니다.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

두 번째 줄이 태그입니다(gzip `< 2 KB`). 집계하려는 모든 페이지의 `<head>` 안에 넣으세요. `defer`가 있으므로 브라우저는 페이지를 먼저 렌더링합니다. 첫 번째 줄인 스텁은 선택 사항입니다. 스크립트가 로드되기 전에 코드가 호출한 `a7s()`를 보관해 두었다가, 스크립트가 첫 페이지뷰를 보낸 뒤 이 호출들을 전송합니다.

## 하는 일

- 페이지가 로드될 때 페이지뷰를 보내고, 싱글 페이지 앱처럼 브라우저의 History API로 경로가 바뀔 때 다시 보냅니다. 같은 경로에서 쿼리 문자열이나 `#`만 바뀌는 것은 새 페이지로 보지 않습니다(`data-hash-routing`을 명시적으로 켠 경우는 예외). 브라우저가 미리 렌더링한 페이지는 누군가 실제로 볼 때 집계됩니다.
- 다시 찾아온 방문자를 한 번만 세기 위해 브라우저의 로컬 스토리지에 무작위 식별자 하나를 저장합니다. 이 방식과 끄는 방법은 [개인정보 옵션](/ko/docs/privacy-options)에서 설명합니다.
- 맞춤 이벤트, 결제, 방문자 ID 조회를 위한 `a7s()` 함수를 정의합니다.
- 태그에 `data-debug`가 없으면 `localhost`, `127.0.0.1` 등 로컬 주소에서는 아무것도 보내지 않습니다.

각 이벤트는 페이지 주소, 리퍼러 주소, 창 너비, 브라우저가 자동화 상태라고 알리는지 여부, 방문자 식별자를 담은 작은 요청 하나입니다. 국가, 브라우저, 운영체제, 기기, 방문의 유입 경로는 A7s 쪽에서 판단합니다. IP 주소는 저장하지 않습니다.

## 속성

| 속성 | 의미 |
| --- | --- |
| `data-site` | 사이트 키. 필수입니다. |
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
a7s('visitor', (id) => {});                                             // 위와 같으며 스크립트 로드 전에도 사용 가능
```

이 호출들은 [맞춤 이벤트](/ko/docs/custom-events)와 [매출](/ko/docs/revenue)에서 자세히 설명합니다.

스텁이 없으면 `a7s`는 스크립트가 실행된 뒤에야 존재합니다. 이때는 페이지의 `load` 이벤트 이후에 `window.a7s?.()`로 호출하세요. 그러면 콘텐츠 차단기가 스크립트를 막았을 때도 오류가 발생하지 않습니다.

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

TypeScript에서는 예를 들어 `a7s.d.ts`에 한 번만 선언해 두세요.

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## 내 방문 제외하기

내 방문을 통계에서 빼려면 사이트를 열고 브라우저 콘솔을 연 뒤 다음을 실행하세요.

```js
localStorage.setItem('a7s_ignore', 'true');
```

그때부터 해당 브라우저는 이 사이트에 대해 아무것도 전송하지 않습니다. 다시 집계되게 하려면 이 항목을 삭제하세요.

## 자체 도메인의 프록시

일부 콘텐츠 차단기는 분석 서비스로 가는 요청을 차단합니다. `data-api`를 사용하면 스크립트는 대신 자체 도메인의 주소(예: `data-api="/a7s/event"`)로 이벤트를 전송합니다. 이 주소는 각 요청을 본문 변경 없이 브라우저의 `User-Agent` 헤더와 함께 `https://a7s.ai/api/event`로 전달해야 합니다. A7s는 사람과 자동화된 클라이언트를 구분하기 위해 이 헤더가 필요합니다.

이 경우 A7s에는 각 방문자의 IP 주소 대신 프록시의 IP 주소가 보입니다. 이에 따라 세 가지 영향이 생깁니다. 한 주소에서 한 사이트로 보내는 분당 600개 이벤트 한도가 모든 방문자 합계에 적용되며(프록시가 Cloudflare Worker인 경우 분당 1,200개이며, A7s는 Worker의 주소를 사이트별로 집계합니다), 모든 방문의 국가가 비어 있게 되고, 쿠키리스 집계가 같은 사용자 에이전트를 보내는 브라우저의 방문자를 더 이상 구분하지 못해 하나로 합치게 됩니다.

## 보관되는 이벤트

이벤트는 페이지가 해당 사이트에 속할 때만 보관됩니다. 즉, 기본 도메인, 하위 도메인, 또는 설정된 **별칭 도메인**(사이트 설정 → 일반에서 설정)이어야 합니다. 관련 없는 도메인에 복사된 태그는 아무것도 집계하지 않습니다.

콘텐츠 차단기를 쓰는 브라우저는 스크립트를 막을 수 있으며, 그런 방문은 집계되지 않습니다. [서버 측 수집](/ko/docs/server-side)과 [Cloudflare 연동](/ko/docs/integrations#cloudflare)은 차단기의 영향을 받지 않으며, 자동화된 AI 크롤러와 검증된 서버 이벤트를 깔끔하게 기록합니다.
