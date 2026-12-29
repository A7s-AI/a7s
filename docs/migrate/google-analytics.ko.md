---
title: Google Analytics 4
description: 이벤트와 구매까지 포함해 사이트를 GA4에서 A7s로 옮기는 프롬프트입니다.
---

## GA4 과거 데이터 원클릭 가져오기 (OAuth 또는 CSV)

**사이트 설정 → `#ga4-import`**에서 읽기 전용 Google OAuth(`analytics.readonly`와 연결된 Google 계정을 식별·표시하기 위한 `openid`, `email`만 요청하며 GA4 쓰기·관리 권한 없음)로 연결해 최대 **2년**치 일별 데이터(페이지·출처·채널·국가·기기·브라우저·OS·이벤트)를 기준일 자동 보호와 함께 가져올 수 있습니다. `#import-history`에서 GA4 CSV 직접 업로드도 지원합니다.

GA4는 `gtag.js` 스니펫(`googletagmanager.com/gtag/js?id=G-…`)이나 Google Tag Manager로 로드됩니다. 이벤트는 `gtag('event', …)`로 보내며, 구매는 `value`, `currency`, `transaction_id`가 담긴 `purchase` 이벤트입니다.

| GA4 | A7s |
| --- | --- |
| `gtag.js` 스니펫 | A7s 스크립트 태그 |
| 자동으로 전송되는 페이지뷰 | 자동으로 전송되는 페이지뷰(싱글 페이지 앱 포함) |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID와 사용자 속성 | 없음: A7s는 사람을 식별하지 않습니다 |
| 향상된 측정(스크롤, 이탈 클릭, 다운로드) | 자동 수집 없음. 필요한 곳에 `a7s()` 호출을 추가하세요 |

## 프롬프트

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트의 분석 도구를 두 단계에 걸쳐 Google Analytics 4에서 A7s로 옮겨 주세요. 지금은 1단계만 하고 멈추세요.

1단계, 병행:
- 모든 페이지의 <head> 안, 기존 GA4 코드 옆에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
  스크립트는 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰 호출은 추가하지 마세요.
- 모든 gtag('event', name, params) 호출 옆에 window.a7s?.(name, props)를 추가하세요. props에는 같은 파라미터(문자열, 숫자, 불리언)를 최대 16개까지 담으세요. gtag 호출은 그대로 두세요.
- gtag('event', 'purchase', ...) 옆에는 window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id })를 추가하세요.
- user_id, 이메일 주소, 이름, 그 밖의 개인정보를 A7s에 넘기지 마세요.
- GA4가 Google Tag Manager로 실행된다면 컨테이너는 바꾸지 말고, 대신 제가 확인해야 할 태그와 트리거를 알려 주세요.
- 마지막에 매핑한 이벤트와 매핑하지 못한 이벤트를 모두 나열하세요.

2단계, 제가 요청할 때만: gtag.js, GA4 측정 ID, 모든 gtag() 호출, GA4 관련 패키지와 환경 변수를 제거하세요.
```

## 전환한 뒤

주요 이벤트, 잠재고객, Google Ads 연결처럼 Google의 관리 화면에 있는 설정은 코드에 옮길 것이 없으므로 에이전트가 가져올 수 없습니다. Google Tag Manager가 GA4만 로드했다면 2단계에서 그 스니펫도 함께 제거하세요.

## 원클릭 GA4 과거 데이터 가져오기 (OAuth) 및 자동 이벤트

**설정 → 연동**에서 **Google Analytics 4**를 읽기 전용 OAuth로 연결하면 전환일 중복 없이 과거 일별 데이터를 한 번에 가져올 수 있습니다. 또한 `a7s-privacy.js`는 `data-outbound-links`, `data-file-downloads`, `data-scroll-depth`, `data-form-submissions` 속성을 기본 지원합니다.
