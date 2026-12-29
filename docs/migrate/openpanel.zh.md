---
title: OpenPanel
description: 分两阶段把网站统计从 OpenPanel 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 OpenPanel 历史数据

从 OpenPanel 导出历史统计 CSV，在 A7s 打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传即可。

## 2. OpenPanel 与 A7s 能力对照

OpenPanel 从 `openpanel.dev` 加载 `op1.js`（实测 `3.58 KB` gzip，A7s 的 1.4 倍）或 `@openpanel/web`，通过 `op.track(name, props)` 上报事件。

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | `a7s-privacy.js` (`data-site`) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 OpenPanel](/zh/vs/openpanel)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/openpanel.md
请分两阶段把本项目的统计从 OpenPanel 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 OpenPanel。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 OpenPanel 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在每个 `op.track(name, props)` 或 `window.op('track', ...)` 旁补一行 `window.a7s?.(name, props)`（去除 PII 字段）。
- 跳过 `op.screenView()`（A7s 自动监听 SPA 路由），且不要镜像包含个人信息的 `op.identify()`。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `openpanel.dev/op1.js`、`@openpanel/*` 依赖、所有 `op.*()` 调用及 OpenPanel 环境变量。
```
