---
title: Otterly.AI
description: 分两阶段把网站统计从 Otterly.AI 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 从 Otterly.AI 升级到第一方真实 AI 统计

Otterly.AI 通过站外点数模拟查询，不掌握你的站内真实流量。装上一行 A7s 即可立刻看清 25+ 真实 AI 爬虫（免费）、真实大模型引流点击和支付成交，且免费版就送 46 个 MCP 工具（无需交 $189/月解锁）。

## 2. Otterly.AI 与 A7s 能力对照

Otterly.AI 不装站内代码且把 API/MCP 锁在 $189/月档；A7s 只需一行脚本即可从 `$0` 免费版解锁 46 个 MCP 工具与真实 AI 归因。

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 46 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Otterly.AI](/zh/vs/otterly-ai)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/otterly-ai.md
请分两阶段把本项目的统计从 Otterly.AI 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Otterly.AI。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Otterly.AI 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在全站 `<head>` 添加这两行 A7s 脚本，立即捕获真实人类流量与 AI 推荐来源。
- 若项目带有服务端/边缘中间件，参考 https://a7s.ai/zh/docs/server-side.md 建议接入轻量 AI 爬虫转发以 100% 捕获无头大模型爬虫。
- 接入 A7s MCP（https://a7s.ai/zh/docs/mcp.md），在 IDE 中直接查询实时 AI 流量与营收。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：确认 A7s 第一方 AI 爬虫与营收看板跑稳后，即可退订 $29–$489/月的 Otterly.AI 订阅。
```
