---
title: Statcounter
description: Statcounter에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Statcounter에서 일별 CSV를 내보내 **사이트 설정 → `#import-history`** 에 업로드하세요. A7s가 컬럼을 자동 인식하고 전환일 중복 집계 방지 및 추가 전용 행 단위 중복 제거를 적용합니다.

Statcounter loads `counter.js` (`18.65 KB` gzip / `55 KB` raw measured) along with `sc_project` and `sc_security` globals.

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| 500-pageview free log cap | A7s 100K human PV/mo free forever |
| Legacy noscript image pixel | Remove in Stage 2; A7s is modern cookieless telemetry |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Statcounter](/ko/vs/statcounter)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Statcounter to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Add the A7s snippet next to the existing Statcounter `sc_project` / `counter.js` block without deleting Statcounter yet.
- Check for any custom Statcounter click handlers and mirror them to `window.a7s?.(name)`.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `statcounter.com/counter/counter.js`, `sc_project`/`sc_security`/`sc_invisible` globals, and `<noscript>` Statcounter pixels.
```
