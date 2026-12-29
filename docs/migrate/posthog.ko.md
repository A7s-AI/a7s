---
title: PostHog
description: 사이트의 웹 분석을 PostHog에서 A7s로 옮기는 프롬프트입니다.
---

PostHog는 `posthog-js`나 스니펫으로 로드하고 `posthog.init('phc_…', { … })`로 시작합니다. 페이지뷰를 기록하고, 자동 수집(autocapture)을 켜면 클릭과 폼 변경도 기록합니다. 직접 정의한 이벤트는 `posthog.capture(name, properties)`로 보냅니다.

PostHog는 프로덕트 분석, 세션 리플레이, 기능 플래그, 실험도 제공하지만 A7s에는 이런 기능이 없습니다. 이 중 하나라도 쓰고 있다면 그 용도로는 PostHog를 유지하고, 웹 분석(페이지뷰, 유입 경로, 주요 이벤트)만 옮기세요.

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | A7s 스크립트 태그 |
| 자동으로 수집되는 `$pageview` | 자동으로 전송되는 페이지뷰(싱글 페이지 앱 포함) |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| 클릭과 입력의 자동 수집 | 자동 수집 없음. 필요한 곳에 `a7s()` 호출을 추가하세요 |
| `posthog.identify(…)`, 그룹, 사용자 속성 | 없음: A7s는 사람을 식별하지 않습니다 |
| 서버 라이브러리의 `capture()` | 서버용 대응 기능 없음: 사용자가 그다음에 보는 페이지에서 이벤트를 보내세요 |
| 금액이 담긴 구매 이벤트 | `a7s('revenue', { amount, currency, orderId })` |

## 프롬프트

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트에 웹 분석용으로 PostHog 옆에 A7s를 추가해 주세요. 지금은 1단계만 하고 멈추세요.

1단계, 병행:
- 모든 페이지의 <head> 안에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
  스크립트는 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰 호출은 추가하지 마세요.
- 주요 이벤트(회원가입, 구매, 업그레이드 등)를 보내는 브라우저 측 posthog.capture(name, properties) 호출마다, 옆에 그 속성(문자열, 숫자, 불리언)을 최대 16개까지 넘기는 window.a7s?.(name, props)를 추가하세요. 프로덕트 분석에만 쓰이는 이벤트는 건너뛰고, PostHog 호출은 모두 그대로 두세요.
- 구매에는 통화 단위의 실제 금액과 주문 ID로 window.a7s?.('revenue', { amount, currency, orderId })를 추가하세요.
- identify() 데이터, 사용자 속성, 이메일 주소, 이름을 A7s에 넘기지 마세요.
- 마지막에 매핑한 이벤트와 건너뛴 이벤트를 모두 나열하세요.

2단계, 제가 요청할 때만: 다른 용도로 PostHog를 계속 쓴다면 PostHog의 페이지뷰 수집(capture_pageview)을 제거하고, 그렇지 않다면 PostHog를 완전히 제거하세요.
```
