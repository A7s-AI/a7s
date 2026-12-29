---
title: 에이전트로 설치하기
description: Claude Code, Codex, Antigravity에 붙여 넣으면 프로젝트에 A7s를 추가해 주는 프롬프트입니다.
---

아래 프롬프트를 Claude Code, Codex 또는 Antigravity에 붙여 넣고 두 곳의 `SITE_KEY`를 사이트 설치 페이지에 표시된 공개 키(`s_…`)로 바꾸세요. 쿠키리스 모드나 프록시를 사용한다면 설치 페이지에서 설정한 태그를 복사하세요. 에이전트가 인터넷에 연결되지 않아도 기본 설치는 가능합니다.

```text
제 A7s 사이트 키는 SITE_KEY입니다. 이 프로젝트에 A7s 웹 분석을 추가해 주세요.

1. 모든 페이지의 <head>가 렌더링되는 곳(예: Next.js의 app/layout.tsx, Vite 앱의 index.html, 서버 렌더링 사이트의 기본 템플릿)을 찾아, <head> 안에 다음 두 줄을 이 순서대로 한 번만 추가하세요.
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   이 태그에 integrity 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다.
   설정된 스크립트를 사용하세요. URL 개인정보 보호, 경로 마스킹, 콜백, 리퍼러 정책을 유지하세요. 개인정보 보호 버전으로 변경할 때는 속성과 스크립트 URL을 함께 변경하세요.
   스크립트는 싱글 페이지 앱의 라우트 변경을 포함해 페이지뷰를 스스로 집계합니다. 페이지뷰를 보내는 코드는 따로 추가하지 마세요.
   기존 CSP, 동의 확인 절차 및 사용자 지정 태그 속성을 유지하세요. 문서를 읽을 수 없으면 태그만 설치하고 확인한 뒤 건너뛴 단계를 알려 주세요.
2. 결제 기능이 있으면 먼저 https://a7s.ai/ko/docs/revenue.md 문서를 읽으세요. 주문당 한 가지 방식만 사용하며 기본 커넥터, 자체 웹훅 순으로 선택하세요. 둘 다 없을 때만 결제 성공 확인 후 실제 금액, 통화, 주문 ID로 한 번 보고하세요.
3. 결제를 지연시키지 마세요. 브라우저에서 try/catch로 window.a7s?.('visitor')를 동기 호출하세요. 소문자 16진수 32자로 된 유효한 ID인 경우에만 기존 메타데이터에 a7s_visitor_id를 추가하세요. 그 외에는 이 필드를 생략하고 즉시 결제를 진행하세요. 콜백을 기다리지 마세요.
4. 정적 사이트에서는 이 단계를 건너뛰세요. 크롤러 수집 코드를 작성하기 전에 https://a7s.ai/ko/docs/server-side.md 문서를 읽고 실행 환경에 맞는 예제를 기존 미들웨어에 병합하세요. 예제를 가져올 수 없으면 서버를 변경하지 말고 이유를 알려 주세요.
5. 시크릿 키는 환경 변수 A7S_SECRET_KEY에서 읽으세요. 클라이언트 코드나 저장소에는 절대 넣지 마세요. 이 변수는 제가 직접 설정하겠습니다.
6. 이름, 이메일 주소, 사용자 ID를 A7s에 보내지 말고, 다른 분석 도구는 제거하지 마세요.
7. 작업이 끝나면 변경한 파일 목록과, 제대로 작동하는지 확인하는 방법을 알려 주세요.
```

## 주소 하나로 전체 설정 맡기기

전체 설정에는 온라인 가이드를 사용하세요. `SITE_KEY`를 공개 키로 바꾸거나 `?site=SITE_KEY`를 삭제하면 에이전트가 사이트를 찾거나 추가하도록 도와줍니다. 쿠키리스 사이트라면 공개 키가 포함된 URL 끝에 `&cookieless=1`을 추가하세요.

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

영문 가이드는 에이전트에게 사용자 언어로 답하고 맞춤 이벤트를 추가하기 전에 승인을 받도록 안내합니다. MCP 연결은 선택 사항입니다. 필요한 도구를 사용할 수 있으면 사이트를 추가하고 승인된 퍼널을 만듭니다. 그렇지 않으면 A7s에서 확인할 수 있는 링크를 제공합니다. 기존 분석 도구는 그대로 유지합니다.

## 결과 확인하기

- 스텁과 태그가 모든 페이지의 `<head>`에 한 번씩만 들어 있습니다. 태그를 두 번 불러오는 페이지는 페이지뷰가 매번 두 번씩 집계됩니다.
- 태그에 들어간 키가 A7s가 이 사이트에 대해 보여 주는 키와 같습니다.
- 시크릿 키는 환경 설정에만 있고, 에이전트가 변경한 파일에는 없습니다.
- 배포한 뒤 브라우저에서 사이트를 열면 대시보드에 방문이 나타납니다.

직접 설치하고 싶다면 [빠른 시작](/ko/docs)을 따라 하세요.

## 새 프로젝트를 처음부터 시작하시나요?

아직 기존 웹사이트가 없고 코딩 에이전트로 새 제품을 처음부터 만들고 싶다면 MIT 오픈소스 [A7s Builder](https://builder.a7s.ai/ko/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=ko)([GitHub](https://github.com/A7s-AI/a7s-builder))를 사용해 보세요. Cloudflare Workers, D1, R2, 결제 연동 및 A7s 분석 루프가 기본으로 포함되어 있으며, 에이전트 플레이북은 `https://builder.a7s.ai/start.md` 에서 확인할 수 있습니다.
