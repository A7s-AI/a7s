---
title: Umami
description: 이벤트와 매출까지 포함해 사이트를 Umami에서 A7s로 옮기는 프롬프트입니다.
---

## Umami 과거 데이터 원클릭 가져오기 (원본 이벤트 CSV 8개 테이블 자동 분해 / 요약 CSV)

**사이트 설정 → `#import-history`**에 Umami `website_event` 원본 CSV(`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_type`, `event_name`)를 업로드하면 브라우저에서 최대 **8개 일별 테이블**로 자동 집계·분해하여 중복 없이 가져옵니다.

Umami는 Umami Cloud나 자체 서버의 스크립트로 로드되며, 스크립트에 `data-website-id` 속성이 붙습니다. 이벤트는 `umami.track('name', data)`로 보내거나, 링크와 버튼에 `data-umami-event` 속성을 붙여 보냅니다. 매출은 데이터에 `revenue`와 `currency`가 담긴 이벤트입니다.

| Umami | A7s |
| --- | --- |
| Umami 스크립트 | A7s 스크립트 태그 |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"`과 `data-umami-event-plan="pro"` | `a7s('signup', { plan: 'pro' })`를 호출하는 클릭 핸들러 |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`, 주문 ID는 실제 값으로 |
| `umami.identify(…)` | 없음: A7s는 사람을 식별하지 않습니다 |

Umami는 브라우저에 아무것도 저장하지 않습니다. A7s는 기본적으로 무작위 ID를 저장하므로, 이 특성을 유지하고 싶다면 [쿠키리스 모드](/ko/docs/privacy-options)를 쓰세요.

## 프롬프트

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트의 분석 도구를 두 단계에 걸쳐 Umami에서 A7s로 옮겨 주세요. 지금은 1단계만 하고 멈추세요.

1단계, 병행:
- 모든 페이지의 <head> 안, Umami 스크립트 옆에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
  스크립트는 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰 호출은 추가하지 마세요.
- 모든 umami.track(name, data) 호출 옆에, 같은 data(문자열, 숫자, 불리언)를 최대 16개까지 넘기는 window.a7s?.(name, data)를 추가하세요. Umami 호출은 그대로 두세요.
- data-umami-event 속성이 붙은 요소에는, data-umami-event-* 속성에서 props를 가져와 window.a7s?.(name, props)를 호출하는 클릭 핸들러를 추가하세요.
- Umami가 revenue와 currency를 받는 곳에는 주변 코드가 알고 있는 주문 ID로 window.a7s?.('revenue', { amount, currency, orderId })를 추가하세요. 주문 ID가 없다면 임의로 만들지 말고 저에게 알려 주세요.
- umami.identify() 데이터, 이메일 주소, 이름을 A7s에 넘기지 마세요.
- 마지막에 매핑한 이벤트와 매핑하지 못한 이벤트를 모두 나열하세요.

2단계, 제가 요청할 때만: Umami 스크립트, 모든 umami.* 호출과 data-umami-* 속성, 관련 환경 변수를 제거하세요.
```
