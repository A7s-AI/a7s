---
title: Fathom Analytics
description: A prompt that moves a site from Fathom Analytics to A7s, events and revenue values included.
---

## 과거 CSV 데이터 원클릭 가져오기

일별 CSV를 내보내 **사이트 설정 → `#import-history`**에 바로 업로드하세요. 컬럼명, 구분자(`,` / `;`), 국가명을 자동 인식하고 기준일 보호와 추가 전용 행 단위 중복 제거로 안전하게 가져옵니다.

Fathom loads `script.js` from `cdn.usefathom.com` (or a custom domain) and tracks goals via `fathom.trackEvent(name, { _value })` (where `_value` is usually in cents).

| Fathom Analytics | A7s |
| --- | --- |
| Fathom script tag (`data-site`) | A7s script tag (`data-site`) |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | Automatic on History API changes |

브라우저 저장 없이 쓰려면 [개인정보 옵션](/ko/docs/privacy-options)을 참고하세요. [A7s vs Fathom Analytics 비교 페이지](/ko/vs/fathom)도 함께 확인하세요.

## 에이전트 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Fathom Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Fathom Analytics script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every fathom.trackEvent(name) call without payment value, add window.a7s?.(name).
- When fathom.trackEvent(name, { _value }) represents a completed payment (Fathom stores cents), add window.a7s?.('revenue', { amount: _value / 100, currency, orderId }) using the real currency and order id (tell me if either is missing instead of guessing).
- Skip fathom.trackPageview() because A7s already counts SPA route transitions.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the Fathom script, fathom-client imports, every fathom.*() call, and related environment variables.
```
