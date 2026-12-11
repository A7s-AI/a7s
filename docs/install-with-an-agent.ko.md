---
title: 에이전트로 설치하기
description: Claude Code, Codex, Cursor에 붙여 넣으면 프로젝트에 A7s를 추가해 주는 프롬프트입니다.
---

알맞은 레이아웃 파일을 찾는 것보다 코딩 에이전트가 프로젝트에 A7s를 추가하는 편이 더 빠릅니다. 아래 프롬프트를 Claude Code, Codex, Cursor 또는 저장소에서 작업하는 다른 에이전트에 붙여 넣으세요. 먼저 첫 줄의 `SITE_KEY`를 사이트 키로 바꾸세요. 사이트 키는 사이트를 추가할 때 A7s가 보여 줍니다.

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트에 A7s 웹 분석을 추가해 주세요.

1. 모든 페이지의 <head>가 렌더링되는 곳(예: Next.js의 app/layout.tsx, Vite 앱의 index.html, 서버 렌더링 사이트의 기본 템플릿)을 찾아, <head> 안에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   스크립트는 싱글 페이지 앱의 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰를 보내는 코드는 따로 추가하지 마세요.
2. 결제가 프로젝트 자체의 성공 페이지나 감사 페이지에서 끝난다면, 그 페이지에서 결제마다 한 번씩 보고하세요.
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   amount에는 센트 같은 최소 단위가 아니라 통화 단위로 실제 금액을, currency에는 ISO 통화 코드를, orderId에는 주문 ID를 넣으세요.
3. 결제가 서버에서 확정된다면(결제 웹훅), 결제를 시작할 때 window.a7s('visitor', (id) => ...)로 방문자 ID를 받아 결제에 넘기고(예: 결제의 metadata에 담기), 웹훅이 결제, 갱신, 환불을 같은 주문 ID로 하나씩 보고하게 하세요. 보고 방법은 https://a7s.ai/ko/docs/revenue 문서에 있습니다.
4. 사이트에 자체 서버나 엣지 코드(Next.js의 middleware 또는 proxy, Express, Hono, Cloudflare Worker)가 있다면, 자동화된 클라이언트의 요청을 보고하세요. 보고 방법은 https://a7s.ai/ko/docs/server-side 문서에 있습니다.
5. 시크릿 키는 환경 변수 A7S_SECRET_KEY에서 읽으세요. 클라이언트 코드나 저장소에는 절대 넣지 마세요. 이 변수는 제가 직접 설정하겠습니다.
6. 이름, 이메일 주소, 사용자 ID를 A7s에 보내지 말고, 다른 분석 도구는 제거하지 마세요.
7. 작업이 끝나면 변경한 파일 목록과, 제대로 작동하는지 확인하는 방법을 알려 주세요.
```

## 주소 하나로 전체 설정 맡기기

위 프롬프트는 태그와 매출까지만 다룹니다. 나머지는 사이트 키와 함께 이 플레이북을 에이전트에게 넘기세요.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md`는 코딩 에이전트를 위해 작성되었습니다. 태그, 서버에서의 AI 크롤러 보고, 제품의 핵심 행동에 대한 커스텀 이벤트(에이전트가 제안하고 승인을 기다립니다), 매출, 퍼널(퍼널마다 링크를 받아 A7s에서 클릭 한 번으로 확정), 이전 도구의 기록 가져오기, MCP 서버까지 순서대로 진행합니다. A7s의 각 사이트 설치 페이지에서 복사하는 프롬프트는 이미 이 플레이북을 가리킵니다.

## 결과 확인하기

- 스텁과 태그가 모든 페이지의 `<head>`에 한 번씩만 들어 있습니다. 태그를 두 번 불러오는 페이지는 페이지뷰가 매번 두 번씩 집계됩니다.
- 태그에 들어간 키가 A7s가 이 사이트에 대해 보여 주는 키와 같습니다.
- 시크릿 키는 환경 설정에만 있고, 에이전트가 변경한 파일에는 없습니다.
- 배포한 뒤 브라우저에서 사이트를 열면 대시보드에 방문이 나타납니다.

직접 설치하고 싶다면 [빠른 시작](/ko/docs)을 따라 하세요.
