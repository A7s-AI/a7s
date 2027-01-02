---
title: 支持 Claude Code、Codex 和 Cursor 的网站统计 MCP 服务
navTitle: MCP 服务
description: A7s 官方远程网站统计 MCP 服务。在 Claude Code、Codex、Cursor 或 ChatGPT 中直接查询流量、AI 爬虫、支付收入、转化漏斗与 Google Search Console 数据。
---

A7s 官方远程 MCP 服务让 Claude Code、Codex、Grok Build（原 Cursor）、ChatGPT 等 AI 工具直接查询你的网站统计数据：真人与 AI 爬虫流量、按来源归因的收入、转化漏斗与 Google Search Console 数据。通过 `https://a7s.ai/mcp` 使用 OAuth 或 API 密钥即可连接，无需在本地运行服务。

MCP 服务地址：

```text
https://a7s.ai/mcp
```

## 连接 MCP

绝大多数支持远程 MCP 的客户端只需填写这个地址。添加后会自动打开 A7s 授权页：登录、选择要授权的工作区，再点击**允许（Allow）**即可（详见 [授权范围与用量](#授权范围与用量)）。

### 还没有 A7s 账号或网站？

- **登录时直接免费建号**：第一次接入会跳转到 A7s 登录页（`/auth/login`），用 Google 或邮箱验证码登录即可自动免费创建账号，完成后会自动回到 OAuth 授权同意页，选择工作区后点击**允许（Allow）**。
- **在对话里直接加站并安装**：连好后直接对 AI 说*“帮我把网站加进 A7s 并装好”*。当 OAuth 授予 `site:write` 且工作区角色有建站权限时，AI 会调用 `create_site` 添加站点，按 `https://a7s.ai/agent.md` 安装追踪脚本，并在你部署后用 `get_install_status` 确认线上事件是否到达。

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

### Orca

在 Orca 里添加并登录一次，这台电脑或远程 Orca 服务器上的全部 Agent 就能共用这个连接（详见 [Orca MCP 官方文档](https://www.orca.dev/docs/agents/mcp-servers)）：

1. 打开 **Settings → MCP servers**，点击 **Add a server**，选择 **Custom server**。
2. 粘贴 `https://a7s.ai/mcp` 并点击 **Add**。
3. 在 Orca 中点击 **Sign in** 完成一次 OAuth 登录。

可用 `orca mcp list --json` 核查本机或配对主机上的 MCP 服务列表；如需让 Orca Bot 使用本机 MCP，可在 Bot 的 **Tools** 设置中开启 **Your MCP servers**。

也可以[在 Orca 中打开 A7s 增长助手（中文版）](https://share.orca.dev/bots/share/4bb81783633a41858c4f40d10f5092cb)。导入时确认允许助手使用 `a7s` 工具，在助手的工具设置中登录自己的 A7s 账号，再发送 `帮我看看网站`。数据足够时，助手会提出一件值得做的事，由你决定是否去做。周报和日检可按需分别开启。

### Grok Build（原 Cursor）

Cursor 已于 2026 年 11 月 30 日更名为 **Grok Build**（[更名公告](https://grok.com/news/cursor-is-now-grok-build)，[Grok Build MCP 文档](https://docs.grok.com/build/agents-window/mcp)）。Agents Window 会读取项目级 `.cursor/mcp.json` 或全局 `~/.cursor/mcp.json`，Grok Build 终端版（TUI）同样兼容读取 `.cursor/mcp.json`（也可使用 `grok mcp add`）：

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

连接时 Grok Build 会通过 OAuth 引导完成登录授权。

<div id="claudeai-与-claude-desktop"></div>

### Claude（claude.ai 与 Claude Desktop）

在 claude.ai 或 Claude Desktop 中，打开 **Settings → Connectors**，点击 **Add custom connector**，名称填 **A7s**，地址填 `https://a7s.ai/mcp`。完成 OAuth 授权后即可在对话中直接调用已授权工具。

### ChatGPT

在网页版 ChatGPT 中打开 [Plugins](https://chatgpt.com/plugins)，点击加号按钮，选择 **Add custom MCP server**。名称填 **A7s**，在 **Server URL** 中输入 `https://a7s.ai/mcp`，认证方式选 **OAuth**。查看风险提示后选择 **Create as a plugin** 并安装。在对话中输入 `@` 即可选择 A7s。详见 [OpenAI 自定义 MCP 服务器指南](https://developers.openai.com/api/docs/guides/custom-mcp-server)。

### Antigravity

在 MCP 设置中打开 `mcp_config.json`，将 `a7s` 加入已有的 `mcpServers`，保留其他服务（[Antigravity 配置说明](https://antigravity.google/docs/ide/mcp)）：

```json
{
  "mcpServers": {
    "a7s": { "serverUrl": "https://a7s.ai/mcp" }
  }
}
```

保存文件后还需完成一次登录授权才能建立连接。在 Antigravity 应用里打开 **Plugins → Installed**，在 MCP Servers 下点击 `a7s` 旁的 **Authenticate**；在 Antigravity CLI 中运行 `/mcp` 并选择 `a7s`。在浏览器中点击**允许（Allow）**；若页面显示验证码，将其粘贴回 Antigravity 即可。

### VS Code

在工作区根目录写入 `.mcp.json`（若要在所有工作区共用，则写入 `~/.copilot/mcp-config.json`）：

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

首次启动服务时，VS Code 会提示完成登录授权。旧版 `.vscode/mcp.json` 写法现已弃用，将于 2027 年 2 月移除，详见 [VS Code MCP 配置参考](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)。

### 其他客户端（OpenClaw、自定义 Agent）

任何支持 Streamable HTTP 传输协议的 MCP 客户端均可通过 OAuth 2.1 或 [API 密钥](#使用-api-密钥) 接入。

已在 [Glama MCP Connectors 目录](https://glama.ai/mcp/connectors/ai.a7s/a7s) 收录，由 A7s 官方维护：

[![A7s.ai (A7s Analytics) MCP connector](https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg)](https://glama.ai/mcp/connectors/ai.a7s/a7s)

## 授权范围与用量

MCP 与 [HTTP API](/zh/docs/api) 返回的数据与网页看板完全同源。API 密钥默认只有 `stats:read`，OAuth 授权同意页会分别展示写入与积分计费选项。

| 授权范围 | 可见范围与行为 |
| --- | --- |
| `stats:read` | 基础权限：可见 20 个核心工具，读取获准的流量、会话、漏斗、安装状态、收入、GSC、Cloudflare 和标注。适用的查询计入每月 MCP/API 查询额度。 |
| `site:write` | 增加零积分写入：可创建标注和漏斗、更新站点上下文与关键词、保存报告、运行 AEO 抓取及提交 IndexNow（其中 `create_annotation` 仍计入月度查询额度）。具有建站权限的 OAuth 成员还可调用 `create_site`。 |
| `intelligence:spend` | 增加 9 个计费工具。执行前请核对预估积分和每日 MCP 积分上限并征得用户同意；预估积分与实际扣减会分开显示。 |

任一附加权限都会开放 7 个增长智能读取工具（含积分估算）以及可零积分同步钱包的 `get_credit_balance`。开启全部附加权限的 API 密钥可见 45 个工具；同时获得两项附加权限且角色具备建站权限的 OAuth 成员最多可见 46 个工具。

在 OAuth 流程中，只要工作区角色允许且客户端请求写入权限，`site:write` 会默认勾选，而 `intelligence:spend` 默认关闭。当有资格的客户端同时请求 `site:write` 和 `intelligence:spend` 时，开启计费授权会自动勾选写入权限，且在计费授权开启期间无法单独取消写入。如果客户端只请求其中一项，也只会授予对应的那一项；没有站点写权限的角色无法获取这两项附加权限。API 密钥默认仅开启 `stats:read`，两项附加权限可独立开关。站点访问权限、第三方集成状态与套餐限制同样生效；请让 Agent 在任何写入前先征得你的同意。月度查询额度与 A7s 积分分属两套独立预算。

为 `explore_ai_prompt` 估算费用时，请调用 `estimate_action_credits`，传入 `action: "prompt_explorer_chatgpt"`，并将 `quantity` 设为单次对比中不同引擎（模型）的数量（1–4）。该报价是本次对比的费用上限，每个不同的引擎仅在返回可用回答或有效公开 HTTP(S) 引用时才会扣费。因网络问题重发同一次请求时，请复用同一个 `idempotency_key` UUID；若部分引擎成功后需要重试，只需重新选择失败的引擎。空白输出和不可用链接不计费；指向有效公开 HTTP(S) 地址的 Markdown 编号引用可视为有效结果。使用相同参数主动发起新一轮对比时，仍会按实际返回的可用结果计费。

通过 `save_report` 保存的报告默认私有，如需对外分享可在控制台单独开启。经 JSON 编码后的 HTML 字符串（含引号与转义字符）上限为 245,760 UTF-8 字节，完整 MCP 请求体上限为 256 KiB。

`run_page_lighthouse` 接收公开 HTTP(S) `url` 与 `strategy`（`mobile` 或 `desktop`，默认 `mobile`），返回 4 项评分、5 项实验室指标（LCP、FCP、CLS、TBT、Speed Index）及最多 15 条失败审计详情；每次检测消耗 **4 积分**（失败或 90 秒超时不扣费；24 小时内重复检测同一 URL 与 `strategy` 可能命中缓存而不扣费，但不保证命中）。仪表盘完整流程与 Copy Fix Prompt 见 [SEO 与 AI 增长智能](/zh/docs/seo-and-ai)。

如果自定义 OAuth 2.1 客户端显式传递 `resource` 参数，目标资源须绑定为 `https://a7s.ai/mcp`。

可随时在 **设置 → 已连接的应用** 撤销 OAuth 客户端，或在 **设置 → API 密钥** 调整密钥权限与每日积分上限。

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

在 Antigravity 的 `mcp_config.json` 中请使用 `"serverUrl"` 而不是 `"url"`。

## 全部 46 个 MCP 工具

### 网站流量、工作区总览、AI 爬虫与支付收入（9 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `list_sites` | 当前工作区可读站点清单、ID、域名与时区（不消耗月度查询额度）。通过工作区 OAuth 或 API 密钥访问时，还会返回可读站点的公开标识 `siteKey` 和 `cookieless` 设置；分享链接不提供这两个字段。 |
| `get_workspace_overview` | 工作区多站汇总，一次调用对比全部有权限站点的访客、浏览量、AI 访问、AI 引荐真人与收入。 |
| `get_top_stats` | 独立访客、页面浏览、AI 访问、AI 占比、AI 引荐真人与净收入，支持 `previous` / `dow`（同星期）/ `yoy` 对比。 |
| `get_session_stats` | 会话次数（Visits）、单次浏览页数、跳出率、平均停留时长、自定义互动事件、平均滚动深度与有效页面停留时长。 |
| `get_timeseries` | 按 `hour` / `day` / `week` / `month` 返回真人与 AI 并列时间序列。 |
| `get_breakdown` | 各维度明细（来源、渠道、UTM 五维、页面、出入口页、国家/省/市、设备/浏览器/系统版本、流量质量、AI 爬虫、自定义事件与属性）及近 30 分钟实时明细。 |
| `get_ai_readers` | AI 爬虫（`ai_crawler`）、实时检索（`ai_fetch`）、浏览器代理（`ai_agent`）与其他机器人，含去重页面数与最后抓取时间。 |
| `get_realtime` | 最近 5 分钟在线真人与 AI，以及近 30 分钟逐分钟曲线。 |
| `get_revenue` | 按首次触达来源、渠道、落地页或国家拆分的真实净收入、新购、续费与退款。 |

如需按输入质量筛选真人会话，请参见 [流量质量](/zh/docs/traffic-quality)：可通过 `get_breakdown`（`dimension: "quality"`）查看质量分布，或在 `get_top_stats` 中传入 `filters: [{"dimension":"quality","operator":"is","value":"trusted"}]`。

### Google Search Console 与 4 大 SEO 机会雷达（4 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `get_search_console_summary` | 自然搜索点击、展示、CTR、平均排名、Google 匿名长尾词占比及环比变化。 |
| `get_search_queries` | 热门搜索词明细，支持按落地页或关键词筛选，按点击/展示/CTR/排名排序。 |
| `get_search_pages` | 搜索落地页直接关联 A7s 真人访客、浏览量、AI 爬虫读取量与真实收入。 |
| `get_seo_opportunities` | 全部 4 大自动化 SEO 机会雷达：**低垂果实（第 4–20 名，Striking Distance）**、**疑似 AI 摘要截胡（AI Overview Risk）**、**内容衰减警报（Content Decay）** 与 **关键词蚕食（Cannibalization）**。 |

### Cloudflare 边缘流量与 AI 爬虫永久归档（3 个工具）

| 工具 | 返回内容 |
| --- | --- |
| `get_cloudflare_summary` | 永久归档的边缘请求、缓存命中率、带宽、安全威胁、2xx/3xx/4xx/5xx 状态码拆分与 AI 爬虫总量。 |
| `get_cloudflare_ai_crawlers` | 不跑 JS 的边缘 AI 爬虫与机器人（GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot、Bytespider 等）明细与状态码健康度。 |
| `get_cloudflare_edge_paths` | 热门 AI 抓取路径及 `4xx`/`5xx` 报错路径，自动与 GSC 自然搜索点击交叉比对，快速定位流失自然点击的失效链接。 |

### 时间线标注（2 个工具）

| 工具 | 作用 |
| --- | --- |
| `list_annotations` | 查询站点在指定时间范围内的发布、改版或故障时间线标注。 |
| `create_annotation` | 在站点数据曲线上新增一条版本上线、投放活动或事故标注（需 `site:write`，计入月度查询额度）。 |

### 站点接入与漏斗（5 个工具）

供接入 A7s 的编程 Agent 使用（[接入手册](/zh/docs/install-with-an-agent)会带它逐个调用）。除 `get_funnel_report` 外，都不计入每月查询额度。

| 工具 | 作用 |
| --- | --- |
| `create_site` | 往工作区添加一个网站，返回站点 key 和脚本标签；同一个域名再调用会返回已有站点。不要给这个标签加 `integrity` 属性：脚本会更新，加了之后浏览器会拒绝加载。需要有权添加站点的人通过 OAuth 授权并开启 `site:write`。域名策略可能查询公共 DNS，建站不会验证所有权。请只添加自己控制的域名。绝不返回服务端密钥。 |
| `get_install_status` | 是否已收到事件：第一条和最近一条事件的时间，以及近 24 小时的事件数。 |
| `list_funnels` | 站点已保存的漏斗，包括步骤和时间窗口。 |
| `create_funnel` | 保存一个由 2–8 个页面或事件步骤组成的漏斗（`site:write`）；如果存在同名漏斗，会直接返回已有漏斗，不会重复创建。 |
| `get_funnel_report` | 指定时间段内每一步到达的访客数，以及在哪一步流失。 |

### SEO & AI 增长智能（23 个工具）

AEO 抓取和 IndexNow 属于零积分写入；在线 SEO 研究、AI 可见度、Lighthouse 和排名检查需要计费授权。

| 工具 | 作用 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | 读取并同步工作区钱包，或在执行计费工具前估算积分成本。 |
| `get_site_context` / `update_site_context` | 读取或更新站点上下文记忆（业务定位、目标受众、核心指标与品牌语气）。 |
| `get_aeo_audit` / `run_aeo_audit` | 读取缓存或发起全新的 AEO / GEO 就绪度审计（`robots.txt`、`llms.txt`、结构化数据与抓取性）。 |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | 监测与探索品牌在 ChatGPT、Perplexity、Gemini 与 Google AI Overviews 中的提及与引用份额。 |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | 管理目标词排名追踪队列，持续监测并按需即时刷新 Google 自然搜索排名变化。 |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 管理关键词库并实时抓取 Google SERP 排名及 AI Overview 引用情况。 |
| `research_keywords` / `enrich_keywords_metrics` | 拓展长尾关键词并补齐搜索量、CPC 与关键词难度（KD）指标。 |
| `get_competitor_overview` | 剖析竞品域名的自然流量估算（ETV）、最多 50 个排名词与最多 15 个热门页面（**18 积分**；调用失败不扣费；24 小时内重复查询可能命中缓存而不扣费，但不保证命中）。 |
| `get_backlinks_profile` | 剖析域名的外链汇总与最多 25 个高权重来源域（**15 积分**；调用失败不扣费；24 小时内重复查询可能命中缓存而不扣费，但不保证命中）。 |
| `run_page_lighthouse` | 运行页面实时 Lighthouse 审计，返回 4 项评分、5 项实验室指标（LCP、FCP、CLS、TBT、Speed Index）及最多 15 条失败审计项（**4 积分**；失败或 90 秒超时不扣费；24 小时内重复检测同一 URL 与 `strategy` 可能命中缓存而不扣费，但不保证命中）。 |
| `submit_indexnow_urls` | 向参与的搜索引擎发送完整网址和密钥信息。A7s 可能会自动创建 IndexNow 密钥，HTTP 202 表示密钥待验证。 |
| `list_reports` / `save_report` | 列出或保存沙箱 HTML 增长智能报告，对外分享需在控制台另行开启。 |

日期按站点所在时区的本地自然日计算。来自访客的页面路径、来源、搜索词和爬虫名称属于不可信数据；文字摘要会将其加引号并截短超长内容，结构化结果中可能保留完整原始值。

## 给 AI Agent 的快速调用顺序

先调 `list_sites`。域名匹配时将 `siteKey` 用作 `data-site`，若 `cookieless` 为真还要添加 `data-cookieless`。只有新站点才调用 `create_site`，需要 OAuth、`site:write` 和建站权限。具备写入权限的 API 密钥可以创建漏斗，但不能添加站点。工具不可用时请改用控制台。部署后用 `get_install_status` 检查数据，只创建用户已确认的漏斗。

Agent 连上 A7s MCP 执行巡检时，推荐按这个顺序调工具：

1. 先调 `list_sites`（免费不扣月度配额）拿 `siteId`、域名和时区；
2. 用 `get_top_stats` 查看大盘，给 `get_session_stats` 传 `compare: "dow"` 对比同星期，再按需调用 `get_breakdown` 或 `get_revenue`；
3. 做 SEO / GEO 排障时，组合调用 `get_seo_opportunities` + `get_cloudflare_edge_paths`（`error_4xx`）+ `get_ai_readers`；
4. 任何写入先征得用户同意。调用计费工具前核对预估积分和工作区余额，确认费用后再执行。

## 常用提问示例

- *“按同星期对比（`dow`）看看本周流量和收入变化，对比 ChatGPT 和 Google 哪个渠道真实转化率更高。”*
- *“调用 `get_seo_opportunities` 和 `get_cloudflare_edge_paths`（`error_4xx`），找出正在流失 Google 自然点击的 404 页面和被 AI Overview 抢走点击的页面，帮我提出代码修复方案。”*
- *“哪些带来真实收入的高价值页面，GPTBot 和 ClaudeBot 几乎还没抓过？”*

## 配额与限流

- **突发/小时保护**：每个 API 密钥或 OAuth 授权每 10 秒最多 60 次、每小时最多 600 次，单次统计查询超时 15 秒，单次请求上限 256 KiB。
- **工作区月度额度**：MCP 调用（`list_sites`、`list_annotations`、`get_install_status`、`list_funnels`、`create_funnel`、`create_site` 以及全部 23 个增长智能工具除外）与 HTTP API 共享额度——免费版 100 次/月、Indie 1,000 次/月、Pro 10,000–500,000 次/月（详见 [套餐与限额](/zh/docs/plans-and-limits)）。

## Ask AI（免配置数据包 + 一键内嵌只读密钥）

如果你只想把完整看板上下文直接丢给网页版 Claude / ChatGPT / Gemini，或者给编程 Agent 一份现成诊断包：

![问 AI 的分析选项与数据导出](./media/ask-ai-dialog-zh.png)

1. 在站点看板右上角点击 **问 AI**（或按 `⌘K` 打开命令面板选择 *打开 Ask AI 与完整数据包*）。
2. 可直接在 **A7s AI 助手** 标签里提问，或切到 **导出 Agent 诊断包与 MCP 手册** 选择 4 套分析预设之一：**异常与增长诊断**、**GEO 与 AI 可见度**、**转化与目标诊断**、**老板周报总结**。
3. *（仅登录成员）* 如果你的角色具备创建 API 密钥权限，打开后 A7s 会自动附加工作区默认只读密钥（`stats:read`），并以明文写入导出的数据包，方便 AI 自行发起后续查询。拿到该数据包的任何人都可以读取当前工作区下全部站点的统计数据。复制或下载数据包分享给他人前，请先取消勾选 **在导出的 Markdown 中写入明文密钥**。如果改用自己粘贴的密钥，请使用仅具备 `stats:read` 权限的密钥。随时可在 **设置 → API 密钥** 吊销密钥。
4. 点击 **复制完整 AI 数据包**（最多含 **19 个 Markdown 模块**：任务指令、站点上下文、KPI 与环比+会话质量、时间序列峰谷、渠道/来源/UTM/页面/入口页/退出页/国家/设备/浏览器/系统 10 张细分表、目标转化率 CR%、AI 爬虫、GSC、Cloudflare 与自主钻取 API/MCP 手册）或 **下载 `.md`**。

复制或下载静态 Ask AI 数据包**不消耗**工作区的月度 MCP/API 查询额度。

## 验证一次产品改动

1. 在[公开演示](/zh/share/demo)中选择最近 7 天，再在来源里点击 ChatGPT。
2. 点击 **问 AI**，选择 **转化与目标诊断**，查看示例并复制给 Agent。演示使用模拟数据，不需要你的工作区密钥。
3. 在自己的站点记录注册事件，选定一个入口页。请 Agent 列出值得测试的改动和衡量指标，由你审核确认后再上线。
4. 记录上线日期。按同一来源、同一页面和目标复查转化率，并核对样本量。前后对比只能提示变化，若要验证因果关系，可另做随机对照实验。
