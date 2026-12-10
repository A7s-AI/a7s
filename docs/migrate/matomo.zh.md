---
title: Matomo
description: 一段话，让 Agent 把网站从 Matomo 迁到 A7s，映射 `_paq.push` 事件和订单收入。
---

Matomo 通过 `window._paq.push([...])` 队列上报页面浏览、外链下载、自定义事件（`trackEvent`）以及电商订单（`trackEcommerceOrder`）。

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s 脚本标签 |
| `_paq.push(['trackPageView'])` | 自动统计（含 SPA 路由） |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Matomo](/zh/vs/matomo)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Matomo 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Matomo 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 _paq.push(['trackEvent', category, action, name, value]) 旁补一行 window.a7s?.(action || category, { category, name, value })，跳过 trackPageView。
- 在 _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]) 旁补一行 window.a7s?.('revenue', { amount: grandTotal, currency, orderId })，使用项目实际的三位币种代码。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Matomo/Piwik 脚本、_paq 初始化代码、所有 _paq.push() 调用以及相关环境变量。
```
