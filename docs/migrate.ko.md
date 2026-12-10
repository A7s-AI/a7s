---
title: 다른 도구에서 이전하기
description: 사이트, 맞춤 이벤트, 과거 데이터를 A7s로 옮기고 API 또는 MCP로 병행 검증할 수 있는 사람과 에이전트용 실전 가이드입니다.
---

A7s로의 이전은 사람과 코딩 에이전트(Claude Code, Cursor, Codex) 모두가 쉽게 진행할 수 있도록 설계되었습니다. 아래의 모든 가이드에는 기능 매핑 표와 바로 붙여 넣을 수 있는 프롬프트가 포함되어 있으며, **안전한 두 단계**로 사이트를 이전합니다.

1. **병행 운영(이중 추적).** 에이전트가 현재 분석 도구 옆에 A7s를 추가하고 상호작용 이벤트를 양쪽에 미러링합니다. 아직 아무것도 제거하지 않습니다.
2. **검증 후 전환.** 과거 데이터를 가져오고 며칠 동안 수치를 비교(직접 또는 A7s MCP / API로 자동 비교)한 뒤, 에이전트에게 이전 도구 제거를 요청합니다.

## AI 에이전트용 안내

A7s의 모든 문서 페이지는 주소 끝에 `.md`를 붙여 순수 Markdown으로 읽을 수 있으며(예: `https://a7s.ai/docs/migrate/plausible.md`), 전체 기계 판독용 색인은 `https://a7s.ai/llms.txt`에 있습니다.

에이전트는 읽기 전용 분석 액세스로 이전 결과를 자동 검증할 수도 있습니다.

- **MCP 서버(`https://a7s.ai/mcp`)**: OAuth로 Claude Code, Cursor, VS Code 또는 ChatGPT를 연결하고 **설정 → 연결된 앱**(`/settings/connected-apps`)에서 승인된 클라이언트를 관리하세요. [MCP 서버](/ko/docs/mcp)를 참고하세요.
- **API 키(`a7s_k_…`)**: 스크립트, CI 정합성 검사, 비-OAuth MCP 클라이언트를 위해 **설정 → API 키**(`/settings/apikeys`)에서 워크스페이스 API 키를 생성, 확인, 철회할 수 있습니다. [API](/ko/docs/api)를 참고하세요.

## 현재 사용 중인 도구 선택

- [Plausible](/ko/docs/migrate/plausible) *(원클릭 `.zip` / CSV 과거 데이터 가져오기 지원)*
- [Google Analytics 4](/ko/docs/migrate/google-analytics)
- [Umami](/ko/docs/migrate/umami)
- [DataFast](/ko/docs/migrate/datafast)
- [Vercel Web Analytics](/ko/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/ko/docs/migrate/cloudflare-web-analytics)
- [PostHog](/ko/docs/migrate/posthog)
- [Matomo](/ko/docs/migrate/matomo)
- [Fathom Analytics](/ko/docs/migrate/fathom)
- [Simple Analytics](/ko/docs/migrate/simple-analytics)
- [Microsoft Clarity](/ko/docs/migrate/microsoft-clarity)
- [Baidu Tongji](/ko/docs/migrate/baidu-tongji)

## 시작하기 전에

A7s에 사이트를 추가하고 공개 사이트 키(`s_`로 시작)를 복사하세요. 각 프롬프트는 `My A7s site key is SITE_KEY.`로 시작하므로 에이전트에 붙여 넣기 전에 `SITE_KEY`를 바꾸세요. AI 크롤러나 검증된 매출 웹훅을 위해 [서버 측 수집](/ko/docs/server-side)도 함께 사용한다면 시크릿 키(`a7s_sk_…`)는 서버 환경 변수에 직접 넣어야 하며, 프롬프트에 붙여 넣거나 git에 커밋하지 마세요.

## 과거 데이터 가져오기

A7s는 모든 요금제에서 일별 합계 데이터를 영구 보관하며 **사이트 설정 → 기록 가져오기(Plausible ZIP / CSV)**에서 과거 데이터를 바로 가져올 수 있습니다.

- **Plausible에서**: Plausible에서 사이트의 `.zip` 아카이브를 내보낸 뒤 `.zip` 파일 전체를 A7s에 그대로 올려 주세요. 8개 핵심 테이블(`visitors`, `pages`, `sources`, `locations`, `devices`, `browsers`, `operating_systems`, `custom_events`)이 원클릭으로 압축 해제 및 가져오기 됩니다.
- **GA4, Umami, Fathom, Matomo 및 기타 도구에서**: `date`(`YYYY-MM-DD`) 열과 `visitors` / `pageviews` 열(및 선택적 차원 열 `page`, `source`, `country`, `device`, `browser`, `operating_system`, 또는 `name` + `events`)이 포함된 일별 요약 CSV를 내보내 같은 페이지에 업로드하세요.
- **병행 추적 중 중복 집계 방지**: 선택 항목인 **지정일 이후 건너뛰기** 날짜를 A7s가 실시간 트래픽 수집을 시작한 첫날로 설정하세요. 동일한 파일을 다시 업로드해도 ClickHouse가 자동으로 중복을 제거합니다.

## 병행 추적 중 소폭 차이는 자연스럽습니다

두 분석 도구의 수치가 방문자 1명 단위까지 정확히 일치하는 경우는 드뭅니다.

- **사람 대 AI**: A7s는 사람 방문자와 AI 크롤러, 페처, 에이전트, 봇을 구분합니다. 다른 도구는 AI 트래픽을 완전히 버리거나 헤드리스 브라우저를 사람 수치에 섞어 집계합니다.
- **7–30일 순 방문자 수**: 쿠키리스 도구(예: Plausible)는 매일 자정에 방문자 해시를 초기화합니다. A7s는 기본적으로 퍼스트파티 무작위 ID를 사용해 여러 날에 걸친 재방문자를 중복 제거합니다(당일 수치는 비슷하지만, [쿠키리스 모드](/ko/docs/privacy-options)를 켜지 않으면 30일 순 방문자 수는 A7s가 약간 낮게 나오는 것이 일반적입니다).
- **이탈률 정합성**: 이전 도구가 건너뛰던 수동적 뷰포트/노출 이벤트를 A7s로 미러링하지 마세요. 상호작용 맞춤 이벤트는 Plausible과 A7s 모두에서 참여로 계산됩니다.
