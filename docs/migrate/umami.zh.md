---
title: Umami
description: 一段话，让 Agent 把网站从 Umami 迁到 A7s，事件和收入都包括在内。
---

Umami 通过 Umami Cloud 或你自建服务器上的脚本加载，带有 `data-website-id` 属性。事件用 `umami.track('名称', data)` 发送，也可以在链接和按钮上加 `data-umami-event` 属性。收入是一个在 data 里带 `revenue` 和 `currency` 的事件。

| Umami | A7s |
| --- | --- |
| Umami 脚本 | A7s 脚本标签 |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` 加 `data-umami-event-plan="pro"` | 一个调用 `a7s('signup', { plan: 'pro' })` 的点击处理函数 |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })`，订单号用你自己的 |
| `umami.identify(…)` | 无：A7s 不识别具体的人 |

Umami 不在浏览器里存储任何东西。A7s 默认会保存一个随机标识；如果你想保持这一点，请使用[无 Cookie 模式](/zh/docs/privacy-options)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Umami 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Umami 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 umami.track(name, data) 调用旁边，加上 window.a7s?.(name, data)，data 相同（值为字符串、数字或布尔值），最多 16 个。保留原来的 Umami 调用。
- 对带有 data-umami-event 属性的元素，加一个点击处理函数，调用 window.a7s?.(name, props)，props 取自 data-umami-event-* 属性。
- 凡是传给 Umami revenue 和 currency 的地方，加上 window.a7s?.('revenue', { amount, currency, orderId })，orderId 用上下文代码里已有的订单号；如果没有，告诉我，不要自己编一个。
- 不要把 umami.identify() 的数据、邮箱或姓名传给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Umami 脚本、所有 umami.* 调用和 data-umami-* 属性，以及相关的环境变量。
```
