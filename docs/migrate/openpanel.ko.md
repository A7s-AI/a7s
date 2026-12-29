---
title: OpenPanel
description: OpenPanel에서 A7s로 안전하게 2단계 마이그레이션하는 에이전트 프롬프트 (이벤트, AI 크롤러, 매출 귀속 포함).
---

## 과거 데이터 가져오기 및 마이그레이션

OpenPanel에서 일별 CSV를 내보내 **사이트 설정 → `#import-history`** 에 업로드하세요. A7s가 컬럼을 자동 인식하고 전환일 중복 집계 방지 및 추가 전용 행 단위 중복 제거를 적용합니다.

OpenPanel loads `op1.js` from `openpanel.dev` (`3.58 KB` gzip measured) or `@openpanel/web` and tracks events via `op.track(name, props)`.

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | `a7s-privacy.js` (`data-site`) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

브라우저 저장소 없는 추적이 필요하신가요? [개인정보 옵션](/ko/docs/privacy-options)과 전체 비교 [A7s vs OpenPanel](/ko/vs/openpanel)을 확인하세요.

## 에이전트 실행 프롬프트

```text
My A7s site key is SITE_KEY. Move this project's analytics from OpenPanel to A7s in two steps. Do step 1 now, then stop.

Step 1, side by side:
- Add these two lines, in this order, inside <head> on every page, once:
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  Do not add an integrity attribute to this tag. The script gets updates, and browsers would then refuse to load it.
  The script counts page views by itself, route changes included. Add no page view calls.
- Mirror every `op.track(name, props)` or `window.op('track', name, props)` call to `window.a7s?.(name, props)` (omit any PII fields).
- Skip `op.screenView()` (A7s tracks SPA routes automatically) and skip `op.identify()` / `op.setGlobalProperties()` containing personal data.
- Do not send email addresses, names or other personal data to A7s.
- At the end, list every event you mapped and every one you could not.

Step 2, only when I ask: remove `openpanel.dev/op1.js`, `@openpanel/web` / `@openpanel/nextjs` packages, all `op.*()` calls, and OpenPanel client IDs.
```
