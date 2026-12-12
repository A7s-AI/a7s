---
title: 트래픽 품질
description: 직접 유입이 급증할 때 첫 페이지부터 입력이 있는 방문과 없는 방문을 비교하세요.
---

[Plausible](https://plausible.io/docs/bot-traffic-filtering)은 브라우저 자동화, 알려진 봇, 데이터 센터 네트워크와 비정상적인 패턴을 검사합니다. [Google Analytics](https://support.google.com/analytics/answer/18765056?hl=en)도 알려진 봇을 제외합니다. 일반 브라우저처럼 보이는 자동화 트래픽이 검사를 통과하면 두 서비스 모두 실제 방문자와 함께 집계할 수 있습니다. A7s 기본 통계에도 포함될 수 있습니다. 트래픽 품질을 사용하면 관찰된 입력에 따라 방문을 비교할 수 있습니다.

## 트래픽 품질

트래픽 품질을 측정하려면 `a7s-privacy.js`를 `a7s-quality-privacy.js`로 교체하세요. 호환 모드에서는 `a7s.js`를 `a7s-quality.js`로 교체하세요. 사이트 키, 속성, 대기열, 동의 절차를 유지하세요. 필요한 경우 프록시 경로도 업데이트하세요. 스크립트는 하나만 로드하세요.

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

첫 페이지뷰는 사용자 입력을 기다리지 않습니다. 품질 신호 수집을 중지하려면 품질 측정 기능이 없는 원래 스크립트로 돌아가세요. 기존 기록은 원시 데이터 보존 기간이 끝나면 만료됩니다. [URL 개인정보 보호](/ko/docs/privacy-options)

## 판단 기준

원본 데이터 보관 기간 안의 날짜를 선택하고 차트 아래의 트래픽 품질을 여세요. 그룹을 누르면 진입 페이지부터 전체 방문을 볼 수 있고 다시 누르면 필터가 해제됩니다. 같은 사람이 여러 번 방문해 서로 다른 그룹에 속할 수 있습니다. 두 번째 페이지에서 클릭해도 첫 페이지와 유입 경로가 유지됩니다.

그룹 위에는 측정한 방문 수가 표시됩니다. 상호작용 비율은 측정한 방문만 기준으로 계산합니다. 입력이 있는 방문 40회, 없는 방문 10회, 미측정 50회라면 전체의 40%, 측정된 방문의 80%에서 입력이 관찰된 셈입니다.

| 트래픽 품질 | 판단 기준 |
| --- | --- |
| 신뢰할 수 있는 상호작용 · `trusted` | 한 페이지 이상에서 신뢰할 수 있는 입력이 기록되었습니다. |
| 관찰된 입력 없음 · `quiet` | 모든 페이지를 측정했으나 입력이 관찰되지 않았고 의심 조건도 충족하지 않았습니다. 사람도 조용히 읽을 수 있습니다. |
| 자동화 의심 · `suspected` | 비정상적인 신호 여러 개가 함께 나타났습니다. 진입 페이지를 검토하세요. |
| 측정 안 됨 · `unknown` | 입력이 관찰되지 않았고 일부 페이지가 미측정이거나 페이지뷰가 없습니다. 가져온 집계에는 필터를 적용할 세션 기록이 없습니다. |

브라우저가 신뢰하는 포인터 누름, 터치, 휠, 키 입력을 감지합니다. 포인터는 첫 위치에서 CSS 픽셀 2개 이상 이동해야 합니다. 단순 스크롤은 제외합니다. [WebDriver](https://www.w3.org/TR/webdriver2/#actions)도 신뢰할 수 있는 입력을 만들 수 있습니다. 자동화 의심은 데스크톱 직접 방문 중 측정된 페이지뷰가 1회이고 입력이나 일반 맞춤 이벤트 없이 30분 이상 활동이 없을 때 확인합니다. 여기에 기계가 주로 찾는 경로, 첫 문서의 404 또는 410, 창 안팎의 가로와 세로가 모두 0인 상태 또는 동일한 UTC 한 시간에 같은 호스트, 국가, 브라우저 및 운영체제 버전에서 서로 다른 깊은 경로 6개 이상에 이러한 방문 10회 이상이 발생하는 조건이 하나 이상 필요합니다.

첫 페이지뷰는 즉시 기록합니다. 페이지뷰마다 30분 이내에 추가 신호를 한 번만 보내며 키 입력 내용이나 좌표는 보내지 않습니다. 보관 기간은 원본 데이터와 같으며 방문 시간, 이탈률, 이용 한도는 바뀌지 않습니다. [`data-cookieless`](/ko/docs/privacy-options)를 쓰면 브라우저에 저장하지 않습니다. 의심 단계의 방문은 여전히 일반 페이지뷰 한도에 포함됩니다. 필터링된 수익은 `null`입니다.

## [API](/ko/docs/api) · [MCP](/ko/docs/mcp)

`dim=quality` 또는 `get_breakdown`의 `dimension: "quality"`를 사용하세요. `is`와 `is_not`으로 전체 세션을 선택합니다. 대시보드 주소의 사이트 ID와 본인의 API 키를 사용하세요.

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

`get_top_stats`

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
