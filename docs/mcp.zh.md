---
title: MCP 服务与 Ask AI
description: 通过 36 个原生 MCP 工具或一键 Ask AI 数据包，让 Claude、ChatGPT、Cursor 与 Codex 直接读取你的流量、AI 爬虫、GSC SEO 雷达、Cloudflare 边缘、收款数据并调用 SEO & AI 增长智能工具。
---

A7s 为你的 AI 助手提供**两条原生接入通路**：

1. **原生 MCP 服务（`https://a7s.ai/mcp`）**：内置 **36 个实时工具**（16 个流量、GSC、Cloudflare 与标注工具 + 20 个 SEO & AI 增长智能工具），支持 OAuth 2.1 一键授权或工作区 API 密钥，适合 Claude Code、Cursor、Codex、VS Code、Claude Desktop 与 ChatGPT。
2. **Ask AI（免配置全量数据包）**：在任意站点看板点击 **Ask AI**，一键复制或下载包含 **17 个实时数据模块**的 Markdown 情报包（含 4 套分析预设），还可在弹窗内一键生成只读 `stats:read` API 密钥直接写入 9 端点 `curl` 手册，让普通对话 AI 也能自主继续深挖明细。

两者返回的数据与网页看板及 [HTTP API](/zh/docs/api) 完全同源，且**严格只读**，不会修改任何站点或账单设置。

MCP 服务地址：

```
https://a7s.ai/mcp
```

## 连接 MCP

绝大多数支持远程 MCP 的客户端只需填这个地址。添加后会自动打开 A7s 授权页：登录、选择允许读取的工作区、点**允许**即可。

### claude.ai 与 Claude Desktop

进入 **Settings → Connectors → Add custom connector**，名称填 **A7s**，地址填 `https://a7s.ai/mcp`，完成 OAuth 授权后即可在对话中调用全部 36 个工具。

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

随后在 Claude Code 里执行 `/mcp`，选中 `a7s` 登录授权即可。

### ChatGPT

在 **Settings → Apps & Connectors**（开启开发者模式）中新增 OAuth 连接器，地址填 `https://a7s.ai/mcp`。

### Cursor

写入 `~/.cursor/mcp.json`（全局）或 `.cursor/mcp.json`（单项目）：

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

### VS Code

写入 `.vscode/mcp.json`：

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

### 其他客户端

