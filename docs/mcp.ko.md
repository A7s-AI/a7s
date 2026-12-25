---
title: MCP 서버
description: Claude, ChatGPT, Antigravity 같은 MCP 클라이언트에서 트래픽을 물어보면 실제 숫자로 답합니다.
---

A7s MCP 서버에서 에이전트는 대시보드와 같은 보고서를 조회합니다. 기본 권한은 읽기 전용이며, 쓰기와 크레딧 사용에는 별도의 승인이 필요합니다.

서버 주소는 다음과 같습니다.

```
https://a7s.ai/mcp
```

[Glama MCP Connectors 디렉터리](https://glama.ai/mcp/connectors/ai.a7s/a7s)에서 공식 인증 및 상태 모니터링 중입니다:

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[트래픽 품질](/ko/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## 연결하기

대부분의 어시스턴트는 이 주소만으로 연결됩니다. 주소를 추가하면 어시스턴트가 A7s 페이지를 엽니다. 로그인하고, 어시스턴트가 읽을 워크스페이스를 고른 뒤 허용하세요([로그인과 허용](#로그인과-허용) 참고).

### claude.ai와 Claude Desktop

claude.ai나 Claude Desktop에서 **설정 → 커넥터**(Settings → Connectors)를 열고 **사용자 지정 커넥터 추가**(Add custom connector)를 선택한 뒤, 이름은 A7s, 주소는 `https://a7s.ai/mcp`로 입력하세요. Claude가 로그인 페이지를 엽니다. 허용하고 나면 채팅에서 이 커넥터를 쓸 수 있습니다.

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

그런 다음 Claude Code에서 `/mcp`를 실행하고, a7s를 선택해 로그인하세요.

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex가 브라우저에서 로그인 페이지를 엽니다. 열리지 않으면 `codex mcp login a7s`를 실행하세요.

### ChatGPT

ChatGPT에서 URL은 `https://a7s.ai/mcp`, 인증 방식은 OAuth로 커넥터를 추가하세요. 위치는 **설정 → 앱 및 커넥터**(Settings → Apps & Connectors)이며, 고급 설정에서 개발자 모드를 먼저 켜야 합니다. ChatGPT가 로그인 페이지를 엽니다.

### Antigravity

MCP 설정에서 `mcp_config.json` 파일을 열고 기존 서버를 유지한 채 `mcpServers`에 A7s를 추가하세요. [Antigravity 설정](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

파일을 저장하는 것만으로는 연결되지 않으며, 로그인을 해야 합니다. Antigravity 앱에서는 **Plugins → Installed**를 열고 MCP Servers의 `a7s` 옆에 있는 **Authenticate**를 클릭하세요. Antigravity CLI에서는 `/mcp`를 실행하고 `a7s`를 선택하세요. 브라우저에서 허용한 뒤 코드가 표시되면 Antigravity에 붙여넣으세요.

### VS Code

`.vscode/mcp.json`에 다음을 넣으세요.

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

서버가 처음 시작될 때 VS Code가 로그인을 요청합니다.

### 기타 클라이언트

Streamable HTTP로 MCP를 지원하는 클라이언트라면 OAuth나 [API 키](#api-키로-연결하기)로 연결할 수 있습니다.

## 로그인과 허용

어시스턴트가 처음 연결되면 A7s는 앱 이름과, 완료 후 돌아갈 곳을 보여 주는 페이지를 엽니다. 로그인하지 않았다면 로그인하고, 어시스턴트가 읽을 **워크스페이스**를 고른 다음 **허용**을 선택하세요.

- 어시스턴트는 그 워크스페이스 하나에 속한 모든 사이트를 읽을 수 있으며, 그 밖의 것은 읽지 못합니다. 다른 워크스페이스를 읽게 하려면 다시 연결해서 그 워크스페이스를 고르세요.
- 읽기만 할 수 있습니다. 어떤 도구도 무엇 하나 변경하지 않습니다.
- 연결은 유지됩니다. 어시스턴트를 쓰는 동안 접근 권한이 스스로 갱신됩니다.
- **설정 → 연결된 앱**에는 허용한 모든 앱이 워크스페이스, 마지막으로 무언가를 읽은 시각과 함께 표시됩니다. 여기서 연결을 해제하면 그 앱은 즉시 접근 권한을 잃습니다. 워크스페이스에서 나가도 접근 권한이 끝납니다.

### API 키로 연결하기

OAuth로 로그인할 수 없는 클라이언트나 직접 만든 스크립트는 API 키를 대신 쓸 수 있습니다. **설정 → API 키**에서 키를 만들고([API](/ko/docs/api) 참고) `Authorization: Bearer a7s_…` 헤더로 보내세요. 예를 들어 Claude Code에서는 다음과 같습니다.

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

Antigravity에서는 다음과 같습니다.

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

키는 자기 워크스페이스의 모든 사이트를 읽으며, 요청 한도를 API와 함께 씁니다.

## 도구

| 도구 | 답하는 것 |
| --- | --- |
| `list_sites` | 어시스턴트가 읽을 수 있는 사이트와 그 ID, 시간대. 워크스페이스 OAuth나 API 키로 접근하면 읽기 권한이 있는 사이트의 공개 키 `siteKey`와 `cookieless` 설정도 반환합니다. 공유 링크에는 두 필드가 포함되지 않습니다. |
| `get_top_stats` | 방문자, 페이지뷰, AI 방문, 트래픽 중 AI 비율, AI 어시스턴트가 보내 준 방문자, 매출. 바로 앞 기간과 비교합니다. |
| `get_timeseries` | 같은 숫자를 시간, 일, 월 단위로 본 추이. |
| `get_breakdown` | 한 차원의 상위 값: 페이지, 유입 경로, 채널, 캠페인, 국가, 기기, 브라우저, AI 에이전트, 이벤트. 최근 30분에 대해서도 답합니다. |
| `get_ai_readers` | 사이트를 읽은 AI 크롤러, 어시스턴트, 에이전트, 그리고 기타 봇. |
| `get_realtime` | 지금 사이트에 있는 방문자를 분 단위로. |
| `get_revenue` | 결제한 방문자가 처음 들어온 곳별 매출. |

날짜는 사이트 시간대 기준의 일자입니다. 어시스턴트가 질문을 보고 인자를 고르며, 특정 국가나 페이지로 필터링하거나, 사람만 또는 AI만 셀 수도 있습니다.

페이지 경로, 유입 경로, 캠페인, 이벤트 이름, 봇 이름은 방문자에게서 오는 값이어서, 방문자는 여기에 무엇이든, 심지어 지시처럼 읽히는 내용까지 넣을 수 있습니다. A7s는 어시스턴트가 가장 먼저 읽는 내용에서 이런 값을 따옴표로 감싸고, 긴 값은 줄이며, 이 값이 지시가 아니라 데이터일 뿐이라고 어시스턴트에게 알려 줍니다.

## 이렇게 물어보세요

- "이번 주 example.com 방문자는 몇 명이고, 지난주와 비교하면 어떤가요?"
- "이번 달 AI 크롤러가 가장 많이 읽은 페이지는 어디이고, 어떤 어시스턴트가 사람들을 보내 주나요?"
- "지난달 매출은 어디서 나왔나요? 채널별로 알려 주세요."

## 한도

어시스턴트는 10초 동안 60건, 1시간에 600건까지 요청할 수 있습니다. 한도는 API 키별로, OAuth라면 사람과 앱의 조합별로 API와 함께 계산합니다. 질문 하나는 최대 15초까지 걸릴 수 있습니다.

### 전체 46개 네이티브 MCP 도구 (핵심 23종 + SEO & AI 성장 인텔리전스 23종)

![4가지 분석 프리셋, 19개 섹션 패킷 및 읽기 전용 API 키를 포함한 A7s Ask AI 대화창](./media/ask-ai-dialog-en.png)

위 도구를 포함해 **총 46개 도구**가 있습니다. 역할과 권한에 따라 사용할 수 있는 도구가 달라집니다. 기본 권한은 `stats:read`이며 `site:write`와 `intelligence:spend`는 선택 사항입니다.

- **워크스페이스 · 세션 품질 · 타임라인 주석 (4종)**: `get_workspace_overview`, `get_session_stats`, `list_annotations`, `create_annotation`
- **사이트 설정 및 퍼널 (5종)**: `create_site`, `get_install_status`, `list_funnels`, `create_funnel`, `get_funnel_report` — A7s를 설치하는 코딩 에이전트용. 도메인이 일치하면 `data-site`에 `siteKey`를 넣고 `cookieless`가 활성화된 경우 `data-cookieless`를 추가하세요. `create_site`에는 OAuth, `site:write` 및 사이트 추가 권한이 필요합니다. 쓰기 권한이 있는 API 키로는 승인된 퍼널을 만들 수 있지만 사이트는 추가할 수 없습니다. 도구가 없으면 대시보드를 사용하세요.
- **Google Search Console 및 4대 SEO 레이더 (4종)**: `get_search_console_summary`, `get_search_queries`, `get_search_pages`, `get_seo_opportunities`
- **Cloudflare 엣지 및 AI 크롤러 아카이브 (3종)**: `get_cloudflare_summary`, `get_cloudflare_ai_crawlers`, `get_cloudflare_edge_paths`
- **SEO & AI 성장 인텔리전스 (23종)**: `get_credit_balance`, `estimate_action_credits`, `get_site_context`, `update_site_context`, `get_aeo_audit`, `run_aeo_audit`, `get_ai_visibility_summary`, `run_ai_visibility_check`, `explore_ai_prompt`, `get_rank_tracking`, `add_rank_keywords`, `run_rank_check`, `list_saved_keywords`, `save_keywords`, `check_serp_and_aio`, `research_keywords`, `enrich_keywords_metrics`, `get_competitor_overview`, `get_backlinks_profile`, `run_page_lighthouse`, `submit_indexnow_urls`, `list_reports`, `save_report`

### 권한 및 사용 한도

| 권한 | 사용 조건과 동작 |
| --- | --- |
| `stats:read` | 허용된 분석 데이터를 읽는 기본 도구 20개를 제공합니다. 해당 쿼리는 월간 MCP/API 쿼리 한도에 포함됩니다. |
| `site:write` | 주석, 퍼널, 사이트 맥락, 키워드, 보고서, AEO 크롤링 및 IndexNow 작업을 크레딧 없이 실행합니다. `create_site`에는 OAuth와 사이트 추가 권한이 필요합니다. |
| `intelligence:spend` | 크레딧을 사용하는 도구 9개를 추가합니다. 실행 전 예상 비용과 MCP 일일 한도를 확인하고 승인을 받으세요. 예상 비용과 실제 차감액을 따로 표시합니다. |

추가 권한 중 하나만 있어도 비용 추정을 포함한 Growth 읽기 도구 7개를 사용할 수 있습니다. `get_credit_balance`는 크레딧 없이 잔액을 동기화할 수 있습니다. 모든 권한이 있는 API 키는 45개, 두 추가 권한을 가진 적격 OAuth 사용자는 최대 46개를 볼 수 있습니다.

OAuth에서 워크스페이스 역할이 쓰기를 허용하고 클라이언트가 요청하면 쓰기가 기본 선택됩니다. 크레딧 지출은 처음에 꺼져 있습니다. 권한이 있는 클라이언트가 `site:write`와 `intelligence:spend`를 모두 요청하면 지출을 켤 때 쓰기도 선택되며 지출을 켠 동안에는 쓰기를 끌 수 없습니다. 둘 중 하나만 요청하면 요청한 범위만 부여할 수 있습니다. 사이트 쓰기 권한이 없는 역할에는 두 범위 모두 부여되지 않습니다. API 키는 `stats:read`로 시작하며 두 추가 범위를 각각 켤 수 있습니다. 사이트 접근, 연동 및 요금제 조건은 계속 적용됩니다. 쓰기 전에 승인을 받으세요. 월간 쿼리 한도와 A7s 크레딧은 별개입니다.

`explore_ai_prompt`의 비용을 추정하려면 `estimate_action_credits`에서 `action`을 `prompt_explorer_chatgpt`로 지정하고 `quantity`에 한 번의 비교에 사용할 서로 다른 엔진 수(1~4)를 입력하세요. 이 견적은 최대 금액입니다. 사용 가능한 답변 또는 유효한 공개 HTTP(S) 인용을 반환한 모델에만 크레딧이 청구됩니다. 같은 요청을 다시 보낼 때는 동일한 `idempotency_key` UUID를 사용하세요. 일부만 성공한 후 새로 비교할 때는 실패한 모델만 선택하세요. 빈 출력과 사용할 수 없는 링크는 과금 대상이 아닙니다. 유효한 공개 HTTP(S) 주소를 가리키는 번호가 매겨진 Markdown 인용은 사용 가능한 결과로 인정됩니다. 같은 입력으로 새 비교를 실행하면 사용 가능한 결과에 대해 다시 크레딧이 청구될 수 있습니다.

`save_report`로 저장한 보고서는 대시보드에서 별도로 공유하기 전까지 비공개입니다. 따옴표와 이스케이프를 포함한 JSON 인코딩 HTML 문자열은 UTF-8 245,760바이트, MCP 요청 전체는 256 KiB까지 허용됩니다.

`run_page_lighthouse`는 공개 HTTP(S) `url`과 `strategy`(`mobile` 또는 `desktop`, 기본값 `mobile`)를 받아 카테고리 점수, Core Web Vitals(LCP·FCP·CLS·TBT·Speed Index) 및 실패한 감사 상세를 반환합니다. 신규 검사는 **4 크레딧**이 소모되며, 동일 워크스페이스의 24시간 캐시 적중 시 **0 크레딧**, 실패나 시간 초과 시에는 크레딧이 차감되지 않습니다. 자세한 내용은 [SEO 및 AI 그로스 인텔리전스](/ko/docs/seo-and-ai)를 참고하세요. 사용자 지정 OAuth 2.1 클라이언트가 명시적 `resource` 파라미터를 지정할 경우 대상은 `https://a7s.ai/mcp`여야 합니다.

### Ask AI (19개 섹션 실시간 Markdown 패킷 + 읽기 전용 API 키)

대시보드 상단 **Ask AI**에서 내장 Copilot과 바로 대화하거나 4가지 프리셋의 **19개 섹션 Markdown 패킷**(선택형 `stats:read` 키 포함)을 원클릭으로 복사할 수 있습니다.
