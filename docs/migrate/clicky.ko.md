---
title: Clicky Web Analytics
description: Clicky Web Analytics에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Clicky Web Analytics에서 일별 CSV를 내보내 **사이트 설정 → `#import-history`** 에 업로드하세요. A7s가 컬럼을 자동 인식하고 전환일 중복 집계 방지 및 추가 전용 행 단위 중복 제거를 적용합니다.

Clicky loads legacy scripts from `static.getclicky.com` and logs custom goals via `clicky.goal(id, revenue)` and `clicky.log(href, title, type)`.

| Clicky Web Analytics | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | `a7s-privacy.js` (`data-site`) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Clicky Web Analytics](/ko/vs/clicky)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Clicky Web Analytics to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror `clicky.log(href, title, 'click'|'download'|'outbound')` to `window.a7s?.(title || href)`.
- For `clicky.goal(name, revenue)`, mirror to `window.a7s?.('revenue', { amount: revenue, currency, orderId })` when it is a real payment (never invent an orderId).
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `static.getclicky.com` scripts, `clicky_site_ids`, noscript tracking pixels, and all `clicky.*()` calls.
```
