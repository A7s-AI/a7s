---
title: Semrush AI Visibility
description: 分两阶段把网站统计从 Semrush AI Visibility 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 从 Semrush AI Visibility 升级到第一方真实 AI 统计

Semrush 单域名 $99/月的 AI Visibility 插件仅做站外估算，不装站内脚本。60 秒内把 A7s 装到你旗下所有域名（$9/月 10 站、$19/月无限站），立刻获取 100% 真实 AI 爬虫、真实大模型点击和真实美金营收。

## 2. Semrush AI Visibility 与 A7s 能力对照

Semrush 只提供外部估算和模拟 Prompt；A7s 通过第一方脚本 + 可选边缘 AI 爬虫转发 + 46 个 MCP 工具给你真实业务账本。

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/mo PER DOMAIN AI Visibility (25 prompts) | A7s $0 Free / $9 (10 sites) / $19/mo (unlimited sites) |
| Estimated third-party traffic guesses | 100% real unsampled human sessions & 25+ unbilled AI crawlers |
| Zero revenue attribution | Native Stripe, Creem & Waffo webhook attribution |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Semrush AI Visibility](/zh/vs/semrush)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/semrush.md
请分两阶段把本项目的统计从 Semrush AI Visibility 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Semrush AI Visibility。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Semrush AI Visibility 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在全站 `<head>` 添加这两行 A7s 脚本，跨域名记录 100% 真实人类访客、AI 推荐与转化。
- 若项目有服务端或边缘中间件，参考 https://a7s.ai/zh/docs/server-side.md 补充捕获无头 AI 爬虫。
- 汇报改动文件并确认脚本正常加载。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：确认 A7s 第一方 AI 爬虫与美金营收归因跑稳后，即可退订按域名计费的 $99/月 Semrush AI Visibility 插件。
```
