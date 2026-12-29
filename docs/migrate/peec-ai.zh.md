---
title: Peec AI
description: 分两阶段把网站统计从 Peec AI 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 从 Peec AI 升级到第一方真实 AI 统计

Peec AI 是在站外模拟发问的外部工具，没有第一方网站历史数据可导出。花 60 秒装上 A7s，立刻开始记录真实的 `GPTBot`/`OAI-SearchBot`/`ClaudeBot`/`PerplexityBot` 抓取日志（永久免费不计配额）、真实 AI 推荐访客与 Stripe/Creem/Waffo 成交金额。

## 2. Peec AI 与 A7s 能力对照

Peec AI 在你网站上没有任何统计代码。接入一行 A7s 脚本（并可选配服务端边缘上报捕全无头 AI 爬虫），即可把站外盲猜升级成第一方真实流量与美金归因。

| Peec AI | A7s |
| --- | --- |
| External synthetic prompt checks ($95–$495/mo) | A7s 1st-party AI crawler + referral + revenue dashboard ($0–$19/mo) |
| No real AI crawler access logs | 25+ AI bots tracked automatically (GPTBot, ClaudeBot, PerplexityBot — unbilled) |
| No real ChatGPT/Perplexity click & Stripe attribution | Native AI referrals → Stripe / Creem / Waffo revenue funnel |
| No developer coding-agent MCP | 46 native MCP tools for Claude Code, Antigravity & Codex |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Peec AI](/zh/vs/peec-ai)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/peec-ai.md
请分两阶段把本项目的统计从 Peec AI 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Peec AI。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Peec AI 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在每个页面的 `<head>` 中添加这两行 A7s 脚本，立刻开始记录真实人类访客、ChatGPT/Perplexity/Claude/Gemini 推荐流量与转化。
- 如果仓库包含服务端中间件或边缘代理（Next.js、Cloudflare Workers、TanStack Start、Express），参考 https://a7s.ai/zh/docs/server-side.md 建议补上轻量 AI 爬虫转发，100% 捕获不执行 JS 的 GPTBot 与 ClaudeBot。
- 暂不删除现有其他统计，汇报修改的文件与自检结果。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：确认 A7s 第一方 AI 爬虫、引流与美金成交数据稳定入库后，即可退订 $95–$495/月的 Peec AI 订阅。
```
