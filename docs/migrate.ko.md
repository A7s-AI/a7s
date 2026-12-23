---
title: 다른 도구에서 이전하기
description: 사이트, 맞춤 이벤트, 과거 데이터를 A7s로 옮기고 API 또는 MCP로 병행 검증할 수 있는 사람과 에이전트용 실전 가이드입니다.
---

A7s로의 이전은 사람과 코딩 에이전트(Claude Code, Antigravity, Codex) 모두가 쉽게 진행할 수 있도록 설계되었습니다. 아래의 모든 가이드에는 기능 매핑 표와 바로 붙여 넣을 수 있는 프롬프트가 포함되어 있으며, **안전한 두 단계**로 사이트를 이전합니다.

1. **병행 운영(이중 추적).** 에이전트가 현재 분석 도구 옆에 A7s를 추가하고 상호작용 이벤트를 양쪽에 미러링합니다. 아직 아무것도 제거하지 않습니다.
2. **검증 후 전환.** 과거 데이터를 가져오고 며칠 동안 수치를 비교(직접 또는 A7s MCP / API로 자동 비교)한 뒤, 에이전트에게 이전 도구 제거를 요청합니다.

## AI 에이전트용 안내

A7s의 모든 문서 페이지는 주소 끝에 `.md`를 붙여 순수 Markdown으로 읽을 수 있으며(예: `https://a7s.ai/docs/migrate/plausible.md`), 전체 기계 판독용 색인은 `https://a7s.ai/llms.txt`에 있습니다.

에이전트는 읽기 전용 분석 액세스로 이전 결과를 자동 검증할 수도 있습니다.

- **MCP 서버(`https://a7s.ai/mcp`)**: OAuth로 Claude Code, Antigravity, VS Code 또는 ChatGPT를 연결하고 **설정 → 연결된 앱**(`/settings/connected-apps`)에서 승인된 클라이언트를 관리하세요. [MCP 서버](/ko/docs/mcp)를 참고하세요.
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
- **가져온 날짜가 포함된 기간의 일별 합계 및 원클릭 실시간 전환**: 가져온 날짜가 포함된 기간은 자동으로 일별 합계에서 집계됩니다(가져온 날은 일별 추정치 합산, 실시간 날은 기간 전체 추정 중복 제거, 필터 및 시간별 보기 일시 중지). 사이트 대시보드 상단 안내에서 **…부터 실시간 데이터만 보기**를 클릭하면 실시간 시작일부터 바로 필터와 시간별 차트를 사용할 수 있습니다.


### 추가 도구 (2026 실측 비교 및 마이그레이션 가이드)

**Lightweight & Privacy**

- [Pirsch Analytics](/ko/docs/migrate/pirsch) · [상세 비교](/ko/vs/pirsch)
- [Swetrix](/ko/docs/migrate/swetrix) · [상세 비교](/ko/vs/swetrix)
- [Cabin Analytics](/ko/docs/migrate/cabin) · [상세 비교](/ko/vs/cabin)
- [GoatCounter](/ko/docs/migrate/goatcounter) · [상세 비교](/ko/vs/goatcounter)
- [Clicky Web Analytics](/ko/docs/migrate/clicky) · [상세 비교](/ko/vs/clicky)
- [Statcounter](/ko/docs/migrate/statcounter) · [상세 비교](/ko/vs/statcounter)
- [Ahrefs Web Analytics](/ko/docs/migrate/ahrefs-web-analytics) · [상세 비교](/ko/vs/ahrefs-web-analytics)

**Indie & Revenue Analytics**

- [Seline](/ko/docs/migrate/seline) · [상세 비교](/ko/vs/seline)
- [OpenPanel](/ko/docs/migrate/openpanel) · [상세 비교](/ko/vs/openpanel)
- [Vemetric](/ko/docs/migrate/vemetric) · [상세 비교](/ko/vs/vemetric)
- [Rybbit](/ko/docs/migrate/rybbit) · [상세 비교](/ko/vs/rybbit)

**Product, Enterprise & Session Replay**

- [Mixpanel](/ko/docs/migrate/mixpanel) · [상세 비교](/ko/vs/mixpanel)
- [Amplitude](/ko/docs/migrate/amplitude) · [상세 비교](/ko/vs/amplitude)
- [Hotjar (Contentsquare)](/ko/docs/migrate/hotjar) · [상세 비교](/ko/vs/hotjar)
- [Piwik PRO](/ko/docs/migrate/piwik-pro) · [상세 비교](/ko/vs/piwik-pro)

**AI Visibility & GEO Monitors**

