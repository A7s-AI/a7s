---
title: 개인정보 옵션
description: 브라우저에서 URL을 필터링하고 동적 경로를 마스킹한 뒤 재방문자 식별 방식을 선택하세요.
---

## 브라우저에서 보내기 전에 URL 필터링하기

URL 필터링, 방문자 ID 저장, 동의 관리는 각각 독립적으로 설정합니다. 기존 `a7s.js`와 `a7s-quality.js`는 쿠키 없는 모드에서도 쿼리와 프래그먼트를 포함한 전체 페이지 URL과 브라우저가 제공하는 유입 URL을 전송할 수 있습니다. 전송 전에 필터링하려면 스크립트를 교체하고 다시 배포하세요. 기존 파일에 새 속성만 추가하면 적용되지 않습니다.

캠페인을 분석하려면 `standard`를 선택하세요. 캠페인과 유입 경로가 필요 없다면 `strict`를 선택하세요. 두 모드 모두 출처와 경로를 보존하고 프래그먼트를 제거합니다. 매개변수를 삭제해도 방문은 집계합니다.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

`standard`는 캠페인 필드 최대 5개(`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`)와 유입 URL의 출처만 유지합니다. 인식된 광고 클릭 ID는 `gclid=1`처럼 존재 여부만 표시합니다. `ref`와 `source`를 포함한 나머지 매개변수는 제거합니다. `strict`는 모든 쿼리와 유입 URL을 제거하므로 직접 유입 비율이 높아질 수 있습니다.

여행 사이트에서는 방문을 집계하면서 캠페인 이름만 남기고 검색어를 제거할 수 있습니다.

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

쿼리 전체와 유입 URL을 생략하려면 `data-url-privacy="strict"`를 사용하세요. SPA 경로 변경, 자동 이벤트, 맞춤 이벤트와 매출에도 같은 필터가 적용됩니다. 트래픽 품질을 측정하려면 동일한 속성으로 `a7s-quality-privacy.js`를 사용하세요.

내용을 제어할 수 있는 UTM 값만 남기세요. 경로와 허용된 값에도 개인정보가 들어갈 수 있습니다. 아래 태그는 두 UTM 필드만 남기고 유입 URL을 제거하며 두 경로의 동적 구간을 마스킹합니다.

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

`/orders/:id` 규칙은 `/orders/42/items`를 `/orders/:id/items`로 바꿉니다. 경로 시작부터 구간 단위로 대소문자를 구분해 비교합니다. 끝에 슬래시 없이 256자 이내의 패턴을 쉼표로 구분해 최대 32개까지 지정하세요. 각 패턴에는 `:id`와 같은 자리표시자가 필요합니다. 잘못된 규칙은 전송을 막을 수 있습니다.

속성을 제거하거나 이벤트 전송을 취소하려면 분석 스크립트가 **실행되기 전에** 직접 작성한 JavaScript에서 동기 전역 함수를 정의하세요. 태그에 `data-before-send="filterA7s"`를 추가하고 괄호나 점 없이 함수 이름만 지정하세요.

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

함수는 필터링된 `name`, `url`, `referrer`, `props`를 받습니다. 이벤트 이름은 유지하고 필요한 경우 동일 출처의 절대 URL 또는 속성을 변경한 뒤 이벤트를 반환하세요. URL 필터가 다시 적용됩니다. `null` 또는 `false`를 반환하면 전송을 취소합니다.

> **주의:** 함수가 없거나 오류가 발생하거나 Promise 또는 잘못된 값을 반환하면 전송이 조용히 건너뛰어집니다. **로그인한 사용자에게만 이 함수를 정의하지 마세요. 그렇지 않으면 로그인하지 않은 모든 방문자의 전송이 건너뛰어져 사이트 전체 집계가 중단됩니다.** 모든 페이지에 함수를 정의해 일반 방문자에게는 이벤트를 반환하고 제외할 방문에는 `null`을 반환하세요.

## 실제 요청 확인하기

브라우저 네트워크 패널에서 스크립트 다운로드와 첫 방문, SPA 경로 변경, 맞춤 이벤트 시의 `/api/event` 요청을 확인하세요. 페이지(`u`), 유입 URL(`r`), 속성(`p`), HTTP `Referer` 헤더를 점검하세요. `referrerpolicy="no-referrer"`는 스크립트 다운로드에 적용됩니다. 개인정보 보호 스크립트는 동일 출처 프록시를 포함한 이벤트 요청에서도 이 헤더를 생략합니다.

통계 데이터베이스에는 페이지의 호스트와 경로, 이용 가능한 UTM 필드, 외부 유입 URL의 호스트와 제공된 경로가 저장됩니다. 원본 쿼리는 페이지 URL에 저장되지 않습니다. 기존 스크립트나 서버 이벤트의 경우 `utm_source`가 없으면 `ref` 또는 `source` 값이 유입원으로 사용될 수 있습니다. 광고 매개변수 이름은 채널 분류에 영향을 줄 수 있습니다.

이벤트 이름, 속성, URL에 개인정보를 넣지 마세요. 민감한 경로는 명시적으로 마스킹하세요. 직접 전송하는 서버 이벤트와 프록시 로그는 별도로 필터링하세요. 기존 동의 절차를 유지하세요. 변경 사항은 이후 요청에만 적용됩니다.