任何支持 Streamable HTTP 传输协议的 MCP 客户端均可通过 OAuth 2.1 或 [API 密钥](#使用-api-密钥) 接入。

## Ask AI（免配置数据包 + 一键内嵌只读密钥）

如果你只想把完整看板上下文直接丢给网页版 Claude / ChatGPT / Gemini，或者给编程 Agent 一份现成诊断包：

1. 在站点看板顶部点击 **Ask AI**（或按 `⌘K` 打开命令面板选择 Ask AI）。
2. 选择 4 套分析预设之一：**异常与增长诊断**、**GEO 与 AI 可见度**、**转化与目标诊断**、**老板周报总结**。
3. *（可选，仅登录成员可见）* 点击 **一键生成只读密钥**（或粘贴已有 `a7s_…` 密钥），把只读 `stats:read` 密钥直接写入导出的 `curl` 自主深挖手册。密钥仅保留在浏览器当前内存中，随时可在 **设置 → API 密钥** 吊销。
4. 点击 **复制完整 AI 数据包**（最多含 17 个 Markdown 表格：KPI 与环比、会话质量、时间序列峰谷、渠道/来源/UTM、热门/出入口页、国家、设备/浏览器/系统、目标转化率 CR%、AI 爬虫、GSC 与 Cloudflare 汇总）或 **下载 `.md`**。

复制或下载静态 Ask AI 数据包**不消耗**工作区的月度 MCP/API 查询额度。

## 授权与安全

- 每次 OAuth 授权仅作用于你选定的单个**工作区**，权限固定为只读（`stats:read`）。
- 可随时在 **设置 → 已连接的应用** 查看每个客户端的最后调用时间并一键吊销。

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

## 全部 36 个 MCP 工具

### 网站流量、AI 爬虫与支付收入

| 工具 | 返回内容 |
| --- | --- |
| `list_sites` | 当前工作区可读站点清单、ID、域名与时区（不消耗月度查询额度）。 |
| `get_top_stats` | 独立访客、页面浏览、AI 访问、AI 占比、AI 引荐真人与净收入，支持 `previous` / `dow`（同星期）/ `yoy` 对比。 |
| `get_timeseries` | 按 `hour` / `day` / `week` / `month` 返回真人与 AI 并列时间序列。 |
| `get_breakdown` | 全部 21 个维度明细（来源、渠道、UTM 五维、页面、出入口页、国家/省/市、设备/浏览器/系统版本、AI 爬虫、自定义事件与属性）及近 30 分钟实时明细。 |
| `get_ai_readers` | AI 爬虫（`ai_crawler`）、实时检索（`ai_fetch`）、浏览器代理（`ai_agent`）与其他机器人，含去重页面数与最后抓取时间。 |
| `get_realtime` | 最近 5 分钟在线真人与 AI，以及近 30 分钟逐分钟曲线。 |
| `get_revenue` | 按首次触达来源、渠道、落地页或国家拆分的真实净收入、新购、续费与退款。 |

### Google Search Console 与 4 大 SEO 机会雷达

| 工具 | 返回内容 |
| --- | --- |
| `get_search_console_summary` | 自然搜索点击、展示、CTR、平均排名、Google 匿名长尾词占比及环比变化。 |
| `get_search_queries` | 热门搜索词明细，支持按落地页或关键词筛选，按点击/展示/CTR/排名排序。 |
| `get_search_pages` | 搜索落地页直接关联 A7s 真人访客、浏览量、AI 爬虫读取量与真实收入。 |
| `get_seo_opportunities` | 全部 4 大自动化 SEO 机会雷达：**近前 3 潜力词（Striking Distance）**、**AI Overview 掉点预警**、**内容衰减（Content Decay）** 与 **关键词内耗（Cannibalization）**。 |

### Cloudflare 边缘流量与 AI 爬虫永久归档

| 工具 | 返回内容 |
| --- | --- |
| `get_cloudflare_summary` | 永久归档的边缘请求、缓存命中率、带宽、安全威胁、2xx/3xx/4xx/5xx 状态码拆分与 AI 爬虫总量。 |
| `get_cloudflare_ai_crawlers` | 不跑 JS 的边缘 AI 爬虫与机器人（GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot、Bytespider 等）明细与状态码健康度。 |
| `get_cloudflare_edge_paths` | 热门 AI 抓取路径及 `4xx`/`5xx` 报错路径，并自动与 GSC 自然搜索点击交叉比对，立刻揪出失血坏链。 |

### 时间线标注

| 工具 | 返回内容 |
| --- | --- |
| `list_annotations` | 查询站点在指定时间范围内的发布、改版或故障时间线标注。 |
| `create_annotation` | 在站点数据曲线上新增一条版本上线、投放活动或事故标注。 |

### SEO & AI 增长智能（20 个工具）

只读类工具消耗 `0` 积分；付费词研、SERP、AI 可见度与审计工具仅在显式调用时消耗 A7s 积分，并严格受工作区 MCP 积分防线约束。

| 工具 | 返回内容 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | 查询工作区剩余 SEO & AI 积分，并在执行前预估操作积分成本。 |
| `get_site_context` / `update_site_context` | 读取或更新站点上下文记忆（业务定位、目标受众、核心指标与品牌语气）。 |
| `get_aeo_audit` / `run_aeo_audit` | 读取缓存或发起全新的 AEO / GEO 就绪度审计（`robots.txt`、`llms.txt`、结构化数据与抓取性）。 |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | 监测与探索品牌在 ChatGPT、Perplexity、Gemini 与 Google AI Overviews 中的提及与引用份额。 |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 管理追踪关键词并实时抓取 Google SERP 排名及 AI Overview 引用情况。 |
| `research_keywords` / `enrich_keywords_metrics` | 拓展长尾关键词并补齐搜索量、CPC 与关键词难度（KD）指标。 |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | 剖析竞品自然流量、外链画像与页面实时 Lighthouse 性能评分。 |
| `submit_indexnow_urls` | 向支持 IndexNow 的搜索引擎（Bing、Yandex 等）主动推送更新 URL。 |
| `list_reports` / `save_report` | 列出或保存可公开分享的沙箱 HTML 增长智能报告。 |

所有来自访客的不可信字符串（路径、来源、搜索词、爬虫名）在返回给模型前均做引号隔离、长度截断与防提示词注入封装。

## 常用提问示例

- *“按同星期对比（`dow`）看看本周流量和收入变化，对比 ChatGPT 和 Google 哪个渠道真实转化率更高。”*
- *“调用 `get_seo_opportunities` 和 `get_cloudflare_edge_paths`（`error_4xx`），找出正在流失 Google 自然点击的 404 页面和被 AI Overview 抢走点击的页面，直接帮我改代码修复。”*
- *“哪些带来真实收入的高价值页面，GPTBot 和 ClaudeBot 几乎还没抓过？”*

## 配额与限流

- **突发/小时保护**：每个 API 密钥或 OAuth 授权每 10 秒最多 60 次、每小时最多 600 次，单次超时 15 秒。
- **工作区月度额度**：MCP 调用（`list_sites` 除外）与 HTTP API 共享额度——免费版 100 次/月、Indie 1,000 次/月、Pro 10,000–250,000+ 次/月（详见 [套餐与限额](/zh/docs/plans-and-limits)）。
