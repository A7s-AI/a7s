---
title: PostHog
description: 一段话，让 Agent 把网站统计这部分从 PostHog 迁到 A7s。
---

PostHog 通过 `posthog-js` 包或代码片段加载，用 `posthog.init('phc_…', { … })` 启动。它记录页面浏览，开启自动采集后还会记录点击和表单输入；你自己的事件通过 `posthog.capture(name, properties)` 发送。

PostHog 还提供产品分析、会话回放、功能开关和实验，这些 A7s 都不做。如果你在用其中任何一项，就继续用 PostHog 做那些事，只把网站统计迁过来：页面浏览、来源和关键事件。

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | A7s 脚本标签 |
| 自动采集的 `$pageview` | 自动发送的页面浏览，单页应用也包括在内 |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| 自动采集的点击和输入 | 不会自动统计；需要哪个，就在哪里加一个 `a7s()` 调用 |
| `posthog.identify(…)`、分组、用户属性 | 无：A7s 不识别具体的人 |
| 服务端 SDK 的 `capture()` | 没有服务端对应：改为在用户随后看到的页面上发送事件 |
| 带金额的购买事件 | `a7s('revenue', { amount, currency, orderId })` |

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请在这个项目里、PostHog 旁边加上 A7s，用来做网站统计。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 对浏览器端记录关键事件（注册、购买、升级之类）的 posthog.capture(name, properties) 调用，在旁边加上 window.a7s?.(name, props)，最多 16 个属性（值为字符串、数字或布尔值）。只服务于产品分析的事件跳过不管，所有 PostHog 调用都保留。
- 对购买，加上 window.a7s?.('revenue', { amount, currency, orderId })，金额用以元为单位的真实金额，orderId 用订单号。
- 不要把 identify() 的数据、用户属性、邮箱或姓名传给 A7s。
- 最后列出你映射了哪些事件、跳过了哪些。

第二步，等我开口再做：如果我还要用 PostHog 做别的事，就关掉它的页面浏览采集（capture_pageview）；如果不用了，就把 PostHog 整个删掉。
```
