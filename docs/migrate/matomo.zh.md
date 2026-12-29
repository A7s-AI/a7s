---
title: Matomo
description: 一段话，让 Agent 把网站从 Matomo 迁到 A7s，映射 `_paq.push` 事件和订单收入。
---

## 1. 一键导入 Matomo 历史 CSV 数据

从 Matomo 导出按日 CSV 报表，进入 A7s **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传。A7s 原生兼容逗号 `,` 与欧洲常用分号 `;` 分隔，自动识别 `nb_uniq_visitors`、`nb_visits`、`nb_pageviews` 与英文国家全名，并自带防双计切分日期与仅追加行级去重（按 `(日期, 维度, 键值)` 自动跳过已存在记录）。

## 2. Matomo 与 A7s 能力对照

Matomo 通过 `window._paq.push([...])` 队列上报页面浏览、外链下载、自定义事件（`trackEvent`）以及电商订单（`trackEcommerceOrder`）。

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s 脚本标签 |
| `_paq.push(['trackPageView'])` | 自动统计（含 SPA 路由） |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Matomo](/zh/vs/matomo)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/matomo.md
请分两阶段把本项目的统计从 Matomo 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Matomo。

阶段 1A — 导入 Matomo 历史 CSV（如具备浏览器工具或本地导出文件）：
- 打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history，核对自动填入的「跳过该日期及之后」切分日期，直接上传 Matomo CSV（支持逗号或分号分隔）并点击「开始导入」（遇到登录、2FA 或验证码立刻暂停让我亲自完成）。

阶段 1B — 代码并行双计（暂不删除原 Matomo 代码）：
- 在每个页面的 <head> 里、Matomo 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 _paq.push(['trackEvent', category, action, name, value]) 旁补一行 window.a7s?.(action || category, { category, name, value })，跳过 trackPageView。
- 在 _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]) 旁补一行 window.a7s?.('revenue', { amount: grandTotal, currency, orderId })，使用项目实际的三位币种代码。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Matomo/Piwik 脚本、_paq 初始化代码、所有 _paq.push() 调用以及相关环境变量。
```
