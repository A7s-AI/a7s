---
title: MCP 服务与 Ask AI
description: 让 Agent 查询和看板一致的报表。保留日期和筛选条件，找到增长机会，并在改动后检查结果。
---

在看板上选好日期和来源，点击 **问 AI**，就能把这份报表交给 Agent。比如，筛选来自 ChatGPT 的访客，让 Agent 对比注册前后的流失情况。改动上线后，保留相同的来源和目标，用相同长度的时间窗口复查。

- **MCP** 适合反复查询。连接 `https://a7s.ai/mcp`，选择工作区并授权。
- **问 AI** 可以导出当前视图的 Markdown 简报。公开演示站提供分析示例和可复制的上下文，成员看板还可使用内置 Copilot。

![问 AI 的分析选项与数据导出](./media/ask-ai-dialog-zh.png)

两者返回的数据与网页看板及 [HTTP API](/zh/docs/api) 完全同源。API 密钥默认只有 `stats:read`。OAuth 同意页面分别显示写入与积分消耗的授权选项。

MCP 服务地址：

```
https://a7s.ai/mcp
```

已通过 [Glama MCP Connectors 目录](https://glama.ai/mcp/connectors/ai.a7s/a7s) 官方认领与健康监测：

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

[流量质量](/zh/docs/traffic-quality) · `get_breakdown` + `dimension: "quality"` · `get_top_stats` + `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`

## 验证一次产品改动

1. 在[公开演示](/zh/share/demo)中选择最近 7 天，再在来源里点击 ChatGPT。
2. 点「问 AI」，选择「转化与目标诊断」，查看示例并复制给 Agent。演示使用模拟数据，不需要你的工作区密钥。
3. 在自己的站点记录注册事件，选定一个入口页。请 Agent 列出值得测试的改动和衡量指标，由你确认再上线。
4. 记录上线日期。按同一来源、同一页面和目标复查转化率，并核对样本量。前后对比只能提示变化，若要验证因果关系，可另做随机对照实验。

## 连接 MCP

绝大多数支持远程 MCP 的客户端只需填这个地址。添加后会自动打开 A7s 授权页：登录、选择允许读取的工作区、点**允许**即可。

### claude.ai 与 Claude Desktop

进入 **Settings → Connectors → Add custom connector**，名称填 **A7s**，地址填 `https://a7s.ai/mcp`，完成 OAuth 授权后即可在对话中直接调用已授权工具。

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

随后在 Claude Code 里执行 `/mcp`，选中 `a7s` 登录授权即可。

### Codex

```sh
codex mcp add a7s --url https://a7s.ai/mcp
```

Codex 会在浏览器里打开登录页。如果没有打开，再运行 `codex mcp login a7s`。

### ChatGPT

在 **Settings → Apps & Connectors**（开启开发者模式）中新增 OAuth 连接器，地址填 `https://a7s.ai/mcp`。

### Antigravity

在 MCP 设置中打开 `mcp_config.json`，将 a7s 加入已有的 `mcpServers`，保留其他服务。[Antigravity 配置说明](https://antigravity.google/docs/ide/mcp)

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

保存后还要登录一次，否则一直连不上。在 Antigravity 应用里打开 **Plugins → Installed**，在 MCP Servers 下点 `a7s` 旁边的 **Authenticate**；用命令行版的，运行 `/mcp` 再选 `a7s`。然后在浏览器里点同意；如果页面给了一串代码，把它粘贴回 Antigravity。

### VS Code

写入 `.vscode/mcp.json`：

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

### 其他客户端（OpenClaw、自定义 Agent）

任何支持 Streamable HTTP 传输协议的 MCP 客户端均可通过 OAuth 2.1 或 [API 密钥](#使用-api-密钥) 接入。

## Ask AI（免配置数据包 + 一键内嵌只读密钥）

如果你只想把完整看板上下文直接丢给网页版 Claude / ChatGPT / Gemini，或者给编程 Agent 一份现成诊断包：

1. 在站点看板右上角点击 **Ask AI**（或按 `⌘K` 打开命令面板选择 Ask AI）。
2. 可直接在 **Copilot** 标签里提问，或切到 **导出数据包** 选择 4 套分析预设之一：**异常与增长诊断**、**GEO 与 AI 可见度**、**转化与目标诊断**、**老板周报总结**。
3. *（可选，仅登录成员可见）* 点击 **一键生成只读密钥**（或粘贴已有 `a7s_…` 密钥），把只读 `stats:read` 密钥直接写入导出的 `curl` 自主深挖手册。密钥仅保留在浏览器当前内存中，随时可在 **设置 → API 密钥** 吊销。
4. 点击 **复制完整 AI 数据包**（最多含 **19 个 Markdown 模块**：任务指令、站点上下文、KPI 与环比+会话质量、时间序列峰谷、渠道/来源/UTM/页面/入口页/退出页/国家/设备/浏览器/系统 10 张细分表、目标转化率 CR%、AI 爬虫、GSC、Cloudflare 与自主钻取 API/MCP 手册）或 **下载 `.md`**。

复制或下载静态 Ask AI 数据包**不消耗**工作区的月度 MCP/API 查询额度。

## 授权范围与用量

| 授权范围 | 可见范围与行为 |
| --- | --- |
| `stats:read` | 可见 20 个核心工具，读取获准的流量、会话、漏斗、安装状态、收入、GSC、Cloudflare 和标注。适用的查询计入每月 MCP/API 查询额度。 |
| `site:write` | 增加免费写入，可创建标注和漏斗、更新上下文和关键词、保存报告、运行 AEO 抓取及提交 IndexNow。具有添加站点权限的 OAuth 成员还可调用 `create_site`。 |
| `intelligence:spend` | 增加 9 个计量工具。执行前核对预估和每日 MCP 积分上限并获得同意。预估和实际扣减分开显示。 |

任一附加权限开放 7 个 Growth 读取工具（含估价）及可零积分同步钱包的 `get_credit_balance`。完整 API 密钥可见 45 个工具，取得两个附加权限且角色允许的 OAuth 成员最多可见 46 个。

OAuth 在工作区角色允许且客户端请求写入时预选写入，付费默认关闭。符合条件的客户端同时请求 `site:write` 和 `intelligence:spend` 时，开启付费会同时选中写入，付费开启期间不能单独关闭写入。客户端只请求其中一项时，只能获得所请求的那一项。没有站点写权限的角色不能取得这两项。API 密钥默认只有 `stats:read`，两项附加权限可分别开启。站点权限、集成和套餐限制仍适用。任何写入均应先征得用户同意。月度查询额度和 A7s 积分分开计算。

为 `explore_ai_prompt` 预估费用时，调用 `estimate_action_credits`，将 `action` 设为 `prompt_explorer_chatgpt`，`quantity` 填单次比较中不同引擎的数量（1–4）。 这个报价是费用上限。每个不同的模型只有返回可用答案或有效的公共 HTTP(S) 引用才计费。重发同一次请求时复用同一个 `idempotency_key` UUID。部分成功后启动新的对比时，请仅选择失败的模型。空白输出和不可用链接不计费。指向有效公开 HTTP(S) 地址的 Markdown 数字引用可以计为可用结果。以相同参数主动发起新比较时，仍会按可用结果重新计费。

`save_report` 保存的报告默认私有，在控制台另行共享。HTML 经 JSON 编码且含引号和转义时最多 245,760 UTF-8 字节，完整 MCP 请求最多 256 KiB。

`run_page_lighthouse` 接收公开 HTTP(S) `url` 与 `strategy`（`mobile` 或 `desktop`，默认 `mobile`），返回四项评分、Core Web Vitals（LCP、FCP、CLS、TBT、Speed Index）及失败审计详情；每次新检测消耗 **4 积分**，同一工作区 24 小时内命中热缓存消耗 **0 积分**，检测失败或超时不扣积分。仪表盘完整流程与 Copy Fix Prompt 见 [SEO 与 AI 增长智能](/zh/docs/seo-and-ai)。

如果自定义 OAuth 2.1 客户端显式传递 `resource` 参数，目标资源须绑定为 `https://a7s.ai/mcp`。

可随时在 **设置 → 已连接的应用** 撤销 OAuth 客户端，或在 **设置 → API 密钥** 调整密钥权限与每日积分防线。

### 使用 API 密钥

不支持 OAuth 的客户端或自建脚本可在 **设置 → API 密钥** 创建密钥，通过 `Authorization: Bearer a7s_…` 传入：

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

## 全部 46 个 MCP 工具

### 网站流量、工作区总览、AI 爬虫与支付收入（9 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `list_sites` | 当前工作区可读站点清单、ID、域名与时区（不消耗月度查询额度）。 通过工作区 OAuth 或 API 密钥访问时，还会返回可读站点的公开标识 `siteKey` 和 `cookieless` 设置。分享链接不提供这两个字段。 |
| `get_workspace_overview` | 工作区多站汇总，一次调用对比全部有权限站点的访客、浏览量、AI 访问、AI 引荐真人与收入。 |
| `get_top_stats` | 独立访客、页面浏览、AI 访问、AI 占比、AI 引荐真人与净收入，支持 `previous` / `dow`（同星期）/ `yoy` 对比。 |
| `get_session_stats` | 会话次数（Visits）、单次浏览页数、跳出率、平均停留时长、自定义互动事件、平均滚动深度与有效页面停留时长。 |
| `get_timeseries` | 按 `hour` / `day` / `week` / `month` 返回真人与 AI 并列时间序列。 |
| `get_breakdown` | 各维度明细（来源、渠道、UTM 五维、页面、出入口页、国家/省/市、设备/浏览器/系统版本、AI 爬虫、自定义事件与属性）及近 30 分钟实时明细。 |
| `get_ai_readers` | AI 爬虫（`ai_crawler`）、实时检索（`ai_fetch`）、浏览器代理（`ai_agent`）与其他机器人，含去重页面数与最后抓取时间。 |
| `get_realtime` | 最近 5 分钟在线真人与 AI，以及近 30 分钟逐分钟曲线。 |
| `get_revenue` | 按首次触达来源、渠道、落地页或国家拆分的真实净收入、新购、续费与退款。 |

### Google Search Console 与 4 大 SEO 机会雷达（4 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `get_search_console_summary` | 自然搜索点击、展示、CTR、平均排名、Google 匿名长尾词占比及环比变化。 |
| `get_search_queries` | 热门搜索词明细，支持按落地页或关键词筛选，按点击/展示/CTR/排名排序。 |
| `get_search_pages` | 搜索落地页直接关联 A7s 真人访客、浏览量、AI 爬虫读取量与真实收入。 |
| `get_seo_opportunities` | 全部 4 大自动化 SEO 机会雷达：**近前 3 潜力词（Striking Distance）**、**AI Overview 掉点预警**、**内容衰减（Content Decay）** 与 **关键词内耗（Cannibalization）**。 |

### Cloudflare 边缘流量与 AI 爬虫永久归档（3 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `get_cloudflare_summary` | 永久归档的边缘请求、缓存命中率、带宽、安全威胁、2xx/3xx/4xx/5xx 状态码拆分与 AI 爬虫总量。 |
| `get_cloudflare_ai_crawlers` | 不跑 JS 的边缘 AI 爬虫与机器人（GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot、Bytespider 等）明细与状态码健康度。 |
| `get_cloudflare_edge_paths` | 热门 AI 抓取路径及 `4xx`/`5xx` 报错路径，并自动与 GSC 自然搜索点击交叉比对，立刻揪出失血坏链。 |

### 时间线标注（2 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `list_annotations` | 查询站点在指定时间范围内的发布、改版或故障时间线标注。 |
| `create_annotation` | 在站点数据曲线上新增一条版本上线、投放活动或事故标注（需 `site:write`）。 |

### 站点接入与漏斗（5 个工具）

供接入 A7s 的编程 Agent 使用（[接入手册](/zh/docs/install-with-an-agent)会带它逐个调用）。除 `get_funnel_report` 外，都不计入每月查询额度。

| 工具 | 作用 |
| --- | --- |
| `create_site` | 往工作区添加一个网站，返回站点 key 和脚本标签；同一个域名再调用会返回已有站点。需要有权添加站点的人通过 OAuth 授权并开启 `site:write`。域名策略可能查询公共 DNS，建站不会验证所有权。请只添加自己控制的域名。绝不返回服务端密钥。 |
| `get_install_status` | 是否已收到事件：第一条和最近一条事件的时间，以及近 24 小时的事件数。 |
| `list_funnels` | 站点已保存的漏斗，包括步骤和时间窗口。 |
| `create_funnel` | 保存一个由 2–8 个页面或事件步骤组成的漏斗（`site:write`）；同名漏斗会直接返回，不会重复创建。 |
| `get_funnel_report` | 指定时间段内每一步到达的访客数，以及在哪一步流失。 |

### SEO & AI 增长智能（23 个工具）

AEO 抓取和 IndexNow 是零积分写入。在线 SEO 研究、AI 可见度、Lighthouse 和排名检查需要计量授权。

| 工具 | 返回内容 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | 读取并同步工作区钱包，或在执行计量工具前估算积分成本。 |
| `get_site_context` / `update_site_context` | 读取或更新站点上下文记忆（业务定位、目标受众、核心指标与品牌语气）。 |
| `get_aeo_audit` / `run_aeo_audit` | 读取缓存或发起全新的 AEO / GEO 就绪度审计（`robots.txt`、`llms.txt`、结构化数据与抓取性）。 |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | 监测与探索品牌在 ChatGPT、Perplexity、Gemini 与 Google AI Overviews 中的提及与引用份额。 |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | 管理目标词排名追踪队列，持续监测并按需即时刷新 Google 自然搜索排名变化。 |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 管理关键词库并实时抓取 Google SERP 排名及 AI Overview 引用情况。 |
| `research_keywords` / `enrich_keywords_metrics` | 拓展长尾关键词并补齐搜索量、CPC 与关键词难度（KD）指标。 |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | 剖析竞品自然流量、外链画像与页面实时 Lighthouse 评分、Core Web Vitals 及失败审计项（每次 4 积分；24h 工作区缓存 0 积分；失败不扣费）。 |
| `submit_indexnow_urls` | 向参与的搜索引擎发送完整网址和密钥信息。A7s 可能创建站点密钥，HTTP 202 表示密钥待验证。 |
| `list_reports` / `save_report` | 列出或保存沙箱 HTML 增长智能报告，分享需在控制台另行设置。 |

访客控制的路径、来源、搜索词和爬虫名是不可信数据。文字摘要会引用和截短这些值，结构化结果可能包含完整值。

## 给 AI Agent 的快速调用顺序

Agent 连上 A7s MCP 执行巡检时，推荐按这个顺序调工具：

先调 `list_sites`。域名匹配时将 `siteKey` 用作 `data-site`，若 `cookieless` 为真还要添加 `data-cookieless`。只有新站点才调用 `create_site`，需要 OAuth、`site:write` 和建站权限。可写 API 密钥能建漏斗，不能建站。工具不可用时改用控制台。部署后用 `get_install_status` 检查数据，只创建用户已确认的漏斗。

1. 先调 `list_sites`（免费不扣月度配额）拿 `siteId`、域名和时区；
2. 用 `get_top_stats` 查看大盘，给 `get_session_stats` 传 `compare: "dow"` 对比同星期，再按需调用 `get_breakdown` 或 `get_revenue`；
3. 做 SEO / GEO 排障时，组合调用 `get_seo_opportunities` + `get_cloudflare_edge_paths`（`error_4xx`）+ `get_ai_readers`；
4. 任何写入先征得用户同意。调用计量工具前核对可用的预估和工作区余额，确认费用。

## 常用提问示例

- *“按同星期对比（`dow`）看看本周流量和收入变化，对比 ChatGPT 和 Google 哪个渠道真实转化率更高。”*
- *“调用 `get_seo_opportunities` 和 `get_cloudflare_edge_paths`（`error_4xx`），找出正在流失 Google 自然点击的 404 页面和被 AI Overview 抢走点击的页面，直接帮我改代码修复。”*
- *“哪些带来真实收入的高价值页面，GPTBot 和 ClaudeBot 几乎还没抓过？”*

## 配额与限流

- **突发/小时保护**：每个 API 密钥或 OAuth 授权每 10 秒最多 60 次、每小时最多 600 次，单次超时 15 秒。
- **工作区月度额度**：MCP 调用（`list_sites` 和除 `get_funnel_report` 外的接入工具除外）与 HTTP API 共享额度——免费版 100 次/月、Indie 1,000 次/月、Pro 10,000–500,000 次/月（详见 [套餐与限额](/zh/docs/plans-and-limits)）。
