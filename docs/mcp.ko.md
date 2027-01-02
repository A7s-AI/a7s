---
title: Claude Code, Codex, Cursor용 웹 분석 MCP 서버
navTitle: MCP 서버
description: A7s 공식 원격 웹 분석 MCP 서버입니다. Claude Code, Codex, Cursor, ChatGPT에서 트래픽, AI 크롤러, 매출, 퍼널, Google Search Console 데이터를 바로 조회하세요.
---

A7s 공식 원격 MCP 서버를 사용하면 Claude Code, Codex, Grok Build(구 Cursor), ChatGPT 같은 AI 도구에서 로컬 서버 없이 웹 분석 데이터(사람과 AI 크롤러 트래픽, 유입 출처별 매출, 퍼널, Google Search Console 데이터)를 바로 조회할 수 있습니다. OAuth 또는 API 키로 `https://a7s.ai/mcp`에 연결하기만 하면 됩니다.

MCP 서버 주소는 다음과 같습니다.

```text
https://a7s.ai/mcp
```

<div id="연결하기"></div>

## MCP 연결하기

대부분의 어시스턴트는 이 주소만으로 연결됩니다. 주소를 추가하면 A7s 동의 페이지가 열리며, 로그인 후 접근할 워크스페이스를 고르고 **허용(Allow)**을 누르면 됩니다([로그인 및 권한 범위](#로그인과-허용) 참고).

### 아직 A7s 계정이나 사이트가 없나요?

- **로그인하면서 바로 무료 계정 만들기**: 처음 연결하면 A7s 로그인 페이지(`/auth/login`)로 이동합니다. Google이나 이메일 인증 코드로 로그인하면 무료 계정이 자동으로 만들어지고, 완료 후 OAuth 동의 페이지로 돌아가 워크스페이스를 선택한 뒤 **허용(Allow)**을 누를 수 있습니다.
- **채팅에서 바로 사이트 추가 및 설치**: 연결 후 AI에게 *"내 사이트를 A7s에 추가하고 설치해 줘"*라고 말하세요. OAuth `site:write` 권한과 사이트 추가 권한이 있는 역할이라면 AI가 `create_site`로 사이트를 만들고 `https://a7s.ai/agent.md`에 따라 스크립트를 설치합니다. 배포를 마치면 `get_install_status`로 실시간 이벤트 수신을 확인합니다.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

그런 다음 Claude Code에서 `/mcp`를 실행하고 `a7s`를 선택해 로그인하세요.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex가 브라우저에서 로그인 페이지를 엽니다. 열리지 않으면 `codex mcp login a7s`를 실행하세요.

### Orca

Orca에 A7s를 한 번만 추가하고 로그인하면 해당 컴퓨터 또는 원격 Orca 서버의 모든 에이전트가 연결을 공유합니다([Orca MCP 문서](https://www.orca.dev/docs/agents/mcp-servers)).

1. **Settings → MCP servers**를 열고 **Add a server** → **Custom server**를 선택하세요.
2. `https://a7s.ai/mcp`를 붙여넣고 **Add**를 클릭하세요.
3. Orca에서 **Sign in**을 한 번 클릭해 OAuth 로그인을 완료하세요.

호스트에 설정된 서버 목록은 `orca mcp list --json`으로 확인할 수 있으며, Orca Bot에서 사용하려면 봇의 **Tools** 설정에서 **Your MCP servers**를 켜세요.

[Orca에서 A7s 성장 도우미(중국어 버전)를 열어](https://share.orca.dev/bots/share/4bb81783633a41858c4f40d10f5092cb) 사용할 수도 있습니다. 가져올 때 `a7s` 도구 사용을 허용하고 도우미의 도구 설정에서 본인의 A7s 계정으로 로그인하세요. 그런 다음 `帮我看看网站`(사이트를 살펴봐 주세요)라고 보내세요. 데이터가 충분하면 도우미가 개선할 점을 하나 제안합니다. 실행 여부는 직접 결정할 수 있습니다. 주간 보고서와 일일 점검은 각각 켤 수 있습니다.

### Grok Build(구 Cursor)

Cursor는 2026년 11월 30일에 **Grok Build**로 이름이 바뀌었습니다([공지](https://grok.com/news/cursor-is-now-grok-build), [Grok Build MCP 문서](https://docs.grok.com/build/agents-window/mcp)). Agents Window는 프로젝트 `.cursor/mcp.json` 또는 전역 `~/.cursor/mcp.json`을 읽고, Grok Build TUI도 호환성을 위해 `.cursor/mcp.json`을 함께 읽습니다(`grok mcp add`도 지원).

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

서버에 연결하면 Grok Build가 OAuth 로그인을 안내합니다.

<div id="claudeai와-claude-desktop"></div>

### Claude (claude.ai와 Claude Desktop)

claude.ai나 Claude Desktop에서 **설정 → 커넥터**(Settings → Connectors)를 열고 **사용자 지정 커넥터 추가**(Add custom connector)를 선택한 뒤, 이름은 **A7s**, 주소는 `https://a7s.ai/mcp`로 입력하세요. 로그인 후 허용하면 채팅에서 권한이 부여된 도구를 사용할 수 있습니다.

### ChatGPT

웹용 ChatGPT에서 [Plugins](https://chatgpt.com/plugins)를 열고 플러스 버튼을 누른 뒤 **Add custom MCP server**를 선택하세요. 이름은 **A7s**, **Server URL**은 `https://a7s.ai/mcp`로 입력하고 **OAuth**를 선택하세요. 위험 안내를 확인한 뒤 **Create as a plugin**을 선택해 설치합니다. 채팅에서 `@`를 입력해 A7s를 선택할 수 있습니다. 자세한 내용은 [OpenAI 사용자 지정 MCP 서버 가이드](https://developers.openai.com/api/docs/guides/custom-mcp-server)를 참고하세요.

### Antigravity

MCP 설정에서 `mcp_config.json`을 열고 기존 서버를 유지한 채 `mcpServers`에 A7s를 추가하세요([Antigravity MCP 설정](https://antigravity.google/docs/ide/mcp)).

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

파일을 저장하는 것만으로는 연결되지 않습니다. Antigravity 앱에서는 **Plugins → Installed**를 열고 MCP Servers의 `a7s` 옆 **Authenticate**를 클릭하세요. Antigravity CLI에서는 `/mcp`를 실행하고 `a7s`를 선택하세요. 브라우저에서 허용한 뒤 코드가 표시되면 Antigravity에 붙여넣으세요.

### VS Code

워크스페이스 루트의 `.mcp.json`(모든 워크스페이스에서 공유하려면 `~/.copilot/mcp-config.json`)에 다음을 넣으세요.

```json
{
  "mcpServers": {
    "a7s": {
      "type": "http",
      "url": "https://a7s.ai/mcp",
      "tools": ["*"]
    }
  }
}
```

서버가 처음 시작될 때 VS Code가 로그인을 요청합니다. 기존 `.vscode/mcp.json` 형식은 더 이상 사용되지 않으며 2027년 2월에 제거될 예정입니다. 자세한 내용은 [VS Code MCP 구성 레퍼런스](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)를 참고하세요.

<div id="기타-클라이언트"></div>

### 기타 클라이언트 (OpenClaw, 사용자 지정 에이전트)

Streamable HTTP로 MCP를 지원하는 클라이언트라면 OAuth 2.1이나 [API 키](#api-키로-연결하기)로 연결할 수 있습니다.

[Glama MCP Connectors 디렉터리](https://glama.ai/mcp/connectors/ai.a7s/a7s)에 등록되어 있으며 A7s에서 공식적으로 관리합니다.

[![A7s.ai (A7s Analytics) MCP 커넥터](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

<div id="로그인과-허용"></div>
<div id="권한-및-사용-한도"></div>

## 로그인 및 권한 범위

MCP와 [HTTP API](/ko/docs/api)는 모두 대시보드와 똑같은 수치를 반환합니다. API 키는 `stats:read`로 시작하며, OAuth 동의 페이지에서는 쓰기와 크레딧 사용 옵션이 별도로 표시됩니다.

| 권한 | 사용 조건과 동작 |
| --- | --- |
| `stats:read` | 기본: 허용된 트래픽, 세션, 퍼널, 설치 상태, 매출, GSC, Cloudflare, 주석을 읽는 20개 핵심 도구. 대상 쿼리는 월간 MCP/API 쿼리 한도에 포함됩니다. |
| `site:write` | 크레딧 없는 쓰기: 주석, 퍼널, 사이트 컨텍스트 메모리, 키워드, HTML 리포트, AEO 크롤링, IndexNow(`create_annotation`은 월간 쿼리 한도에 계속 포함됩니다). OAuth에서 사이트 추가 권한이 있는 역할에는 `create_site`도 표시됩니다. |
| `intelligence:spend` | 크레딧을 사용하는 9개 도구. 실행 전 예상 비용과 MCP 일일 한도를 확인하고 승인을 받으세요. 예상 비용과 실제 차감액은 따로 표시됩니다. |

추가 권한 중 하나만 있어도 비용 추정을 포함한 그로스 인텔리전스 읽기 도구 7개와 0 크레딧으로 잔액을 동기화할 수 있는 `get_credit_balance`가 열립니다. 모든 권한을 가진 API 키는 45개, 두 추가 권한과 사이트 추가 권한이 있는 OAuth 사용자는 최대 46개 도구를 볼 수 있습니다.

OAuth에서는 워크스페이스 역할이 쓰기를 허용하고 클라이언트가 요청하면 쓰기가 기본 선택되며, 크레딧 지출은 처음에 꺼져 있습니다. 적격 클라이언트가 `site:write`와 `intelligence:spend`를 모두 요청하면 지출을 켤 때 쓰기도 함께 선택되고 지출이 켜진 동안에는 쓰기를 끌 수 없습니다. 둘 중 하나만 요청하면 요청한 범위만 받을 수 있으며, 사이트 쓰기 권한이 없는 역할에는 두 범위 모두 부여되지 않습니다. API 키는 `stats:read`로 시작해 두 추가 범위를 개별적으로 켤 수 있습니다. 사이트 접근, 연동, 요금제 조건은 그대로 적용됩니다. 쓰기 전에는 에이전트가 승인을 요청하도록 하세요. 월간 쿼리 한도와 A7s 크레딧은 별도 예산입니다.

`explore_ai_prompt`의 비용을 추정하려면 `estimate_action_credits`에서 `action: "prompt_explorer_chatgpt"`, `quantity`에 비교할 서로 다른 엔진 수(1–4)를 입력하세요. 이 견적은 최대 금액이며, 사용 가능한 답변이나 유효한 공개 HTTP(S) 인용을 반환한 모델에만 과금됩니다. 같은 요청을 재전송할 때는 동일한 `idempotency_key` UUID를 재사용하세요. 일부 성공 후 새 비교를 실행할 때는 실패한 모델만 선택하세요. 빈 출력과 사용할 수 없는 링크는 과금되지 않으며, 유효한 공개 HTTP(S) 주소를 가리키는 번호 매긴 Markdown 인용은 유효한 결과로 인정됩니다. 같은 입력으로 새 비교를 실행하면 유효한 결과에 대해 다시 과금될 수 있습니다.

`save_report`로 저장한 HTML 리포트는 대시보드에서 별도로 공유하기 전까지 비공개입니다. 따옴표와 이스케이프를 포함한 JSON 인코딩 HTML 문자열은 UTF-8 최대 245,760바이트, 전체 MCP 요청은 최대 256 KiB입니다.

`run_page_lighthouse`는 공개 HTTP(S) `url`과 `strategy`(`mobile` 또는 `desktop`, 기본값 `mobile`)를 받아 4개 카테고리 점수, 5개 실험실 지표(LCP, FCP, CLS, TBT, Speed Index), 최대 15개 실패 감사 상세를 반환합니다. 비용은 **4 크레딧**이며 실패나 90초 시간 초과는 무료이고, 24시간 내 같은 URL과 `strategy`를 반복하면 캐시로 무료일 수 있으나 이를 전제로 하지는 마세요. 자세한 내용은 [SEO 및 AI 그로스 인텔리전스](/ko/docs/seo-and-ai)를 참고하세요.

사용자 지정 OAuth 2.1 클라이언트가 명시적 `resource` 파라미터를 지정할 경우 대상은 `https://a7s.ai/mcp`여야 합니다.

OAuth 연결은 **설정 → 연결된 앱**에서, API 키 범위 및 일일 크레딧 한도는 **설정 → API 키**에서 언제든 관리할 수 있습니다.

### API 키로 연결하기

OAuth를 지원하지 않는 클라이언트나 자체 스크립트는 **설정 → API 키**에서 발급한 워크스페이스 API 키를 `Authorization: Bearer a7s_…` 헤더로 전달할 수 있습니다.

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

Antigravity의 `mcp_config.json`에서는 `"url"` 대신 `"serverUrl"`을 사용하세요.

```json
{
  "mcpServers": {
    "a7s": {
      "serverUrl": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

<div id="도구"></div>
<div id="전체-46개-네이티브-mcp-도구-핵심-23종--seo--ai-성장-인텔리전스-23종"></div>

## 전체 46개 네이티브 MCP 도구

### 웹 트래픽 · 워크스페이스 · AI 리더 · 매출 (9개 도구)

| 도구 | 반환 내용 |
| --- | --- |
| `list_sites` | 어시스턴트가 읽을 수 있는 모든 사이트와 ID, 도메인, 시간대(월간 쿼리 한도 미차감). 워크스페이스 OAuth 및 API 키에는 공개 `siteKey`와 `cookieless`도 포함됩니다. 공유 링크는 둘 다 생략합니다. |
| `get_workspace_overview` | 한 번의 호출로 접근 가능한 모든 사이트의 방문자, 페이지뷰, AI 방문, AI 유입 사람 방문자, 매출을 비교합니다. |
| `get_top_stats` | 방문자, 페이지뷰, AI 방문, AI 비율, AI 유입 방문자, 매출을 `previous`, `dow`(동일 요일), `yoy`와 비교합니다. |
| `get_session_stats` | 세션 수(방문), 방문당 페이지뷰, 이탈률, 평균 방문 시간, 사용자 지정 이벤트, 스크롤 깊이, 활성 페이지 체류 시간. |
| `get_timeseries` | `hour`, `day`, `week`, `month` 단위로 사람과 AI 트래픽을 나란히 시계열로 반환합니다. |
| `get_breakdown` | 차원별 상위 항목(출처, 채널, UTM, 페이지, 진입/이탈 페이지, 지역, 기기/브라우저/OS, 트래픽 품질, AI 에이전트, 이벤트, 사용자 속성)과 최근 30분 실시간 내역. |
| `get_ai_readers` | AI 크롤러(`ai_crawler`), 실시간 페처(`ai_fetch`), 브라우저 에이전트(`ai_agent`) 및 기타 봇의 고유 페이지 수와 마지막 방문 시각. |
| `get_realtime` | 최근 5분간 활성 사람 방문자와 AI 클라이언트, 최근 30분간 분 단위 추이. |
| `get_revenue` | 첫 유입 출처, 채널, 랜딩 페이지, 국가별 검증된 순매출, 주문, 갱신, 환불. |

입력 품질별로 사람 세션을 필터링하려면 [트래픽 품질](/ko/docs/traffic-quality)을 참고하세요. `get_breakdown`(`dimension: "quality"`)이나 `get_top_stats`(`filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`)를 사용할 수 있습니다.

### Google Search Console 및 4대 SEO 레이더 (4개 도구)

| 도구 | 반환 내용 |
| --- | --- |
| `get_search_console_summary` | 자연 검색 클릭, 노출, CTR, 평균 순위, 익명 쿼리 비율 및 전기 대비 비교. |
| `get_search_queries` | 랜딩 페이지나 부분 문자열로 필터링하고 클릭/노출/CTR/순위로 정렬 가능한 상위 Google 검색어. |
| `get_search_pages` | 자연 검색 랜딩 페이지에 A7s 방문자, 페이지뷰, AI 크롤러 조회, 귀속 매출을 직접 결합한 보고서. |
| `get_seo_opportunities` | 4가지 자동 SEO 레이더: **상위권 진입 유력 (4~20위, Striking Distance)**, **AI Overview CTR 하락 의심 (AI Overview Risk)**, **콘텐츠 하락 (Content Decay)**, **키워드 잠식 (Cannibalization)**. |

### Cloudflare 엣지 및 AI 크롤링 제어 (3개 도구)

| 도구 | 반환 내용 |
| --- | --- |
| `get_cloudflare_summary` | 영구 아카이브된 엣지 요청, 캐시 적중률, 대역폭, 위협, 2xx/3xx/4xx/5xx 상태 분포, AI 크롤러 총량. |
| `get_cloudflare_ai_crawlers` | JS를 실행하지 않는 Cloudflare 엣지 AI 크롤러·봇(GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Bytespider 등)의 2xx/3xx 대 4xx/5xx 건수와 대역폭. |
| `get_cloudflare_edge_paths` | AI가 자주 크롤링하는 경로와 `4xx`/`5xx` 오류 경로를 Google Search Console 클릭과 교차 비교해 손실 중인 깨진 URL을 바로 찾습니다. |

### 타임라인 주석 (2개 도구)

| 도구 | 역할 |
| --- | --- |
| `list_annotations` | 사이트와 기간별 타임라인 주석(배포, 마이그레이션, 장애) 목록을 조회합니다. |
| `create_annotation` | 사이트 분석 타임라인에 배포·캠페인·장애 마커를 기록합니다(`site:write`; 월간 쿼리 한도에 포함됩니다). |

### 사이트 설정 및 퍼널 (5개 도구)

A7s를 설치하는 코딩 에이전트용입니다([에이전트 설치 가이드](/ko/docs/install-with-an-agent) 참고). `get_funnel_report` 외에는 월간 쿼리 한도에 포함되지 않습니다.

| 도구 | 역할 |
| --- | --- |
| `create_site` | 워크스페이스에 사이트를 추가하고 공개 키와 스크립트 태그를 반환합니다(기존 도메인은 기존 사이트 반환). 이 태그에 `integrity` 속성을 추가하지 마세요. 스크립트는 업데이트되며, 그러면 브라우저가 로드를 거부합니다. OAuth, `site:write`, 사이트 추가 권한이 필요합니다. 도메인 정책은 공개 DNS를 조회할 수 있으며 소유권을 검증하지 않습니다. 직접 관리하는 도메인만 추가하세요. 서버 키는 반환되지 않습니다. |
| `get_install_status` | 이벤트 수신 여부(첫/마지막 이벤트 시각, 최근 24시간 이벤트 수)를 확인합니다. |
| `list_funnels` | 사이트에 저장된 퍼널 목록(단계와 시간 창)을 조회합니다. |
| `create_funnel` | 2–8개 페이지 또는 이벤트 단계로 구성된 퍼널을 저장합니다(`site:write`). 같은 이름의 퍼널은 중복 생성하지 않고 반환합니다. |
| `get_funnel_report` | 기간 내 각 단계 도달 방문자 수와 이탈 지점을 보여 줍니다. |

### SEO & AI 그로스 인텔리전스 (23개 도구)

AEO 크롤링과 IndexNow는 0 크레딧 쓰기입니다. 실시간 SEO 리서치, AI 가시성, Lighthouse, 순위 확인에는 유료 범위가 필요합니다.

| 도구 | 역할 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | 워크스페이스 크레딧 잔액을 조회·동기화하거나 유료 도구 실행 전 비용을 추정합니다. |
| `get_site_context` / `update_site_context` | 사이트 컨텍스트 메모리(비즈니스 개요, 대상 고객, 목표, 브랜드 톤)를 조회·업데이트합니다. |
| `get_aeo_audit` / `run_aeo_audit` | 저장된 또는 신규 AEO/GEO 감사(`robots.txt`, `llms.txt`, 구조화 데이터, 크롤링 가능성)를 실행합니다. |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | ChatGPT, Perplexity, Gemini, Google AI Overviews에서 브랜드 언급 및 인용 점유율을 측정·비교합니다. |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | 타깃 키워드의 Google 검색 순위를 추적하고 변동을 모니터링합니다. |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 저장 키워드를 관리하고 실시간 Google SERP 순위·AI Overview 인용을 확인합니다. |
| `research_keywords` / `enrich_keywords_metrics` | 키워드 아이디어를 발굴하고 검색량·CPC·키워드 난이도(KD)를 보강합니다. |
| `get_competitor_overview` | 경쟁사 도메인의 오가닉 추정 트래픽(ETV), 상위 순위 키워드 최대 50개, 상위 페이지 최대 15개를 조회합니다(**18 크레딧**, 실패 시 무료, 24시간 내 반복 호출은 캐시로 무료일 수 있으나 이를 전제로 하지는 마세요). |
| `get_backlinks_profile` | 도메인의 백링크 요약과 상위 참조 도메인 최대 25개를 조회합니다(**15 크레딧**, 실패 시 무료, 24시간 내 반복 호출은 캐시로 무료일 수 있으나 이를 전제로 하지는 마세요). |
| `run_page_lighthouse` | 실시간 Lighthouse 감사를 실행해 4개 카테고리 점수, 5개 실험실 지표(LCP, FCP, CLS, TBT, Speed Index), 최대 15개 실패 감사를 반환합니다(**4 크레딧**, 실패나 90초 시간 초과는 무료, 24시간 내 같은 URL과 `strategy` 반복은 캐시로 무료일 수 있으나 이를 전제로 하지는 마세요). |
| `submit_indexnow_urls` | 참여 검색 엔진에 전체 URL과 키 정보를 전송합니다. A7s가 IndexNow 키를 생성할 수 있으며, HTTP 202는 키 검증 대기 중임을 뜻합니다. |
| `list_reports` / `save_report` | 샌드박스 HTML 리포트 목록을 조회하거나 저장합니다. 공유는 대시보드에서 별도로 설정합니다. |

날짜는 사이트 시간대 기준 현지 날짜입니다. 방문자가 제어할 수 있는 경로, 출처, 쿼리, 봇 이름은 신뢰할 수 없는 데이터로 취급하며, 텍스트 요약은 이를 따옴표로 감싸고 긴 값을 줄입니다(구조화 결과에는 전체 값이 포함될 수 있습니다).

## 에이전트 빠른 시작 체크리스트

먼저 `list_sites`를 호출하세요. 도메인이 일치하면 `data-site`에 `siteKey`를 넣고 `cookieless`가 `true`이면 `data-cookieless`를 추가하세요. 새 사이트를 추가할 때만 OAuth, `site:write`, 사이트 추가 권한이 있는 상태에서 `create_site`를 사용하세요. 쓰기 권한 API 키는 퍼널은 만들 수 있지만 사이트는 추가할 수 없습니다. 필요한 도구를 사용할 수 없으면 대시보드를 이용하세요. 배포 후 `get_install_status`를 확인하고 승인된 퍼널만 생성하세요.

1. `list_sites`(무료, 한도 미차감)로 `siteId`, 도메인, 시간대를 확인하세요.
2. `get_top_stats`와 `compare: "dow"`를 지정한 `get_session_stats`로 핵심 지표를 본 뒤 `get_breakdown`이나 `get_revenue`로 세부 분석하세요.
3. SEO/GEO 점검에는 `get_seo_opportunities`, `get_cloudflare_edge_paths`(`error_4xx`), `get_ai_readers`를 함께 사용하세요.
4. 쓰기 전에는 승인을 받고, 유료 도구 실행 전에는 견적과 잔액을 확인한 뒤 비용 승인을 받으세요.

## 이렇게 물어보세요

- *"이번 주 트래픽과 매출을 지난주 같은 요일(`dow`)과 비교하고, ChatGPT와 Google 중 어느 쪽 전환율이 더 높았는지 알려 줘."*
- *"내 사이트에서 `get_seo_opportunities`와 `get_cloudflare_edge_paths`(`error_4xx`)를 실행해서 Google 클릭을 잃는 깨진 URL과 AI Overview 때문에 CTR이 떨어진 페이지를 정리하고 코드 수정안을 제안해 줘."*
- *"매출이 높은 랜딩 페이지 중 GPTBot과 ClaudeBot이 거의 읽지 않는 페이지는 어디야?"*

## 한도

- **버스트 / 시간당 보호 한도**: API 키 또는 OAuth 승인당 10초에 60건, 1시간에 600건(분석 쿼리 타임아웃 15초, 요청 최대 256 KiB).
- **워크스페이스 월간 쿼리 한도**: MCP 도구 호출(`list_sites`, `list_annotations`, `get_install_status`, `list_funnels`, `create_funnel`, `create_site` 및 그로스 인텔리전스 도구 23종 제외)과 HTTP 통계 API가 공유 — **Free 월 100건**, **Indie 월 1,000건**, **Pro 월 10,000–500,000건**(자세한 내용은 [요금제 및 한도](/ko/docs/plans-and-limits) 참고).

<div id="ask-ai-19개-섹션-실시간-markdown-패킷--읽기-전용-api-키"></div>

## Ask AI (설정 없는 패킷 + 읽기 전용 API 키)

MCP를 설정하지 않고 웹 채팅(Claude, ChatGPT, Gemini)이나 코딩 에이전트에 대시보드 전체 맥락을 바로 넘기고 싶을 때 사용하세요.

![4가지 분석 프리셋, 19개 섹션 패킷 및 읽기 전용 API 키를 포함한 A7s Ask AI 대화창](./media/ask-ai-dialog-en.png)

1. 사이트 대시보드에서 **AI 분석**(*Ask AI*)을 클릭하세요(또는 `⌘K` → *Ask AI 및 에이전트 패킷 열기*).
2. A7s 내부 **A7s Copilot**과 바로 대화하거나, **Agent 패킷 및 MCP 가이드 내보내기**(*Export Agent Packet & MCP Playbook*)로 전환해 4가지 프리셋(**이상 징후 및 성장 감사**(*Anomaly & Growth Audit*), **GEO 및 AI 가시성**(*GEO & AI Visibility*), **전환 및 목표 진단**(*Conversion & Goals*), **경영진 요약 브리핑**(*Executive Brief*)) 중 하나를 선택하세요.
3. *(멤버 전용)* API 키를 만들 수 있는 역할이라면 A7s가 워크스페이스의 기본 읽기 전용 키(`stats:read`)를 자동으로 첨부해 내보낸 패킷에 평문으로 기록하므로 AI가 스스로 후속 쿼리를 실행할 수 있습니다. 이 패킷을 가진 사람은 누구나 해당 워크스페이스의 모든 사이트 통계를 읽을 수 있습니다. 다른 사람과 공유할 패킷을 복사하거나 다운로드하기 전에 **내보낸 Markdown에 평문 키 포함** 선택을 해제하세요. 직접 키를 붙여넣는 경우에도 `stats:read` 전용 키만 사용하세요. 키는 **설정 → API 키**에서 언제든 폐기할 수 있습니다.
4. **전체 AI 패킷 복사**(*Copy Full AI Packet*, 최대 **19개 Markdown 섹션**: 작업 요약, 사이트 컨텍스트, KPI·변화율·세션 품질, 시계열 및 최고/최저점, 채널·출처·UTM·페이지·진입·이탈·국가·기기·브라우저·OS 10개 세부 내역, 전환율(CR%) 포함 목표, AI 크롤러, GSC, Cloudflare, 실시간 API/MCP 가이드) 또는 **.md 다운로드**(*Download `.md`*)를 클릭하세요.

정적 Ask AI 패킷을 복사하는 작업은 월간 MCP/API 쿼리 한도를 **차감하지 않습니다**.

## 제품 변경 효과 검증하기

1. [공개 데모](/ko/share/demo)에서 최근 7일을 선택하고 유입 출처에서 ChatGPT를 필터링하세요.
2. **AI 분석**(*Ask AI*)을 열어 전환 프리셋을 선택하고 에이전트용 예시를 복사하세요(시뮬레이션 데이터이므로 키가 필요 없습니다).
3. 내 사이트에서 회원가입을 추적하고 진입 페이지를 정한 뒤 에이전트에 개선안과 성공 지표를 제안받으세요. 배포 전에 제안을 검토하세요.
4. 배포 날짜를 기록하고 같은 출처, 페이지, 목표의 전환율과 표본 크기를 비교하세요. 전후 비교는 변화 여부를 보여 주며, 인과관계를 입증하려면 무작위 대조 실험(A/B 테스트)을 사용하세요.
