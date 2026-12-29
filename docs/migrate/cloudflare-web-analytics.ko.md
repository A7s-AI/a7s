---
title: Cloudflare Web Analytics
description: Cloudflare 비콘을 A7s로 바꾸고, 엣지에서 AI 크롤러를 집계하세요.
---

Cloudflare Web Analytics는 `data-cf-beacon` 토큰이 붙은 비콘 스크립트 `static.cloudflareinsights.com/beacon.min.js`입니다. Cloudflare 프록시 뒤에 있는 사이트에는 자동으로 삽입될 수도 있으며, 이 경우 코드에는 아무 흔적도 없습니다. 맞춤 이벤트가 없으므로 옮길 이벤트도 없습니다.

| Cloudflare Web Analytics | A7s |
| --- | --- |
| 비콘 스크립트 | A7s 스크립트 태그 |
| 프록시를 거치는 사이트의 자동 삽입 | 삽입할 것 없음: 태그를 추가하고, 전환할 때 Cloudflare에서 자동 삽입을 끄세요 |
| 페이지뷰 | 페이지뷰(싱글 페이지 앱 포함) |

Cloudflare가 영역(zone)마다 보여 주는 트래픽 수치는 사람, 크롤러, 정적 파일을 가리지 않고 모든 요청을 셉니다. A7s는 사람은 스크립트로, AI는 [서버 측 수집](/ko/docs/server-side)으로 셉니다. 사이트가 Cloudflare를 쓴다면 그 문서의 Worker 예제로 엣지에서 바로 AI 크롤러를 보고할 수 있습니다.

비콘은 브라우저에 아무것도 저장하지 않습니다. A7s는 기본적으로 무작위 ID를 저장하므로, 이 특성을 유지하고 싶다면 [쿠키리스 모드](/ko/docs/privacy-options)를 쓰세요.

## 프롬프트

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트의 분석 도구를 두 단계에 걸쳐 Cloudflare Web Analytics에서 A7s로 옮겨 주세요. 지금은 1단계만 하고 멈추세요.

1단계, 병행:
- 모든 페이지의 <head> 안에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
  스크립트는 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰 호출은 추가하지 마세요.
- 기존 beacon.min.js 태그는 그대로 두세요. 코드에 그런 태그가 없다면 알려 주세요. Cloudflare가 자동으로 삽입하고 있을 가능성이 높으니 제가 대시보드를 확인하겠습니다.
- 마지막에 변경한 파일을 나열하세요.

2단계, 제가 요청할 때만: beacon.min.js 태그와 그 토큰을 제거하세요. 자동 삽입이 켜져 있었다면 Cloudflare 대시보드에서 끄라고 저에게 알려 주세요.
```
