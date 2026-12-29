---
title: Simple Analytics
description: A prompt that moves a site from Simple Analytics to A7s, including `sa_event` and auto-events.
---

## 과거 CSV 데이터 원클릭 가져오기

일별 CSV를 내보내 **사이트 설정 → `#import-history`**에 바로 업로드하세요. 컬럼명, 구분자(`,` / `;`), 국가명을 자동 인식하고 기준일 보호와 추가 전용 행 단위 중복 제거로 안전하게 가져옵니다.

Simple Analytics loads `latest.js` (and optionally `auto-events.js`) and sends custom events through `window.sa_event(name, metadata)`.

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` script tag | A7s script tag |
| `auto-events.js` (outbound / downloads) | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

브라우저 저장 없이 쓰려면 [개인정보 옵션](/ko/docs/privacy-options)을 참고하세요. [A7s vs Simple Analytics 비교 페이지](/ko/vs/simple-analytics)도 함께 확인하세요.

## 에이전트 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Simple Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Simple Analytics script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every window.sa_event?.(name, metadata) call, add window.a7s?.(name, metadata).
- On links/buttons carrying data-sa-link-event="name", also add data-a7s-event="name".
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove Simple Analytics latest.js / auto-events.js scripts, every sa_event() call, data-sa-* attributes, and noscript pixel tags.
```
