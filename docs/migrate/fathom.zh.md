---
title: Fathom Analytics
description: 一段话，让 Agent 把网站从 Fathom Analytics 迁到 A7s，包含自定义事件与金额。
---

Fathom 从 `cdn.usefathom.com`（或自定义域名）加载脚本，通过 `fathom.trackEvent(name, { _value })` 上报事件（`_value` 通常以“分”为单位）。

| Fathom Analytics | A7s |
| --- | --- |
| Fathom 脚本标签 | A7s 脚本标签 |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | 自动监听 History API 路由切换 |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Fathom Analytics](/zh/vs/fathom)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Fathom Analytics 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Fathom Analytics 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个不含金额的 fathom.trackEvent(name) 旁补一行 window.a7s?.(name)。
- 当 fathom.trackEvent(name, { _value }) 代表真实付款（注意 Fathom 单位通常为分）时，补一行 window.a7s?.('revenue', { amount: _value / 100, currency, orderId })，币种和订单号取真实值（缺失请告知我，不要编造）。
- 跳过 fathom.trackPageview()，A7s 会自动统计单页路由切换。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Fathom 脚本、fathom-client 依赖导入、所有 fathom.*() 调用及相关环境变量。
```
