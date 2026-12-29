---
title: Swetrix
description: Swetrix에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

Swetrix에서 일별 CSV를 내보내 **사이트 설정 → `#import-history`** 에 업로드하세요. A7s가 컬럼을 자동 인식하고 전환일 중복 집계 방지 및 추가 전용 행 단위 중복 제거를 적용합니다.

Swetrix loads `swetrix.js` from `swetrix.org` (`6.54 KB` gzip measured) and tracks events via `swetrix.track({ ev, meta })`.

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | `a7s-privacy.js` (`data-site`) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Automatic on page load & SPA routes |
| `swetrix.trackErrors()` | Keep separate dedicated error tracker (e.g. Sentry) if needed |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs Swetrix](/ko/vs/swetrix)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from Swetrix to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `swetrix.track({ ev, meta })` call to `window.a7s?.(ev, meta)` (exclude PII).
- Skip `swetrix.trackViews()` (A7s tracks pageviews and SPA transitions automatically).
- Note any `swetrix.trackErrors()` usage so I know whether to keep a separate error logger before Stage 2.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `swetrix.org/swetrix.js`, `swetrix` npm package, `swetrix.init()`, and all `swetrix.track*()` calls.
```
