---
title: API
description: 用 API 密钥或公开仪表盘，以 JSON 读取统计数据。
---

A7s 的 API 以 JSON 返回仪表盘上的数字：核心指标、时间序列、热门页面和来源、读过你网站的 AI、此刻正在发生什么，以及收入。所有接口都是只读的。如果想直接问 AI 助手而不是自己写请求，可以把它连到 [MCP 服务](/zh/docs/mcp)，它给出的数字和 API 相同。

[流量质量](/zh/docs/traffic-quality) · `dim=quality` · `filter=quality:is:trusted` · `is` / `is_not` · `trusted`, `quiet`, `suspected`, `unknown`

## 创建密钥

在 **设置 → API 密钥** 里点 **创建 API 密钥**，起个名字，然后复制密钥。密钥只显示这一次：系统只保存它的哈希，丢了就无法再显示，只能吊销后重新创建。工作区的所有者、管理员和成员可以创建和吊销密钥；查看者能看到有哪些密钥。

密钥属于工作区，不属于创建它的人。它能读取这个工作区的所有站点，也只能读这些；它不能修改任何内容，会显示最近一次使用的时间，吊销后立即失效。

## 认证

把密钥作为 Bearer 令牌发送：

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

站点的 `id` 就是各个统计接口要用的参数。另外还有两种访问方式，见[后文](#公开仪表盘和分享链接)：仪表盘公开的站点不需要任何凭据就能读取，分享链接可以打开它所覆盖的站点。

## 统计接口

所有统计接口的形式都是

```
GET https://a7s.ai/api/sites/{site_id}/stats/{name}
```

返回 `{ "data": …, "meta": … }`。`meta` 说明读取了哪些日期、数据从哪里读取（见[返回结果](#返回结果)）。

### 核心指标

`top`：访客、页面浏览、AI 访问、AI 占比、AI 推荐来的访客和收入，并附上紧邻的上一个时段的同样指标。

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

| 字段 | 含义 |
| --- | --- |
| `visitors` | 独立访客（真人）。 |
| `pageviews` | 真人的页面浏览数。 |
| `aiVisits` | AI 爬虫、替人实时读取页面的 AI 助手和 AI Agent 的请求数。 |
| `aiShare` | `aiVisits / (pageviews + aiVisits)`，取值 0 到 1。 |
| `aiReferredVisitors` | 从 AI 助手点过来的独立访客。 |
| `revenueUsd` | 付款和续费减去退款，以美元计。 |

搜索引擎、SEO 工具和其他机器人从不计入这些指标。

### 时间序列

`timeseries`：按小时、天或月给出数据点，真人和 AI 访问并列。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/timeseries?period=30d&metric=pageviews" \
  -H "Authorization: Bearer a7s_…"
```

`metric` 决定真人那一列统计什么：`visitors`（默认）、`pageviews`、`events`、`aiReferredVisitors` 或 `revenueUsd`。`interval` 可以是 `hour`（最长 31 天）、`day`（最长 1100 天）或 `month`；默认一两天按小时，一年以内按天，更长按月。每个数据点是 `{ "t": …, "human": …, "ai": … }`。

### 热门取值

`breakdown`：某个维度的取值，从多到少排列：热门页面、来源、国家或地区、推广活动、AI Agent 等。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/breakdown?period=7d&dim=page&lens=ai&limit=5" \
  -H "Authorization: Bearer a7s_…"
```

`dim` 取[维度](#筛选)之一。`limit` 取 1 到 1000 行（默认 100），`offset` 跳过若干行用于翻页，`search` 只保留包含某段文字的取值，`orderBy` 按 `visitors`、`pageviews` 或 `aiVisits` 排序。每一行有 `key`、`visitors`、`pageviews`、`aiVisits` 和 `revenueUsd`；收入按付款访客的首次触达归属，只对来源、渠道、落地页和国家或地区有值。

### AI 读者

`ai-readers`：哪些自动化客户端读过这个网站，每个 Agent 一行，包括所属厂商、类别（`ai_crawler`、`ai_fetch`、`ai_agent`，其他机器人为 `bot`，排在最后）、访问次数、读过的页面数和最近一次来访时间。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/ai-readers?period=30d" \
  -H "Authorization: Bearer a7s_…"
```

### 实时

`realtime`：最近五分钟内活跃的真人和 AI 客户端，以及最近三十分钟逐分钟的数据。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/realtime" \
  -H "Authorization: Bearer a7s_…"
```

想知道最近三十分钟的访客从哪里来、读了什么，可以给 `breakdown` 或 `ai-readers` 传 `period=realtime`。

### 收入

`revenue`：按付款访客最初的来源划分的收入，附订单数和退款数。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/revenue?period=month&by=channel" \
  -H "Authorization: Bearer a7s_…"
```

`by` 可以是 `source`（默认）、`channel`、`page`（落地页）或 `country`。付款如何上报和归属，见[收入](/zh/docs/revenue)。

### 会话指标

`sessions`：所选时段内真人的会话质量指标（访问次数 `visits`、每次访问浏览页数 `viewsPerVisit`、跳出率 `bounceRate`、平均停留秒数 `visitDuration`，以及可选的滚动深度与页面活跃时长），并附对比期 `previous`。若查询范围超出原始事件保留期，则返回 `null`。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/sessions?period=30d&compare=dow" \
  -H "Authorization: Bearer a7s_…"
```

由 `data-scroll-depth` 自动发出的 `engagement` 心跳不会计入会话数或拉低跳出率。

### Google Search Console

`gsc`：自然搜索总览、热门搜索词、落地页（直接拼表 A7s 访客、AI 爬虫与收入）以及 4 大自动化 SEO 机会雷达（需在 [数据集成](/zh/docs/integrations) 中接入 GSC）。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/gsc?period=30d&view=opportunities" \
  -H "Authorization: Bearer a7s_…"
```

`view` 支持 `summary`（默认）、`timeseries`、`queries`、`pages`、`countries`、`devices`、`opportunities`。可选参数：`limit`、`offset`、`search`、`page`（用于 `queries`）、`orderBy`（`clicks` / `impressions` / `ctr` / `position`）。

### Cloudflare 边缘与 AI 爬虫

`cloudflare`：永久归档的 Cloudflare 边缘请求、缓存命中率、不执行 JS 的 AI 爬虫以及与 GSC 自然点击交叉比对的 `4xx`/`5xx` 报错路径（Pro 档并在 [数据集成](/zh/docs/integrations) 中接入 Cloudflare）。

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/cloudflare?period=30d&view=crawlers" \
  -H "Authorization: Bearer a7s_…"
```

`view` 支持 `summary`（默认）、`timeseries`、`crawlers`、`paths`。当 `view=paths` 时可指定 `kind=ai_crawl`、`error_4xx` 或 `error_5xx`（及 `limit`）。

## 时段与对比

日期按站点时区的整天计算，首尾都包含。可以给一个命名的 `period`，也可以给 `from` 和 `to`：

| 参数 | 取值 |
| --- | --- |
| `period` | `today`、`yesterday`、`24h`（昨天 0 点到现在）、`month`（本月 1 日起）、`year`（1 月 1 日起），或截至今天的天数：`7d`、`30d`、`90d`……默认 `30d`。 |
| `from`、`to` | 日期，写成 `YYYY-MM-DD`，相隔最多 3660 天。 |
| `period=realtime` | 最近三十分钟，用于 `breakdown` 和 `ai-readers`。 |
| `compare` | 用于 `top` 与 `sessions`：`previous`（默认，等长上一时段）、`dow`（同星期对比，按 7 天整数倍回移）、`yoy`（去年同日）。 |

时段还没结束时，用来对比的时段也截止到同一本地时刻：上午 10:30 时，`today` 配 `compare=dow` 对比的是上周同星期 10:30 之前的数据。`meta.previousRange.until` 给出截止时刻。

## 视角

`lens` 决定统计哪些访问，每个指标的含义不变：

| `lens` | 统计 |
| --- | --- |
| `all`（默认） | 真人和 AI |
| `human` | 只统计真人，`aiVisits` 为 0 |
| `ai` | 只统计 AI，与真人有关的指标为 0 |

## 筛选与统计维度

`filter` 用来缩小统计范围，写成 `维度:操作符:值`，可以重复：

```
filter=country:is:US&filter=page:contains:/docs&filter=page:is_not:/admin
```

不同维度上的筛选要同时满足；同一维度上的多个 `is` 匹配其中任意一个值。操作符支持 `is`、`is_not`、`contains`、`is_not_contains`。查询 `dim=prop_key` 时，可传 `propKey=<属性名>` 展开该自定义属性的取值分布。

| 维度 | 取值 |
| --- | --- |
| `source` | 访客从哪里来：`Google`、`ChatGPT`、`Direct`，或来源域名。 |
| `channel` | `direct`、`search`、`ai`、`social`、`referral`、`email`、`paid` |
| `campaign`、`utm_source`、`utm_medium`、`utm_content`、`utm_term` | 落地页捕获的 5 维 UTM 参数（依赖原始事件）。 |
| `page` | 页面路径，例如 `/pricing`。 |
| `entry_page`、`exit_page` | 每次真人会话的入口页 / 出口页路径（仅 `breakdown`，依赖原始事件）。 |
| `country`、`region`、`city` | 两位 ISO 国家/地区代码（`US`）、省/州、城市名。 |
| `device` | `desktop`、`mobile`、`tablet` |
| `browser`、`browser_version` | 浏览器名称（`Chrome`）及主版本号。 |
| `os`、`os_version` | 操作系统名称（`iOS`、`macOS`、`Windows`）及版本号。 |
| `agent` | AI 客户端或机器人，例如 `GPTBot`、`ClaudeBot`。 |
| `event` | `pageview` 或某个[自定义事件](/zh/docs/custom-events)的名称。 |
| `prop_key` | 自定义事件属性键名（配合 `propKey` 查看该键的取值分布）。 |

一笔付款只带有来源、渠道、落地页和国家或地区：按其他维度筛选时，收入为 `null`。

## 返回结果

接口返回 JSON。响应体达到或超过 1 KiB 时自动支持压缩协商（优先 `br`，回退 `gzip`）；调用大体积明细或时间序列接口时，建议发送 `Accept-Encoding: br, gzip`（或使用 `curl --compressed`）以减少传输体积。

成功响应会做短时缓存以加速重复读取：带凭证请求的 `Cache-Control` 允许客户端复用 30 秒（带密码的分享链接始终为 `no-store`）。服务端实时接口约 10 秒刷新，包含当日的范围约 15–60 秒刷新，已完结历史日期以及 Search Console / Cloudflare 视图缓存时间更长，并在新数据导入或同步完成后自动失效。流量质量分组始终重新校验，不返回陈旧快照。

凡是涉及时段的返回结果，都会在 `meta` 里说明：

| 字段 | 含义 |
| --- | --- |
| `source` | `events` 表示数字来自原始事件，独立访客数是精确值；`daily` 表示来自每日汇总，独立访客数是估算值，误差约 0.5% 以内。 |
| `dailyOnly` | 时段的开始早于站点最早的完整原始事件时为 `true`（因保留期或更早的历史导入数据）。这样的时段只能读每日汇总：筛选、推广活动和按小时的数据都会被拒绝。 |
| `rawFrom` | 拥有完整原始事件的首个站点本地日期（`YYYY-MM-DD`，受保留期、曾缩短的保留期或实时采集前的历史导入影响）；全量历史均有原始事件时为 `null`。 |
| `dailyReason` | 可选字段；仅在 `source` 为 `daily` 时返回，为 `events` 时省略。`retention`（超出套餐原始事件保留期）、`pre_live`（早于首个完整原始事件日，如历史导入）或 `long_range`（超 31 天无筛选走每日汇总加速）。 |
| `hasRevenue` | 网站从未上报过收入时为 `false`，这样可以不显示收入，而不是到处显示 $0。 |

原始事件保留多久取决于套餐，见[套餐与限额](/zh/docs/plans-and-limits)。每日汇总在所有套餐中都永久保留。超过 31 天且未加筛选的区间会自动走每日汇总以提升查询速度（`dailyReason: "long_range"`），添加任意筛选即切回原始事件精确计算。若区间包含从其他工具导入的历史日期，导入日的跨天访客按日级估算累加，实时采集日则按跨天估算去重。

## 公开仪表盘和分享链接

站点的仪表盘公开后，所有统计接口都能按站点 id 读取，不需要任何凭据：

```sh
curl "https://a7s.ai/api/sites/st_4f9k2m/stats/top?period=7d"
```

公开仪表盘默认不显示收入，除非站点的所有者选择同时公开收入：在那之前，收入字段为 `null`，`meta.hasRevenue` 为 `false`，收入接口返回 `revenue_hidden`。付款也不会计入事件数，按 `revenue` 事件筛选会返回 `revenue_hidden`，所以订单数同样不会公开。公开仪表盘不会出现在 `/api/sites` 的列表里；改回不公开后立即失效。

分享链接让没有账号的人也能看一个站点，或一个工作区的所有站点，不论仪表盘是否公开。在浏览器里打开时，令牌会通过 URL 片段（`#auth=a7s_share_…`）传递，避免泄漏到来源请求头或日志中；调用 API 时可作为 `?share=a7s_share_…` 或 Bearer 令牌发送。链接可以设置密码（用请求头 `X-Share-Password` 发送），也可以隐藏收入，效果与上面相同。链接被吊销后即失效。

如需用 `<iframe>` 嵌入公开仪表盘或分享链接，在地址后加上 `?embed=true`（可选 `&theme=light|dark&background=transparent` 或十六进制颜色如 `%23ffffff`），页面会自动隐藏导航栏和页脚并允许跨站嵌入。

### 实时 SVG 访客徽章

开启公开仪表盘的站点会自动提供一个可缓存的实时 SVG 徽章地址，无需任何密钥即可直接贴进 GitHub README 或官网页脚：

```markdown
![A7s 实时统计](https://a7s.ai/api/sites/st_4f9k2m/badge.svg?theme=dark&metric=auto)
```

可选参数：`theme=dark|light`（深/浅色样式）、`metric=auto|live|30d`（自动 / 实时在线 / 近 30 天访客）。

### 公网版本号接口

无需鉴权即可查询当前线上生产环境版本号（支持跨域，提交 Issue 时会自动带入）：

```sh
curl "https://a7s.ai/api/version"
# {"version":"v2026.12.10.20","releasedAt":"2026-12-10T...Z"}
```

## 错误

拒绝请求时返回统一的格式：

```json
{ "error": { "code": "invalid_range", "message": "\"to\" must not be earlier than \"from\".", "parameter": "to" } }
```

`code` 是稳定的，供程序判断；`message` 给人看；`parameter` 指出出错的参数（如果有）。

| 状态码 | 代码 | 何时出现 |
| --- | --- | --- |
| 400 | `invalid_parameter`、`invalid_range`、`invalid_filter`、`invalid_dimension`、`invalid_metric`、`invalid_option`、`range_too_long` | 参数未知、重复或取值不被接受；消息里会说明可接受的取值。 |
| 400 | `filters_unavailable`、`dimension_unavailable`、`interval_unavailable` | 在只有每日汇总的日期上使用筛选、按推广活动细分或按小时取数。 |
| 401 | `unauthorized`、`invalid_api_key`、`invalid_share_token`、`share_password_required` | 读取非公开站点时没有凭据，或凭据无效。 |
| 403 | `revenue_hidden` | 这些凭据看不到收入。 |
| 404 | `site_not_found` | 站点不存在，或你的凭据无权读取。 |
| 429 | `rate_limited` | 请求过多；`Retry-After` 说明何时可以重试。 |
| 503 | `unavailable` | 统计暂时不可用或正忙；如果带有 `Retry-After`，它说明何时可以重试。 |
| 504 | `query_timeout` | 查询超过 15 秒；请缩短时段或去掉筛选。 |

未知参数会被拒绝而不是忽略，这样拼错的筛选条件不会悄悄返回未筛选的数字。

## 速率限制

| 项目 | 限额 |
| --- | --- |
| 每个 API 密钥的请求 | 任意 10 秒内 60 次、每小时 600 次，与 MCP 服务共用 |
| 每个客户端地址的请求 | 每分钟 600 次，不论有无凭据 |
| 每个客户端地址带 `search` 的细分查询 | 每分钟 60 次，另外计算 |
| 对同一个公开仪表盘或其分享链接的查询 | 同时最多 4 个，另有几个排队；再多返回 `429` 并带 `Retry-After` |
| 分享链接的密码尝试 | 每个地址 10 分钟内 10 次，每个链接每小时 100 次 |
| 行数 | 细分和收入每次最多 1000 行，AI 读者最多 500 行 |
