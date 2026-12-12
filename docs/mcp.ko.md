---
title: MCP 서버
description: Claude, ChatGPT, Cursor 같은 MCP 클라이언트에서 트래픽을 물어보면 실제 숫자로 답합니다.
---

A7s는 MCP 서버를 운영합니다. 그래서 AI 어시스턴트가 사이트에 관한 질문에 실제 숫자로 답할 수 있습니다. 어제 몇 명이 왔는지, 어떤 AI가 어떤 페이지를 읽었는지, 어떤 유입 경로가 매출을 가져오는지 같은 질문입니다. 대시보드, [API](/ko/docs/api)와 같은 숫자로 답하며, 아무것도 변경할 수 없습니다.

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

### ChatGPT

ChatGPT에서 URL은 `https://a7s.ai/mcp`, 인증 방식은 OAuth로 커넥터를 추가하세요. 위치는 **설정 → 앱 및 커넥터**(Settings → Apps & Connectors)이며, 고급 설정에서 개발자 모드를 먼저 켜야 합니다. ChatGPT가 로그인 페이지를 엽니다.

### Cursor

`~/.cursor/mcp.json`(모든 프로젝트) 또는 `.cursor/mcp.json`(프로젝트 하나)에 다음을 넣으세요.

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

Cursor의 MCP 설정에 이 서버의 로그인 버튼이 나타납니다.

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

Cursor에서는 다음과 같습니다.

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

### Ask AI (19개 섹션 실시간 Markdown 패킷 + 읽기 전용 API 키)

대시보드 상단 **Ask AI**에서 내장 Copilot과 바로 대화하거나 4가지 프리셋의 **19개 섹션 Markdown 패킷**(선택형 `stats:read` 키 포함)을 원클릭으로 복사할 수 있습니다.
