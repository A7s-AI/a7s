---
title: Vercel Web Analytics
description: 사이트를 Vercel Web Analytics에서 A7s로 옮기는 프롬프트입니다.
---

Vercel Web Analytics는 `@vercel/analytics` 패키지로 제공됩니다. 루트 레이아웃에 두는 `<Analytics />` 컴포넌트와, 브라우저나 서버에서 맞춤 이벤트를 보내는 `track(name, properties)`로 이루어집니다.

| Vercel Web Analytics | A7s |
| --- | --- |
| `@vercel/analytics`의 `<Analytics />` | 루트 레이아웃의 A7s 스크립트 태그 |
| 브라우저의 `track('Signup', { plan: 'pro' })` | `a7s('Signup', { plan: 'pro' })` |
| `@vercel/analytics/server`의 `track()` | 서버용 대응 기능 없음: 사용자가 그다음에 보는 페이지에서 이벤트를 보내세요 |
| 페이지를 제외하는 `beforeSend` | 집계하려는 페이지에만 태그 넣기 |

Speed Insights(`@vercel/speed-insights`)는 성능을 측정합니다. A7s에는 없는 기능이니, 쓰고 있다면 그대로 두세요.

Vercel Web Analytics는 브라우저에 아무것도 저장하지 않습니다. A7s는 기본적으로 무작위 ID를 저장하므로, 이 특성을 유지하고 싶다면 [쿠키리스 모드](/ko/docs/privacy-options)를 쓰세요.

사이트가 Vercel에서 실행된다면 [서버 측 수집](/ko/docs/server-side)의 Next.js 예제로, JavaScript를 실행하지 않는 AI 크롤러를 보고할 수 있습니다.

## 프롬프트

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트의 분석 도구를 두 단계에 걸쳐 Vercel Web Analytics에서 A7s로 옮겨 주세요. 지금은 1단계만 하고 멈추세요.

1단계, 병행:
- 루트 레이아웃의 <head> 안, <Analytics /> 옆에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
  스크립트는 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰 호출은 추가하지 마세요.
- @vercel/analytics의 브라우저 측 track(name, properties) 호출마다, 옆에 같은 properties를 넘기는 window.a7s?.(name, properties)를 추가하세요. 기존 호출은 그대로 두세요.
- @vercel/analytics/server의 track() 호출은, 그 행동 뒤에 사용자가 보게 되는 페이지를 찾아 그곳에 넣을 a7s() 호출을 제안해 주세요. 서버 측 호출은 추가하지 마세요.
- 이메일 주소, 이름, 사용자 ID를 A7s에 보내지 마세요.
- @vercel/speed-insights는 건드리지 마세요.
- 마지막에 매핑한 이벤트와 매핑하지 못한 이벤트를 모두 나열하세요.

2단계, 제가 요청할 때만: <Analytics />, 모든 track() 호출, @vercel/analytics 패키지를 제거하세요.
```
