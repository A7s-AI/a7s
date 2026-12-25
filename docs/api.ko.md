---
title: API
description: API 키나 공개 대시보드로 통계를 JSON으로 읽어 옵니다.
---

A7s API는 대시보드의 숫자를 JSON으로 반환합니다. 핵심 지표, 시계열, 상위 페이지와 유입 경로, 사이트를 읽은 AI 시스템, 지금 일어나고 있는 일, 매출을 읽을 수 있습니다. 모든 엔드포인트는 읽기 전용입니다. 요청을 직접 작성하는 대신 AI 어시스턴트에게 물어보고 싶다면 [MCP 서버](/ko/docs/mcp)에 연결하세요. 같은 숫자로 답합니다.

[트래픽 품질](/ko/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## 키 만들기

**설정 → API 키**에서 **API 키 만들기**를 선택하고, 이름을 붙인 뒤 키를 복사하세요. 키는 한 번만 표시됩니다. 키의 해시만 저장하므로 잃어버린 키는 다시 보여 드릴 수 없습니다. 그럴 때는 키를 폐기하고 새로 만드세요. 워크스페이스의 소유자, 관리자, 멤버는 키를 만들고 폐기할 수 있으며, 뷰어는 어떤 키가 있는지 볼 수 있습니다.

키는 키를 만든 사람이 아니라 워크스페이스에 속합니다. 키는 워크스페이스의 모든 사이트를 읽을 수 있고 그 밖의 것은 읽지 못하며, 아무것도 변경할 수 없습니다. 마지막으로 사용된 시각이 표시되며, 폐기하는 즉시 작동을 멈춥니다.

## 인증

키를 Bearer 토큰으로 보내세요.

```sh
curl https://a7s.ai/api/sites \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": [
    {
      "id": "st_4f9k2m",
      "domain": "example.com",
      "name": "Example",
      "timezone": "Asia/Shanghai",
      "workspaceId": "ws_7Hq2Lr0m"
    }
  ]
}
```

사이트의 `id`는 모든 통계 엔드포인트에 넘기는 값입니다. 이 밖에 [아래](#공개-대시보드와-공유-링크)에서 설명하는 두 가지 방법이 더 있습니다. 대시보드가 공개된 사이트는 인증 정보 없이 읽을 수 있고, 공유 링크로는 그 링크가 다루는 사이트를 열 수 있습니다.

## 통계

모든 통계 엔드포인트는 다음 형식입니다.

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

응답은 `{ "data": …, "meta": … }` 형태입니다. `meta`는 어떤 날짜를 어떤 방식으로 읽었는지 알려 줍니다([응답](#응답) 참고).

### 핵심 지표

`top`: 방문자, 페이지뷰, AI 방문, 트래픽 중 AI 비율, AI 어시스턴트가 보내 준 방문자, 매출을 바로 앞 기간의 같은 숫자와 함께 반환합니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d" \
  -H "Authorization: Bearer a7s_…"
```

```json
{
  "data": {
    "visitors": 25445,
    "pageviews": 36579,
    "aiVisits": 18127,
    "aiShare": 0.3314,
    "aiReferredVisitors": 10023,
    "revenueUsd": 4779,
    "previous": { "visitors": 25578, "pageviews": 37067, "aiVisits": 18706, "aiShare": 0.3354, "aiReferredVisitors": 10172, "revenueUsd": 5844 }
  },
  "meta": {
    "siteId": "st_4f9k2m",
    "timezone": "Asia/Shanghai",
    "range": { "from": "2026-12-02", "to": "2026-12-08" },
    "previousRange": { "from": "2026-11-25", "to": "2026-12-01", "until": "2026-12-01T19:52:06+08:00" },
    "dailyOnly": false,
    "source": "events",
    "rawFrom": null,
    "hasRevenue": true
  }
}
```

| 필드 | 의미 |
| --- | --- |
| `visitors` | 중복 없이 센 사람 수. |
| `pageviews` | 사람 페이지뷰. |
| `aiVisits` | AI 크롤러, 누군가를 위해 페이지를 읽는 AI 어시스턴트, AI 에이전트의 요청. |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`. 0부터 1까지의 값입니다. |
| `aiReferredVisitors` | AI 어시스턴트를 통해 들어온 사람 수(중복 제외). |
| `revenueUsd` | 결제와 갱신에서 환불을 뺀 금액(미국 달러). |

검색 엔진, SEO 도구, 기타 봇은 이 숫자에 포함되지 않습니다.

### 시계열

`timeseries`: 시간, 일, 월 단위로 점 하나씩, 사람과 AI 방문을 나란히 반환합니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric`은 사람 쪽 계열이 무엇을 셀지 정합니다: `visitors`(기본값), `pageviews`, `events`, `aiReferredVisitors`, `revenueUsd`. `interval`은 `hour`(최대 31일), `day`(최대 1100일), `month` 중 하나입니다. 기본값은 하루나 이틀이면 시간, 1년까지는 일, 그보다 길면 월입니다. 각 점은 `{ "t": …, "human": …, "ai": … }` 형태입니다.

### 상위 값

`breakdown`: 한 차원의 값을 큰 것부터 반환합니다. 상위 페이지, 유입 경로, 국가, 캠페인, AI 에이전트 등입니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim`은 [차원](#필터) 중 하나입니다. `limit`은 1~1000행(기본값 100)이고, `offset`은 다음 페이지를 위해 행을 건너뛰며, `search`는 특정 텍스트가 들어 있는 값만 남기고, `orderBy`는 `visitors`, `pageviews`, `aiVisits` 중 하나로 정렬합니다. 각 행에는 `key`, `visitors`, `pageviews`, `aiVisits`, `revenueUsd`가 있습니다. 매출은 결제한 방문자의 첫 접점에 귀속되므로 유입 경로, 채널, 랜딩 페이지, 국가에만 있습니다.

### AI 독자

`ai-readers`: 사이트를 읽은 자동화된 클라이언트를 에이전트마다 한 행씩 반환합니다. 각 행에는 공급사, 분류(`ai_crawler`, `ai_fetch`, `ai_agent`, 그리고 맨 뒤에 나오는 기타 봇의 `bot`), 방문 수, 읽은 페이지, 마지막 방문 시각이 담깁니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### 실시간

`realtime`: 최근 5분 동안 활동한 사람과 AI 클라이언트, 그리고 최근 30분을 분 단위로 반환합니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

최근 30분 동안 들어온 사람들이 어디서 왔고 무엇을 읽었는지 보려면 `period=realtime`으로 `breakdown`이나 `ai-readers`를 요청하세요.

### 매출

`revenue`: 결제한 방문자가 처음 들어온 곳별 매출을 주문, 환불과 함께 반환합니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by`는 `source`(기본값), `channel`, `page`(랜딩 페이지), `country` 중 하나입니다. 결제를 보고하고 귀속하는 방식은 [매출](/ko/docs/revenue)을 참고하세요.

## 기간

날짜는 사이트 시간대 기준의 일자이며, 양 끝을 포함합니다. 이름이 정해진 `period`를 쓰거나 `from`과 `to`를 넘기세요.

| 파라미터 | 값 |
| --- | --- |
| `period` | `today`, `yesterday`, `24h`(어제 0시부터 지금까지), `month`(1일부터), `year`(1월 1일부터), 또는 오늘로 끝나는 일수: `7d`, `30d`, `90d`… 기본값은 `30d`입니다. |
| `from`, `to` | `YYYY-MM-DD` 형식의 날짜. 최대 3660일 간격입니다. |
| `period=realtime` | 최근 30분. `breakdown`과 `ai-readers`에 씁니다. |

기간이 아직 진행 중이면, 비교 대상 기간도 하루 중 같은 시각에서 끊습니다. 예를 들어 10시 30분에는 `today`를 어제 10시 30분까지와 비교합니다. 어디서 끊었는지는 `meta.previousRange.until`이 알려 줍니다.

## 집계 대상

`lens`는 무엇을 셀지 정하며, 모든 숫자의 의미는 그대로 유지됩니다.

| `lens` | 세는 것 |
| --- | --- |
| `all`(기본값) | 사람과 AI |
| `human` | 사람만. `aiVisits`는 0 |
| `ai` | AI만. 사람에 관한 숫자는 0 |

## 필터

`filter`는 `dimension:operator:value` 형식으로 세는 범위를 좁히며, 여러 번 쓸 수 있습니다.

```
filter=country:is:US&filter=page:is_not:/admin
```

서로 다른 차원의 필터는 모두 만족해야 합니다. 한 차원에 `is` 필터를 여러 개 쓰면 그중 어느 값과 일치해도 됩니다. 값은 대소문자까지 정확히 일치해야 합니다. 연산자는 `is`와 `is_not`입니다.

| 차원 | 값 |
| --- | --- |
| `source` | 사람이 들어온 곳: `Google`, `ChatGPT`, `Direct` 또는 리퍼러 도메인. |
| `channel` | `direct`, `search`, `ai`, `social`, `referral`, `email`, `paid` |
| `campaign` | 방문과 함께 들어온 `utm_campaign`. |
| `page` | `/pricing` 같은 경로. |
| `country` | `US` 같은 두 글자 코드. |
| `device` | `desktop`, `mobile`, `tablet` |
| `browser`, `os` | `Chrome`이나 `iOS` 같은 이름. |
| `agent` | `GPTBot` 같은 AI 클라이언트나 봇. |
| `event` | `pageview` 또는 [맞춤 이벤트](/ko/docs/custom-events)의 이름. |

결제에는 유입 경로, 채널, 랜딩 페이지, 국가 정보만 담깁니다. 그 밖의 차원으로 필터링하면 매출은 `null`이 됩니다.

## 응답

응답은 JSON입니다. 응답 본문이 1 KiB 이상이면 `Accept-Encoding: br`(우선)과 `gzip` 압축 협상을 지원하므로, 대용량 분석(breakdown)이나 시계열 요청 시 `Accept-Encoding: br, gzip`(또는 `curl --compressed`)을 보내면 전송 크기를 줄일 수 있습니다.

성공 응답은 반복 조회 속도를 높이기 위해 짧게 캐시됩니다. 인증된 요청의 `Cache-Control`은 클라이언트 재사용을 30초 동안 허용하며, 비밀번호가 설정된 공유 링크는 항상 `no-store`입니다. 서버에서는 실시간 엔드포인트가 약 10초, 오늘을 포함하는 범위는 약 15~60초 간격으로 갱신되며, 종료된 과거 날짜와 Search Console / Cloudflare 보기는 더 오래 캐시되되 새 가져오기나 동기화 후 자동으로 무효화됩니다. 트래픽 품질 분류는 오래된 스냅샷을 반환하지 않고 항상 다시 검증합니다.

기간에 관한 모든 응답은 `meta`에 다음 정보를 담습니다.

| 필드 | 의미 |
| --- | --- |
| `source` | 숫자가 원시 이벤트에서 나왔으면 `events`이며, 이때 순 방문자 수는 정확합니다. 일별 합계에서 나왔으면 `daily`이며, 이때 순 방문자 수는 오차 0.5% 안팎의 추정치입니다. |
| `dailyOnly` | 기간이 사이트의 가장 오래된 완전한 원시 이벤트보다 앞에서 시작하면 `true`(보관 기간 또는 이전 가져오기 이력 때문). 이런 기간은 일별 합계로만 읽으므로 필터, 캠페인, 시간 단위 점은 거부됩니다. |
| `rawFrom` | 완전한 원시 이벤트가 시작되는 첫 현지 날짜(`YYYY-MM-DD`, 보관 기간·이전 짧은 보관 기간·실시간 수집 전 가져온 일별 합계 영향). 전체 이력에 원시 이벤트가 있으면 `null`. |
| `dailyReason` | 선택 항목으로 `source`가 `daily`일 때만 포함되며 `events`일 때는 생략됩니다. `retention`(요금제 원시 이벤트 보관 기간 이전), `pre_live`(첫 완전한 원시 이벤트 이전, 예: 가져온 이력), `long_range`(속도를 위해 일별 합계를 읽는 31일 초과 무필터 기간). |
| `hasRevenue` | 매출을 한 번도 보고하지 않은 사이트면 `false`. 매출을 $0으로 보여 주는 대신 아예 뺄 수 있습니다. |

원시 이벤트의 보관 기간은 요금제에 따라 다릅니다. [요금제와 한도](/ko/docs/plans-and-limits)를 참고하세요. 일별 합계는 모든 요금제에서 영구 보관합니다. 필터 없이 31일을 초과하는 기간은 속도를 위해 자동으로 일별 합계를 사용하며(`dailyReason: "long_range"`), 필터를 추가하면 정확한 원시 이벤트 집계로 전환됩니다. 다른 도구에서 가져온 날짜가 포함된 경우 가져온 날은 일별 추정치를 합산하고 실시간 날짜는 기간 전체에서 추정 중복 제거됩니다.

## 공개 대시보드와 공유 링크

사이트의 대시보드가 공개되어 있으면, 모든 통계 엔드포인트가 인증 정보 없이 사이트 ID만으로 응답합니다.

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

매출은 소유자가 함께 보여 주기로 정할 때까지 공개 대시보드에서 빠집니다. 그때까지 매출 필드는 `null`, `meta.hasRevenue`는 `false`이며, 매출 엔드포인트는 `revenue_hidden`으로 응답합니다. 결제는 이벤트로도 집계되지 않으며, `revenue` 이벤트로 필터링하면 `revenue_hidden`으로 응답하므로 주문 수도 공개되지 않습니다. 공개 대시보드는 `/api/sites` 목록에 나오지 않으며, 다시 비공개로 바꾸면 즉시 닫힙니다.

공유 링크는 대시보드의 공개 여부와 관계없이, 계정이 없는 사람에게 사이트 하나 또는 워크스페이스의 모든 사이트를 열어 줍니다. 링크의 토큰을 `?share=a7s_share_…`로 넘기거나 Bearer 토큰으로 보내세요. 링크에 비밀번호가 걸려 있다면 `X-Share-Password` 헤더로 보내며, 위와 같은 방식으로 매출을 숨기도록 설정되어 있을 수도 있습니다. 링크는 폐기되면 작동을 멈춥니다.

## 오류

거부 응답의 형태는 하나입니다.

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code`는 프로그램에서 쓰는 고정된 값이고, `message`는 사람이 읽는 설명이며, `parameter`는 문제가 된 파라미터가 있을 때 그 이름을 알려 줍니다.

| 상태 | 코드 | 경우 |
| --- | --- | --- |
| 400 | `invalid_parameter`, `invalid_range`, `invalid_filter`, `invalid_dimension`, `invalid_metric`, `invalid_option`, `range_too_long` | 파라미터를 알 수 없거나, 반복되었거나, 받아들일 수 없는 경우. 무엇이 문제인지는 메시지가 알려 줍니다. |
| 400 | `filters_unavailable`, `dimension_unavailable`, `interval_unavailable` | 일별 합계만 있는 날짜에 필터, 캠페인별 분석, 시간 단위 점을 요청한 경우. |
| 401 | `unauthorized`, `invalid_api_key`, `invalid_share_token`, `share_password_required` | 공개되지 않은 사이트인데 인증 정보가 없거나, 인증 정보가 유효하지 않은 경우. |
| 403 | `revenue_hidden` | 이 인증 정보로는 매출을 볼 수 없는 경우. |
| 404 | `site_not_found` | 사이트가 없거나, 이 인증 정보로 읽을 수 없는 사이트인 경우. |
| 429 | `rate_limited` | 요청이 너무 많은 경우. 언제 다시 시도할지는 `Retry-After`가 알려 줍니다. |
| 503 | `unavailable` | 통계를 잠시 쓸 수 없거나 처리량이 많은 경우. `Retry-After`가 있으면 언제 다시 시도할지 알려 줍니다. |
| 504 | `query_timeout` | 질의가 15초를 넘긴 경우. 기간을 줄이거나 필터를 빼세요. |

알 수 없는 파라미터는 무시하지 않고 거부합니다. 그래서 필터 이름을 잘못 적었을 때 필터가 적용되지 않은 숫자가 조용히 반환되는 일은 없습니다.

## 요청 한도

| 항목 | 한도 |
| --- | --- |
| API 키당 요청 | 10초 동안 60건, 1시간에 600건. MCP 서버와 함께 계산 |
| 클라이언트 주소당 요청 | 인증 정보와 관계없이 분당 600건 |
| 클라이언트 주소당 `search`를 쓴 상위 값 요청 | 분당 60건. 위 한도와 별도로 적용 |
| 공개 대시보드 하나와 그 공유 링크에 대한 질의 | 동시에 4건, 몇 건 더 대기 가능. 그 이상은 `Retry-After`와 함께 `429` |
| 공유 링크 비밀번호 시도 | 주소당 10분에 10회, 링크당 1시간에 100회 |
| 행 | 상위 값이나 매출 응답 하나에 최대 1000행, AI 독자는 500행 |

## 추가 엔드포인트 및 비교 모드 (GSC, Cloudflare, DoW)

- `GET /api/sites/{id}/stats/sessions?period=30d&compare=dow` — 세션 품질 지표(스크롤 깊이·활성 시간 포함).
- `GET /api/sites/{id}/stats/gsc?period=30d&view=summary|timeseries|queries|pages|countries|devices|opportunities` — Search Console 및 4대 SEO 레이더.
- `GET /api/sites/{id}/stats/cloudflare?period=30d&view=summary|timeseries|crawlers|paths&kind=ai_crawl|error_4xx|error_5xx` — Cloudflare 엣지 및 AI 크롤러 아카이브.
- `compare=previous|dow|yoy`, `interval=hour|day|week|month`, 필터 연산자 `is`/`is_not`/`contains`/`is_not_contains`, 전체 21개 차원(`utm_*`, `entry_page`, `exit_page`, `region`, `city`, `browser_version`, `os_version`, `prop_key`) 지원.

## 공개 실시간 SVG 배지 및 버전 API

공개 대시보드가 활성화된 사이트는 인증 없이 삽입 가능한 실시간 SVG 배지를 제공합니다:

```markdown
![A7s Live Analytics](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

매개변수: `theme=dark|light`, `metric=auto|live|30d`.

공개 프로덕션 버전 API (인증 불필요, CORS 허용):

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```
