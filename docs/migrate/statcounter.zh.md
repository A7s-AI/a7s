---
title: Statcounter
description: 分两阶段把网站统计从 Statcounter 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Statcounter 历史数据

从 Statcounter 导出历史汇总 CSV，上传至 A7s **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Statcounter 与 A7s 能力对照

Statcounter 加载 `counter.js`（实测高达 `18.65 KB` gzip / `55 KB` 源码，A7s 的 7.4 倍）及全局 `sc_project`/`sc_security` 变量。

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | `a7s-privacy.js` (`data-site`) |
| 500-pageview free log cap | A7s 100K human PV/mo free forever |
| Legacy noscript image pixel | Remove in Stage 2; A7s is modern cookieless telemetry |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Statcounter](/zh/vs/statcounter)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/statcounter.md
请分两阶段把本项目的统计从 Statcounter 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Statcounter。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Statcounter 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在现有 Statcounter `sc_project` / `counter.js` 代码旁并行添加 A7s 两行脚本（暂不删除旧代码）。
- 如项目中有自定义点击统计回调，一并镜像为 `window.a7s?.(name)`。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `statcounter.com/counter/counter.js`、`sc_project`/`sc_security` 全局变量与 `<noscript>` 追踪像素。
```