- [Peec AI](/ko/docs/migrate/peec-ai) · [상세 비교](/ko/vs/peec-ai)
- [Otterly.AI](/ko/docs/migrate/otterly-ai) · [상세 비교](/ko/vs/otterly-ai)
- [Profound](/ko/docs/migrate/profound) · [상세 비교](/ko/vs/profound)
- [Semrush AI Visibility](/ko/docs/migrate/semrush) · [상세 비교](/ko/vs/semrush)

**China & Asia**

- [51.la (51LA)](/ko/docs/migrate/51la) · [상세 비교](/ko/vs/51la)

## 병행 추적 중 소폭 차이는 자연스럽습니다

두 분석 도구의 수치가 방문자 1명 단위까지 정확히 일치하는 경우는 드뭅니다.

- **사람 대 AI**: A7s는 사람 방문자와 AI 크롤러, 페처, 에이전트, 봇을 구분합니다. 다른 도구는 AI 트래픽을 완전히 버리거나 헤드리스 브라우저를 사람 수치에 섞어 집계합니다.
- **7–30일 순 방문자 수**: 쿠키리스 도구(예: Plausible)는 매일 자정에 방문자 해시를 초기화합니다. A7s는 기본적으로 퍼스트파티 무작위 ID를 사용해 여러 날에 걸친 재방문자를 중복 제거합니다. 하루만 비교해도 방문자 수가 10% 넘게 차이 날 수 있고, 기간이 길수록 차이는 대체로 더 커집니다. 비슷해야 하는 것은 페이지뷰입니다. [방문자 수가 Plausible과 다른 이유](/ko/docs/comparing-numbers#plausible)를 참고하세요. [쿠키리스 모드](/ko/docs/privacy-options)에서는 A7s의 ID도 매일 바뀝니다.
- **이탈률 정합성**: 이전 도구가 건너뛰던 수동적 뷰포트/노출 이벤트를 A7s로 미러링하지 마세요. 상호작용 맞춤 이벤트는 Plausible과 A7s 모두에서 참여로 계산됩니다.

## 주요 도구 과거 데이터 원클릭 가져오기 (GA4 · Plausible · Umami · Fathom · Simple Analytics · Matomo)

**사이트 설정**(`#ga4-import` 및 `#import-history`)에서 자동 기준일 보호(이중 집계 방지)와 추가 전용 행 단위 중복 제거(기존 `(날짜, 차원, 키)` 행은 덮어쓰지 않고 건너뜀)가 적용된 과거 데이터 가져오기를 지원합니다:

- **Google Analytics 4**: 원클릭 Google OAuth 직접 가져오기(최대 2년 · 7개 차원) 또는 GA4 CSV 업로드(`#` 주석 자동 건너뛰기, `YYYYMMDD` 및 영문 국가명 자동 변환).
- **Plausible**: 내보낸 `.zip` 아카이브를 압축 해제 없이 그대로 업로드하면 핵심 8개 테이블을 한 번에 가져옵니다.
- **Umami**: 원본 `website_event` CSV(`created_at`, `session_id`, `url_path`, `referrer_domain`, `country`, `device`, `browser`, `os`, `event_name`) 1개만 올려도 브라우저에서 최대 8개 일별 집계 테이블로 자동 분해해 가져오며, 요약 CSV도 지원합니다.
- **Fathom · Simple Analytics · Matomo**: 내보낸 CSV를 바로 업로드(쉼표 `,` 및 세미콜론 `;` 구분자, `uniques`, `nb_uniq_visitors`, `pathname`, 국가명 자동 인식).

### AI 에이전트 실행 플레이북 (Claude Code · Codex · Antigravity)

1. 코드베이스에서 기존 분석 도구를 확인하고 `https://a7s.ai/ko/docs/migrate/<provider>.md` 원문을 읽습니다.
2. **1A단계**: `/ko/dashboard/sites/<siteId>/settings#ga4-import`(GA4) 또는 `#import-history`(Plausible/Umami/Fathom/Simple Analytics/Matomo)에서 과거 데이터를 가져옵니다(로그인·2FA·CAPTCHA 발생 시 즉시 일시 중지).
3. **1B단계**: 기존 도구를 삭제하지 않은 채 A7s 스크립트를 병행 추가하고 상호작용 이벤트를 `try/catch`로 미러링한 뒤(PII 금지) 테스트를 실행하고 보고 후 **멈춥니다**.
4. **2단계 (명시적 승인 후에만)**: 24~72시간 뒤 A7s MCP(`https://a7s.ai/mcp`)로 정합성을 확인하고 기존 도구를 제거합니다.
