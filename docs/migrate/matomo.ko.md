---
title: Matomo
description: A prompt that moves a site from Matomo to A7s, mapping `_paq.push` events and ecommerce orders.
---

## 과거 CSV 데이터 원클릭 가져오기

일별 CSV를 내보내 **사이트 설정 → `#import-history`**에 바로 업로드하세요. 컬럼명, 구분자(`,` / `;`), 국가명을 자동 인식하고 기준일 보호와 추가 전용 행 단위 중복 제거로 안전하게 가져옵니다.

Matomo queues calls through `window._paq.push([...])` for page views, link tracking, custom events (`trackEvent`), and orders (`trackEcommerceOrder`).

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s script tag |
| `_paq.push(['trackPageView'])` | Automatic (including SPA routes) |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

브라우저 저장 없이 쓰려면 [개인정보 옵션](/ko/docs/privacy-options)을 참고하세요. [A7s vs Matomo 비교 페이지](/ko/vs/matomo)도 함께 확인하세요.

## 에이전트 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Matomo to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once, next to the Matomo script:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Next to every _paq.push(['trackEvent', category, action, name, value]), add window.a7s?.(action || category, { category, name, value }). Skip trackPageView.
- Next to _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]), add window.a7s?.('revenue', { amount: grandTotal, currency, orderId }) using the project's real three-letter currency code.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove the Matomo/Piwik script, _paq initialization, every _paq.push() call, and any Matomo environment variables.
```
