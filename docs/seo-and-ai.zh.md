---
title: SEO 与 AI 增长智能
description: 检查 AI 爬虫可读性、运行异步实时 Lighthouse 性能审计（含 Core Web Vitals 与一键 Copy Fix Prompt），并免登录体验只读演示站。
---

在 **A7s Analytics** 中，每个站点顶栏都提供两种工作模式：**数据看板（Analytics）**用于查看实时流量、访客路径、漏斗与收入归因；**SEO & AI** 用于技术可读性体检、搜索排名追踪、AI 可见度监控与页面测速。

如果想在注册前先完整体验，可直接打开面向 `demo.a7s.ai` 的免登录只读 [SEO & AI 演示站](/zh/share/demo/seo-ai)。

## SEO & AI 六大模块

点击站点顶栏的 **SEO & AI** 模式切换器，或展开右侧下拉菜单即可直达任意模块。A7s 会为每个站点记住你上次访问的子页面。

| 模块 | 路径 | 核心能力 |
| --- | --- | --- |
| **AI 可见度（AI Visibility）** | `.../ai-visibility` | 追踪品牌提及率、引用占比与主流 AI 引擎表现。 |
| **关键词与 SEO（Keywords & SEO）** | `.../seo` | 关键词拓展、实时 SERP 检查、竞品快照与外链画像。 |
| **排名追踪（Rank Tracking）** | `.../rank-tracking` | Google 搜索排名与 AI Overview 持续监控。 |
| **AEO 与测速（AEO & Speed）** | `.../audit` | AI 爬虫权限（`robots.txt`）、`/llms.txt`、JSON-LD、**实时 Lighthouse** 与 Core Web Vitals、IndexNow 提交。 |
| **报告与记忆库（Reports & Memory）** | `.../reports` | 持久化站点背景记忆与可分享的 HTML 增长报告。 |
| **Copilot** | `.../chat` | 全屏 AI 增长助手，联动站内统计、Search Console、Cloudflare 与 SEO 工具。 |

## 快捷导航与直达入口

你可以通过以下方式快速进入 **AEO & Speed** 或 **实时 Lighthouse**：

- **顶栏模式切换与下拉菜单**：点击 **SEO & AI** 回到上次打开的子页，或展开菜单直达六大模块与置顶高亮的 **实时 Lighthouse 审计** 快捷项（`.../audit#lighthouse`）。
- **命令面板（`⌘K`）**：输入 `lighthouse`、`测速`、`性能`、`aeo`、`体检`、`排名` 或 `可见度` 即可一键跳转。
- **AEO & Speed 页内锚点**：支持通过 `#ai-bots`（AI 爬虫）、`#lighthouse`（实时 Lighthouse）、`#findings`（体检发现）与 `#indexnow`（IndexNow 与 GSC）直达对应区块。
- **场景内联动入口**：在 **站点列表**、等待首条数据页面（**同时运行 AEO 与 Lighthouse 体检**）、**AI 流量** 面板、**Cloudflare** 面板以及 **Copilot** 的 Lighthouse 产物卡片中均有直达链接。

## 实时 Lighthouse 异步审计

进入 **AEO & Speed → 实时 Lighthouse**（`#lighthouse`），可按 **移动端（Mobile）** 或 **桌面端（Desktop）** 策略审计站点上的任意公开页面。

### 异步后台执行与结果持久化

- **后台轮询不中断**：点击运行后任务立即在后台异步执行，前端每 2.5 秒轮询一次（客户端最长轮询约 2.5 分钟，上游为慢页面预留最长 130 秒）。切换标签页或浏览其他页面不会取消进行中的审计。
- **按站点持久化保存**：检测结果会持久化保存在当前站点下，刷新页面或稍后返回时可直接查看最近一次移动端 / 桌面端评分、Core Web Vitals、问题清单与检测时间，无需重复消耗积分。

### 积分、24 小时热缓存与权限边界