## 기본값: 무작위 방문자 ID

기본적으로 스크립트는 브라우저의 로컬 스토리지에 `a7s_vid`라는 이름으로 무작위 ID 하나를 저장합니다. 그래야 내일 다시 찾아온 방문자를 같은 방문자로 셀 수 있습니다. 이 ID는 브라우저에서 만들어지며 그 사람에 관한 정보를 전혀 담고 있지 않습니다. A7s는 이 ID를 사이트와 결합한 단방향 해시만 저장하므로, 같은 브라우저라도 두 사이트에서는 서로 무관한 ID를 갖습니다.

이 ID 덕분에 재방문자, 여러 날에 걸친 방문, 첫 유입 경로로의 결제 귀속이 정확해집니다. `a7s('visitor')`는 이 ID를 반환하므로, 서버가 [결제를 보고](/ko/docs/revenue)할 때 구매자를 지정할 수 있습니다.

## 쿠키리스 모드

브라우저에 아무것도 저장하지 않아야 하는 사이트도 있습니다. 그런 사이트는 다음과 같이 하세요.

1. 태그에 `data-cookieless`를 추가하세요.

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. 사이트 설정에서 **쿠키리스**를 켜세요. 그래야 아직 예전 태그가 남아 있는 페이지가 보낸 ID를 무시합니다.

그러면 스크립트는 아무것도 저장하지 않습니다. 방문자는 매일 00:00(UTC)에 바뀌는 무작위 값, 사이트, IP 주소, 사용자 에이전트로 만든 해시로 식별합니다. 전날의 값은 폐기하므로 같은 사람을 날짜를 넘어 연결할 수 없고, 해시에서 주소를 되돌려 낼 수도 없습니다.

대신 포기해야 하는 것도 있습니다. 다른 날 다시 찾아온 방문자는 새 방문자로 집계되고, 나중 날짜에 이뤄진 결제는 그날의 방문에 귀속됩니다. `a7s('visitor')`는 `null`을 반환하므로, 결제를 보고하는 서버는 그 대신 구매자의 IP 주소와 사용자 에이전트를 보내야 하며, 이 정보는 같은 날 안에서만 일치합니다.

`X-A7s-Proxy-Token`과 `X-A7s-Client-IP`를 포함한 [신뢰할 수 있는 퍼스트파티 프록시](/ko/docs/script)로 이벤트를 보내면 쿠키리스 모드에서도 실제 방문자 IP 기반의 일일 솔트 해시 중복 제거가 정상 동작합니다. 모든 방문이 프록시 IP로 도착해 동일한 사용자 에이전트 방문자가 하나로 합쳐지는 현상은 `X-A7s-Proxy-Token`이 없는 기존 토큰 미사용 프록시에만 해당합니다.

## 신뢰할 수 있는 퍼스트파티 프록시의 개인정보 경계

- **로컬 위치 판별 전용(외부 API로 IP 미전송):** 프록시가 유효한 명시적 지리 헤더(`X-A7s-Country`, `X-A7s-Region`, `X-A7s-City`)를 제공하면 A7s가 이를 우선 사용합니다. 헤더가 없거나 같은 국가 내에서 지역·도시를 보완해야 할 때는 서버에 내장된 로컬 **DB-IP City Lite** 데이터베이스(CC BY 4.0, [db-ip.com](https://db-ip.com))로만 `X-A7s-Client-IP`를 판별하며, 방문자 IP를 외부 제3자 위치 정보 API로 전송하지 않습니다.
- **원본 IP 미저장 및 단방향 HMAC 속도 제한:** 프록시 모드에서 A7s는 속도 제한 버킷의 방문자 IP(IPv4 또는 IPv6 `/64`)를 단방향 HMAC으로 해시하며, 분석 이벤트·매출 기록·애플리케이션 로그에 원본 방문자 IP를 저장하지 않습니다. 다만 고객이 직접 운영하는 앞단 CDN이나 리버스 프록시의 액세스 로그 보관 정책은 고객 측 설정에 따릅니다.
- **프록시 토큰 단방향 해시만 저장:** 사이트 프록시 토큰은 생성 또는 순환 시 한 번만 표시되며, A7s 데이터베이스에는 단방향 해시와 짧은 접두사만 저장하고 평문 토큰은 저장하지 않습니다.

## A7s가 절대 저장하지 않는 것

- IP 주소. 요청을 처리하는 동안에만 쓰이며 분석 데이터베이스에는 기록되지 않습니다.
- 사용자 에이전트 전체 문자열. 여기서 읽어 낸 브라우저, 운영체제, 기기만 보관합니다.
- 한 사람을 여러 사이트에 걸쳐 추적할 수 있는 정보.

## 동의

A7s는 동의 배너를 띄우지 않습니다. 사이트가 방문자에게 동의를 받아야 하는지는 사이트에 적용되는 법과 사이트가 쓰는 다른 도구에 따라 달라집니다. 이 페이지와 [개인정보처리방침](/ko/privacy)에서 A7s가 무엇을 저장하는지 정확히 설명하니, 이를 보고 판단하세요. 쿠키리스 모드에서는 스크립트가 브라우저에 아무것도 저장하지 않습니다.

## 데이터 저장 위치

통계는 미국에 있는 서버에 저장됩니다.
