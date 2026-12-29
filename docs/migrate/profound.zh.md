---
title: Profound
description: 分两阶段把网站统计从 Profound 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 从 Profound 升级到第一方真实 AI 统计

从 Profound 的高价企业方案切到自助式 A7s 不到 2 分钟：挂上 A7s 脚本（并可选边缘中间件捕获无头爬虫），立刻以 $0–$19/月拿齐第一方 AI 爬虫日志、AI 推荐转化和支付归因。

## 2. Profound 与 A7s 能力对照

Profound 需要企业级 CDN 日志管道与定制销售合同；A7s 提供开箱即用的全栈统计与极简边缘 AI 爬虫接入。

| Profound | A7s |
| --- | --- |
| Enterprise demo & $399+/workspace contracts | Self-serve $0 Free / $9 Starter / $19 Pro (2M PV) |
| Separate web analytics still required | Human traffic, 25+ AI crawlers & revenue unified in one dashboard |
| No $0 developer MCP | 46 native MCP tools wired into Claude Code, Antigravity & Codex |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Profound](/zh/vs/profound)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/profound.md
请分两阶段把本项目的统计从 Profound 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Profound。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Profound 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在全站 `<head>` 添加这两行 A7s 脚本，立即开启第一方全站与 AI 推荐统计。
- 检查仓库中是否存在 Profound 的 CDN 日志转发脚本；第一阶段暂不删除，同时参考 https://a7s.ai/zh/docs/server-side.md 建议接入 A7s 轻量服务端 AI 爬虫转发。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：核对无误后移除 Profound 日志转发器并终止高价企业合约。
```
