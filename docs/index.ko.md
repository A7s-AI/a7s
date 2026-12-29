---
title: 빠른 시작
description: 몇 분이면 웹사이트에 A7s를 추가하고, 사람과 AI를 따로 집계한 결과를 볼 수 있습니다.
---

A7s는 웹사이트 방문자를 두 그룹으로 나눠 셉니다. 브라우저를 쓰는 사람, 그리고 페이지를 읽는 AI 시스템입니다. 어떤 AI 어시스턴트가 사람들을 보내 주는지 보여 주고, 결제를 보고하면 유입 경로마다 매출이 얼마인지도 보여 줍니다.

[신뢰할 수 있는 입력이 있는 방문 보기 →](/ko/docs/traffic-quality)

## 1. 계정 만들기

Google 계정이나 이메일로 받은 코드로 [회원가입](/ko/auth/register)하세요. 무료 요금제는 카드가 필요 없습니다. 계정을 만들면 워크스페이스가 하나 생기며, 사이트는 이 워크스페이스에 담깁니다.

## 2. 사이트 추가하기

대시보드에서 도메인(예: `example.com`)으로 사이트를 추가하세요. 하위 도메인 방문도 같은 사이트로 집계됩니다. 보고서에 쓸 시간대도 고르세요. 하루는 그 시간대의 자정에 시작합니다.

그러면 A7s가 이 사이트의 스크립트 태그를 보여 줍니다. 태그의 `data-site` 값이 사이트 키입니다. 사이트 키는 공개 정보입니다. 페이지에 그대로 들어가며, 이벤트가 어느 사이트의 것인지 A7s에 알려 주는 역할만 합니다.

## 3. 스크립트 태그 추가하기

사이트의 모든 페이지에서 `<head>` 안에 태그를 넣으세요.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**이 태그에 `integrity` 속성을 추가하지 마세요.** 브라우저가 파일을 고정된 해시 값과 비교하게 되어, 다음에 스크립트가 업데이트되면 로드를 거부하고 데이터가 더 이상 들어오지 않습니다.

[URL 개인정보 보호](/ko/docs/privacy-options) · 개인정보 보호 스크립트를 사용하면 브라우저가 전송 전에 URL을 필터링합니다. 기존 태그를 교체하고 동의 절차와 프록시 설정은 유지하세요.

`SITE_KEY`를 사이트 키로 바꾸세요. 페이지가 로드되는 동안 코드에서 `a7s()`를 호출한다면, [스크립트 태그](/ko/docs/script)에 있는 한 줄짜리 스텁을 태그 앞에 넣으세요. 보통은 공통 레이아웃이나 템플릿 하나가 모든 페이지의 `<head>`를 렌더링하므로, 태그는 그곳에 한 번만 넣으면 됩니다. 태그가 하는 일은 [스크립트 태그](/ko/docs/script)에서, 주요 프레임워크에서 태그를 넣을 위치는 [싱글 페이지 앱](/ko/docs/single-page-apps)에서 설명합니다.

이 단계는 코딩 에이전트에게 맡길 수도 있습니다. [에이전트로 설치하기](/ko/docs/install-with-an-agent)에 Claude Code, Codex, Antigravity에 붙여 넣을 프롬프트가 있습니다.

## 4. 작동 확인하기

배포한 뒤 브라우저에서 사이트를 열고, A7s에서 그 사이트의 대시보드를 여세요. 방금 한 방문이 보입니다.

![사람 방문자, AI 크롤러, 유입 출처, 매출을 한 화면에서 보여 주는 A7s 실시간 대시보드](./media/dashboard-overview-en.png)

전에는 들어오던 데이터가 끊겼다면 [데이터가 갑자기 끊긴 이유는 무엇인가요?](/ko/docs/script#데이터가-갑자기-끊긴-이유는-무엇인가요)를 확인하세요.

스크립트는 `localhost`를 비롯한 로컬 주소에서는 아무것도 보내지 않으므로, 개발 서버가 제공하는 페이지는 집계되지 않습니다. 로컬에서 시험하려면 도메인이 `localhost`인 사이트를 하나 더 추가하고, 개발하는 동안 태그에 `data-debug`를 붙이세요. 그러면 `localhost`에서도 이벤트를 보내고, 각 이벤트를 브라우저 콘솔에 기록합니다.

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. JavaScript를 실행하지 않는 AI 보기

스크립트는 사람과, 브라우저를 조작하는 AI 에이전트를 셉니다. AI 크롤러, 그리고 누군가의 질문에 답하려고 페이지를 실시간으로 조회하는 어시스턴트는 보통 HTML만 내려받고 스크립트는 실행하지 않으므로, 어떤 스크립트로도 볼 수 없습니다. 하지만 서버는 모든 요청을 봅니다. [서버 측 수집](/ko/docs/server-side)에서 코드 몇 줄로 이런 요청을 보고하는 방법을 설명합니다.

## 다음 단계

- [WordPress](/ko/docs/wordpress): 로그인 사용자·미리보기·피드를 제외하고 페이지 캐시와 함께 동작하는 검증된 PHP 스니펫.
- [방문자 여정](/ko/docs/visitor-journey) 및 [다른 도구와 수치 비교](/ko/docs/comparing-numbers): 세션별 진입·이탈 페이지를 확인하고 다른 도구와의 차이를 점검합니다.
- [SEO 및 AI 그로스 인텔리전스](/ko/docs/seo-and-ai): Core Web Vitals와 Copy Fix Prompt를 지원하는 비동기 Live Lighthouse 감사와 읽기 전용 [SEO & AI 데모](/ko/share/demo/seo-ai)를 확인하세요.
- [맞춤 이벤트](/ko/docs/custom-events): 회원가입, 다운로드 등 집계하고 싶은 모든 행동.
- [매출](/ko/docs/revenue): 구매자를 데려온 유입 경로 옆에 결제를 표시합니다.
- [연동](/ko/docs/integrations): Google Search Console, Cloudflare, GA4 및 Stripe·Creem·Waffo를 직접 또는 AI 에이전트로 연결합니다.
- [요금제와 한도](/ko/docs/plans-and-limits): 요금제 사용량에 포함되는 것.
- [피드백 및 지원](/ko/docs/feedback-and-support): GitHub에서 버그 제보, 기능 제안, 문서 개선하기.
