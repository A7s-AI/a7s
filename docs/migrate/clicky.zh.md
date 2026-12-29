---
title: Clicky
description: 分两阶段把网站统计从 Clicky 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Clicky 历史数据

从 Clicky 导出按日 CSV 报表，上传至 A7s **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Clicky 与 A7s 能力对照

Clicky 从 `static.getclicky.com` 加载老式脚本，通过 `clicky.goal(id, revenue)` 和 `clicky.log()` 上报目标与事件。

| Clicky | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | `a7s-privacy.js` (`data-site`) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Clicky](/zh/vs/clicky)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/clicky.md
请分两阶段把本项目的统计从 Clicky 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Clicky。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Clicky 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 将 `clicky.log()` 交互事件镜像为 `window.a7s?.(title || href)`。
- 对代表真实收款的 `clicky.goal(name, revenue)`，补一行 `window.a7s?.('revenue', { amount: revenue, currency, orderId })`（不要编造订单号）。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `static.getclicky.com` 脚本、`clicky_site_ids`、noscript 像素及所有 `clicky.*()` 调用。
```
