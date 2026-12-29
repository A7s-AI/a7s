---
title: Seline
description: 分两阶段把网站统计从 Seline 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Seline 历史数据

从 Seline 项目后台导出历史 CSV，在 A7s 打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传，自动去重防双计。

## 2. Seline 与 A7s 能力对照

Seline 从 `cdn.seline.com` 加载 `seline.js`（实测 `1.88 KB` gzip），通过 `seline.track(name, data)` 或 `data-sln-event` 上报自定义事件。

| Seline | A7s |
| --- | --- |
| Seline script (`cdn.seline.com/seline.js`, `data-token`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (PII) | Skip PII — connect Stripe/Creem/Waffo webhooks natively in A7s |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Seline](/zh/vs/seline)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/seline.md
请分两阶段把本项目的统计从 Seline 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Seline。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Seline 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在每个 `seline.track(name, props)` 旁补一行 `window.a7s?.(name, props)`（过滤掉邮箱/姓名等 PII）。
- 在带有 `data-sln-event` 的元素上同步加上 `data-a7s-event`。
- 不要把 `seline.setUser()` 中的邮箱或个人资料发给 A7s——营收归因直接在 A7s 后台一键接 Stripe/Creem/Waffo Webhook。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `cdn.seline.com/seline.js`、`@seline-analytics/web` 依赖、所有 `seline.*()` 调用与 `data-sln-*` 属性。
```
