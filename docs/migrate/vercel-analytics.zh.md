---
title: Vercel Web Analytics
description: 一段话，让 Agent 把网站从 Vercel Web Analytics 迁到 A7s。
---

Vercel Web Analytics 来自 `@vercel/analytics` 包：根布局里的 `<Analytics />` 组件，以及在浏览器或服务端发送自定义事件的 `track(name, properties)`。

| Vercel Web Analytics | A7s |
| --- | --- |
| `@vercel/analytics` 的 `<Analytics />` | 根布局里的 A7s 脚本标签 |
| 浏览器里的 `track('Signup', { plan: 'pro' })` | `a7s('Signup', { plan: 'pro' })` |
| `@vercel/analytics/server` 的 `track()` | 没有服务端对应：改为在用户随后看到的页面上发送事件 |
| 用 `beforeSend` 排除页面 | 只在需要统计的页面加标签 |

Speed Insights（`@vercel/speed-insights`）衡量的是性能，A7s 不做这件事；如果你在用，请保留它。

Vercel Web Analytics 不在浏览器里存储任何东西。A7s 默认会保存一个随机标识；如果你想保持这一点，请使用[无 Cookie 模式](/zh/docs/privacy-options)。

如果网站部署在 Vercel 上，[服务端采集](/zh/docs/server-side)里的 Next.js 示例可以统计那些不执行 JavaScript 的 AI 爬虫。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Vercel Web Analytics 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在根布局的 <head> 里、<Analytics /> 旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个来自 @vercel/analytics 的浏览器端 track(name, properties) 调用旁边，加上 window.a7s?.(name, properties)，属性相同。保留原来的调用。
- 对来自 @vercel/analytics/server 的 track() 调用，找到用户在这个动作之后看到的页面，建议在那里加一个 a7s() 调用。不要在服务端加调用。
- 不要把邮箱、姓名或用户 ID 发给 A7s。
- 不要动 @vercel/speed-insights。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 <Analytics />、所有 track() 调用和 @vercel/analytics 包。
```