- **免费基础体检**：常规 AEO 抓取（`robots.txt`、`/llms.txt`、结构化数据、技术规范检查）与 IndexNow URL 提交均消耗 **0 积分**。
- **实时 Lighthouse 计费**：发起一次新的实时 Lighthouse 检测消耗 **4 积分**。
- **24 小时热缓存免费复用**：同一工作区在 **24 小时**内重复检测同一 URL 与策略会命中热缓存，消耗 **0 积分**。
- **失败与超时不扣费**：如果目标页面加载超时、拦截自动化检测，或上游审计服务暂时繁忙/不可用，系统会明确提示且**不扣除任何积分**。
- **只读成员权限**：工作区只读成员（Viewer）可以浏览已保存结果、查看问题详情并复制修复提示词，但无法发起消耗积分的实时检测或修改追踪配置。各套餐每月 Growth Intelligence 积分额度见 [套餐与限额](/zh/docs/plans-and-limits)。

## Core Web Vitals 条带与可操作问题列表

每次完整实时 Lighthouse 审计都会呈现：

- **四项维度评分**：性能（Perf）、无障碍（A11y）、最佳实践（BP）与 SEO（0–100）。
- **Core Web Vitals 指标条带**：按 **良好（Good）**、**需改进（Needs improvement）**、**较差（Poor）** 展示 5 项核心体验指标：
  - **LCP**（最大内容绘制）：良好 `<= 2.5s`，需改进 `<= 4.0s`
  - **FCP**（首次内容绘制）：良好 `<= 1.8s`，需改进 `<= 3.0s`
  - **CLS**（累积布局偏移）：良好 `<= 0.10`，需改进 `<= 0.25`
  - **TBT**（总阻塞时间）：良好 `<= 200 ms`，需改进 `<= 600 ms`
  - **Speed Index**（速度指数）：良好 `<= 3.4s`，需改进 `<= 5.8s`
- **分级问题列表**：按 **严重（Critical）** 与 **警告（Warning）** 排序列出失败审计项，附带估算可节省耗时（ms/s）、可节省体积（KB/MB）及具体受影响资源证据。

## Copy Fix Prompt 闭环修复工作流

将 Lighthouse 体检问题直接交给编程 Agent 落地修复：

1. 在 **AEO & Speed** 中运行或打开一份已保存的 **实时 Lighthouse** 审计结果。
2. 点击 **Copy Fix Prompt** 一键复制包含整页优先级问题的结构化修复提示词，或点击 **预览（Preview）** 核对内容，也可以针对单条问题单独复制修复提示词。
3. 直接粘贴到 **Claude Code**、**Codex** 或 **Cursor** 中，让 Agent 在代码库中定位根因并做最小化修复。
4. 发布上线后，等待缓存过期（或测试其他路由）重新检测，验证评分与 Core Web Vitals 改善效果。

你也可以让编程 Agent 直接通过 [MCP 服务](/zh/docs/mcp) 调用 `run_page_lighthouse`（需要 `intelligence:spend` 权限，每次 4 积分，同工作区 24 小时热缓存命中为 0 积分）。

## 免登录官方只读演示

官方公开演示站（`/zh/share/demo`）已内置免登录只读 **SEO & AI 展示页** [https://a7s.ai/zh/share/demo/seo-ai](/zh/share/demo/seo-ai)：

- 可通过 `?tab=ai-visibility`、`?tab=seo`、`?tab=rank-tracking`、`?tab=audit`、`?tab=reports` 或 `?tab=chat` 直达六个模块（`audit` 页签同样支持 `#lighthouse` 锚点）。
- 基于 `demo.a7s.ai` 模拟数据，访客无需登录即可自由浏览、切换标签并复制 Lighthouse 修复提示词；点击“运行实时检查”“追踪关键词”“保存记忆”或“发送给 AI”等实操按钮时会引导登录并连接你自己的站点。
- 该展示页仅对官方 `/share/demo` 开放——客户公开看板与分享链接不会暴露 SEO & AI 模块，且 `/share/demo/seo-ai` 禁止 `?embed=true` iframe 嵌入。

## 相关文档

- [数据集成](/zh/docs/integrations)：连接 Google Search Console 与 Cloudflare，将自然搜索与边缘爬虫数据接入 SEO & AI。
- [MCP 与问 AI](/zh/docs/mcp)：通过 AI Agent 调用 `get_aeo_audit`、`run_aeo_audit`、`run_page_lighthouse` 等全部 46 个原生工具。
- [套餐与限额](/zh/docs/plans-and-limits)：查看各套餐包含的月度 SEO & AI 积分额度。
