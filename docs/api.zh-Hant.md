---
title: API
description: 用 API 金鑰或公開儀表板，以 JSON 讀取統計資料。
---

A7s 的 API 以 JSON 返回儀表板上的數字：核心指標、時間序列、熱門頁面和來源、讀過你網站的 AI、此刻正在發生什麼，以及收入。所有介面都是只讀的。如果想直接問 AI 助手而不是自己寫請求，可以把它連到 [MCP 服務](/zh-Hant/docs/mcp)，它給出的數字和 API 相同。

## 建立金鑰

在 **設定 → API 金鑰** 裡點 **建立 API 金鑰**，起個名字，然後複製金鑰。金鑰只顯示這一次：系統只儲存它的雜湊，丟了就無法再顯示，只能吊銷後重新建立。工作區的所有者、管理員和成員可以建立和吊銷金鑰；檢視者能看到有哪些金鑰。

金鑰屬於工作區，不屬於建立它的人。它能讀取這個工作區的所有網站，也只能讀這些；它不能修改任何內容，會顯示最近一次使用的時間，吊銷後立即失效。

## 認證

把金鑰作為 Bearer 令牌傳送：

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

網站的 `id` 就是各個統計介面要用的引數。另外還有兩種造訪方式，見[後文](#公開儀表板和分享連結)：儀表板公開的網站不需要任何憑據就能讀取，分享連結可以開啟它所覆蓋的網站。

## 統計介面

所有統計介面的形式都是

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

返回 `{ "data": …, "meta": … }`。`meta` 說明讀取了哪些日期、資料從哪裡讀取（見[返回結果](#返回結果)）。

### 核心指標

`top`：訪客、頁面瀏覽、AI 造訪、AI 佔比、AI 推薦來的訪客和收入，並附上緊鄰的上一個時段的同樣指標。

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

| 欄位 | 含義 |
| --- | --- |
| `visitors` | 獨立訪客（真人）。 |
| `pageviews` | 真人的頁面瀏覽數。 |
| `aiVisits` | AI 爬蟲、替人即時讀取頁面的 AI 助手和 AI Agent 的請求數。 |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`，取值 0 到 1。 |
| `aiReferredVisitors` | 從 AI 助手點過來的獨立訪客。 |
| `revenueUsd` | 付款和續費減去退款，以美元計。 |

搜尋引擎、SEO 工具和其他機器人從不計入這些指標。

### 時間序列

`timeseries`：按小時、天或月給出資料點，真人和 AI 造訪並列。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` 決定真人那一列統計什麼：`visitors`（預設）、`pageviews`、`events`、`aiReferredVisitors` 或 `revenueUsd`。`interval` 可以是 `hour`（最長 31 天）、`day`（最長 1100 天）、`week` 或 `month`；預設一兩天按小時，92 天以內按天，更長按月。每個資料點是 `{ "t": …, "human": …, "ai": … }`。

### 熱門取值

`breakdown`：某個維度的取值，從多到少排列：熱門頁面、來源、國家或地區、推廣活動、AI Agent 等。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` 取[維度](#篩選與全部-21-個維度)之一。`limit` 取 1 到 1000 行（預設 100），`offset` 跳過若干行用於翻頁，`search` 只保留包含某段文字的取值，`orderBy` 按 `visitors`、`pageviews` 或 `aiVisits` 排序。每一行有 `key`、`visitors`、`pageviews`、`aiVisits` 和 `revenueUsd`；收入按付款訪客的首次觸達歸屬，只對來源、渠道、落地頁和國家或地區有值。

### AI 讀者

`ai-readers`：哪些自動化客戶端讀過這個網站，每個 Agent 一行，包括所屬廠商、類別（`ai_crawler`、`ai_fetch`、`ai_agent`，其他機器人為 `bot`，排在最後）、造訪次數、讀過的頁面數和最近一次來訪時間。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### 即時

`realtime`：最近五分鐘內活躍的真人和 AI 客戶端，以及最近三十分鐘逐分鐘的資料。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

想知道最近三十分鐘的訪客從哪裡來、讀了什麼，可以給 `breakdown` 或 `ai-readers` 傳 `period=realtime`。

### 收入

`revenue`：按付款訪客最初的來源劃分的收入，附訂單數和退款數。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` 可以是 `source`（預設）、`channel`、`page`（落地頁）或 `country`。付款如何上報和歸屬，見[收入](/zh-Hant/docs/revenue)。

### 會話指標

`sessions`：所選時段內真人的會話質量指標（造訪次數 `visits`、每次造訪瀏覽頁數 `viewsPerVisit`、跳出率 `bounceRate`、平均停留秒數 `visitDuration`，以及可選的滾動深度與頁面活躍時長），並附對比期 `previous`。若查詢範圍超出原始事件保留期，則返回 `null`。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/sessions?period=30d&compare=dow" \
  -H "Authorization: Bearer a7s_…"
```

由 `data-scroll-depth` 自動發出的 `engagement` 心跳不會計入會話數或拉低跳出率。

### Google Search Console

`gsc`：自然搜尋總覽、熱門搜尋詞、落地頁（直接拼表 A7s 訪客、AI 爬蟲與收入）以及 4 大自動化 SEO 機會雷達（需在 [資料整合](/zh-Hant/docs/integrations) 中接入 GSC）。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/gsc?period=30d&view=opportunities" \
  -H "Authorization: Bearer a7s_…"
```

`view` 支援 `summary`（預設）、`timeseries`、`queries`、`pages`、`countries`、`devices`、`opportunities`。可選引數：`limit`、`offset`、`search`、`page`（用於 `queries`）、`orderBy`（`clicks` / `impressions` / `ctr` / `position`）。

### Cloudflare 邊緣與 AI 爬蟲

`cloudflare`：永久歸檔的 Cloudflare 邊緣請求、快取命中率、不執行 JS 的 AI 爬蟲以及與 GSC 自然點選交叉比對的 `4xx`/`5xx` 報錯路徑（Pro 檔並在 [資料整合](/zh-Hant/docs/integrations) 中接入 Cloudflare）。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/cloudflare?period=30d&view=crawlers" \
  -H "Authorization: Bearer a7s_…"
```

`view` 支援 `summary`（預設）、`timeseries`、`crawlers`、`paths`。當 `view=paths` 時可指定 `kind=ai_crawl`、`error_4xx` 或 `error_5xx`（及 `limit`）。

## 時段與對比

日期按網站時區的整天計算，首尾都包含。可以給一個命名的 `period`，也可以給 `from` 和 `to`：

| 引數 | 取值 |
| --- | --- |
| `period` | `today`、`yesterday`、`month`（本月 1 日起）、`year`（1 月 1 日起），或截至今天的天數：`7d`、`30d`、`90d`……預設 `30d`。 |
| `from`、`to` | 日期，寫成 `YYYY-MM-DD`，相隔最多 3660 天。 |
| `period=realtime` | 最近三十分鐘，用於 `breakdown` 和 `ai-readers`。 |
| `compare` | 用於 `top` 與 `sessions`：`previous`（預設，等長上一時段）、`dow`（同星期對比，按 7 天整數倍回移）、`yoy`（去年同日）。 |

時段還沒結束時，用來對比的時段也截止到同一本地時刻：上午 10:30 時，`today` 配 `compare=dow` 對比的是上週同星期 10:30 之前的資料。`meta.previousRange.until` 給出截止時刻。

## 視角

`lens` 決定統計哪些造訪，每個指標的含義不變：

| `lens` | 統計 |
| --- | --- |
| `all`（預設） | 真人和 AI |
| `human` | 只統計真人，`aiVisits` 為 0 |
| `ai` | 只統計 AI，與真人有關的指標為 0 |

## 篩選與全部 21 個維度

`filter` 用來縮小統計範圍，寫成 `维度:操作符:值`，可以重複：

```
filter=country:is:US&filter=page:contains:/docs&filter=page:is_not:/admin
```

不同維度上的篩選要同時滿足；同一維度上的多個 `is` 匹配其中任意一個值。運算子支援 `is`、`is_not`、`contains`、`is_not_contains`。查詢 `dim=prop_key` 時，可傳 `propKey=<属性名>` 展開該自訂屬性的取值分佈。

| 維度 | 取值 |
| --- | --- |
| `source` | 訪客從哪裡來：`Google`、`ChatGPT`、`Direct`，或來源網域名稱。 |
| `channel` | `direct`、`search`、`ai`、`social`、`referral`、`email`、`paid` |
| `campaign`、`utm_source`、`utm_medium`、`utm_content`、`utm_term` | 落地頁捕獲的 5 維 UTM 引數（依賴原始事件）。 |
| `page` | 頁面路徑，例如 `/pricing`。 |
| `entry_page`、`exit_page` | 每次真人會話的入口頁 / 出口頁路徑（僅 `breakdown`，依賴原始事件）。 |
| `country`、`region`、`city` | 兩位 ISO 國家/地區程式碼（`US`）、省/州、城市名。 |
| `device` | `desktop`、`mobile`、`tablet` |
| `browser`、`browser_version` | 瀏覽器名稱（`Chrome`）及主版本號。 |
| `os`、`os_version` | 作業系統名稱（`iOS`、`macOS`、`Windows`）及版本號。 |
| `agent` | AI 客戶端或機器人，例如 `GPTBot`、`ClaudeBot`。 |
| `event` | `pageview` 或某個[自訂事件](/zh-Hant/docs/custom-events)的名稱。 |
| `prop_key` | 自訂事件屬性鍵名（配合 `propKey` 檢視該鍵的取值分佈）。 |

一筆付款只帶有來源、渠道、落地頁和國家或地區：按其他維度篩選時，收入為 `null`。

## 返回結果

返回的都是 JSON，可以快取 30 秒。凡是涉及時段的返回結果，都會在 `meta` 裡說明：

| 欄位 | 含義 |
| --- | --- |
| `source` | `events` 表示數字來自原始事件，獨立訪客數是精確值；`daily` 表示來自每日彙總，獨立訪客數是估算值，誤差約 0.5% 以內。 |
| `dailyOnly` | 時段的開始早於網站最早的原始事件時為 `true`。這樣的時段只能讀每日彙總：篩選、推廣活動和按小時的資料都會被拒絕。 |
| `rawFrom` | 有原始事件的第一天；原始事件永久保留時為 `null`。 |
| `hasRevenue` | 網站從未上報過收入時為 `false`，這樣可以不顯示收入，而不是到處顯示 $0。 |

原始事件保留多久取決於方案，見[方案與限額](/zh-Hant/docs/plans-and-limits)。每日彙總在所有方案中都永久保留。

## 公開儀表板和分享連結

網站的儀表板公開後，所有統計介面都能按網站 id 讀取，不需要任何憑據：

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

公開儀表板預設不顯示收入，除非網站的所有者選擇同時公開收入：在那之前，收入欄位為 `null`，`meta.hasRevenue` 為 `false`，收入介面返回 `revenue_hidden`。付款也不會計入事件數，按 `revenue` 事件篩選會返回 `revenue_hidden`，所以訂單數同樣不會公開。公開儀表板不會出現在 `/api/sites` 的列表裡；改回不公開後立即失效。

分享連結讓沒有帳號的人也能看一個網站，或一個工作區的所有網站，不論儀表板是否公開。在瀏覽器裡開啟時，令牌會透過 URL 片段（`#auth=a7s_share_…`）傳遞，避免洩漏到來源請求頭或日誌中；呼叫 API 時可作為 `?share=a7s_share_…` 或 Bearer 令牌傳送。連結可以設定密碼（用請求頭 `X-Share-Password` 傳送），也可以隱藏收入，效果與上面相同。連結被吊銷後即失效。

如需用 `<iframe>` 嵌入公開儀表板或分享連結，在地址後加上 `?embed=true`（可選 `&theme=light|dark&background=transparent` 或十六進位制顏色如 `%23ffffff`），頁面會自動隱藏導航欄和頁尾並允許跨站嵌入。

### 即時 SVG 訪客徽章

開啟公開儀表板的網站會自動提供一個可快取的即時 SVG 徽章地址，無需任何金鑰即可直接貼進 GitHub README 或官網頁尾：

```markdown
![A7s 即時統計](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

可選引數：`theme=dark|light`（深/淺色樣式）、`metric=auto|live|30d`（自動 / 即時線上 / 近 30 天訪客）。

### 公網版本號介面

無需鑑權即可查詢當前線上生產環境版本號（支援跨域，提交 Issue 時會自動帶入）：

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```

## 錯誤

拒絕請求時返回統一的格式：

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` 是穩定的，供程式判斷；`message` 給人看；`parameter` 指出出錯的引數（如果有）。

| 狀態碼 | 程式碼 | 何時出現 |
| --- | --- | --- |
| 400 | `invalid_parameter`、`invalid_range`、`invalid_filter`、`invalid_dimension`、`invalid_metric`、`invalid_option`、`range_too_long` | 引數未知、重複或取值不被接受；訊息裡會說明可接受的取值。 |
| 400 | `filters_unavailable`、`dimension_unavailable`、`interval_unavailable` | 在只有每日彙總的日期上使用篩選、按推廣活動細分或按小時取數。 |
| 401 | `unauthorized`、`invalid_api_key`、`invalid_share_token`、`share_password_required` | 讀取非公開網站時沒有憑據，或憑據無效。 |
| 403 | `revenue_hidden` | 這些憑據看不到收入。 |
| 404 | `site_not_found` | 網站不存在，或你的憑據無權讀取。 |
| 429 | `rate_limited` | 請求過多；`Retry-After` 說明何時可以重試。 |
| 503 | `unavailable` | 統計暫時不可用或正忙；如果帶有 `Retry-After`，它說明何時可以重試。 |
| 504 | `query_timeout` | 查詢超過 15 秒；請縮短時段或去掉篩選。 |

未知引數會被拒絕而不是忽略，這樣拼錯的篩選條件不會悄悄返回未篩選的數字。

## 速率限制

| 專案 | 限額 |
| --- | --- |
| 每個 API 金鑰的請求 | 任意 10 秒內 60 次、每小時 600 次，與 MCP 服務共用 |
| 每個客戶端地址的請求 | 每分鐘 600 次，不論有無憑據 |
| 每個客戶端地址帶 `search` 的細分查詢 | 每分鐘 60 次，另外計算 |
| 對同一個公開儀表板或其分享連結的查詢 | 同時最多 4 個，另有幾個排隊；再多返回 `429` 並帶 `Retry-After` |
| 分享連結的密碼嘗試 | 每個地址 10 分鐘內 10 次，每個連結每小時 100 次 |
| 行數 | 細分和收入每次最多 1000 行，AI 讀者最多 500 行 |
