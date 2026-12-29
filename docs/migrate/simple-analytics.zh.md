---
title: Simple Analytics
description: 一段话，让 Agent 把网站从 Simple Analytics 迁到 A7s，含 `sa_event` 与自动事件。
---

## 1. 一键导入 Simple Analytics 历史 CSV 数据

从 Simple Analytics 导出按日 CSV 文件，在 A7s 打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传。A7s 自动识别 `path`、`referrer`、`country_code`、`device_type`、`browser_name`、`os_name`、`visitors` 与 `pageviews`，并自带防双计切分日期与仅追加行级去重（按 `(日期, 维度, 键值)` 自动跳过已存在记录）。

## 2. Simple Analytics 与 A7s 能力对照

Simple Analytics 加载 `latest.js`（及可选的 `auto-events.js`），并通过 `window.sa_event(name, metadata)` 发送自定义事件。

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` 脚本标签 | A7s 脚本标签 |
| `auto-events.js`（外链/下载） | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Simple Analytics](/zh/vs/simple-analytics)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/simple-analytics.md
请分两阶段把本项目的统计从 Simple Analytics 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Simple Analytics。

阶段 1A — 导入 Simple Analytics 历史 CSV（如具备浏览器工具或本地导出文件）：
- 打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history，核对自动填入的「跳过该日期及之后」切分日期，直接上传 Simple Analytics CSV 并点击「开始导入」（遇到登录、2FA 或验证码立刻暂停让我亲自完成）。

阶段 1B — 代码并行双计（暂不删除原 Simple Analytics 代码）：
- 在每个页面的 <head> 里、Simple Analytics 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 window.sa_event?.(name, metadata) 旁补一行 window.a7s?.(name, metadata)。
- 在带有 data-sa-link-event="name" 的链接或按钮上同时加上 data-a7s-event="name"。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Simple Analytics 的 latest.js / auto-events.js、所有 sa_event() 调用、data-sa-* 属性及 noscript 像素标签。
```
