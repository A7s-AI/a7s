---
title: Cloudflare Web Analytics
description: 用 A7s 替换 Cloudflare 的统计信标，并在边缘统计 AI 爬虫。
---

Cloudflare Web Analytics 是一个信标脚本：`static.cloudflareinsights.com/beacon.min.js`，带一个 `data-cf-beacon` 令牌。对于走 Cloudflare 代理的网站，它也可以自动注入，这时你的代码里找不到它。它没有自定义事件，所以也没有事件需要映射。

| Cloudflare Web Analytics | A7s |
| --- | --- |
| 信标脚本 | A7s 脚本标签 |
| 代理站点的自动注入 | 没有注入：加上标签；切换时在 Cloudflare 后台关掉自动注入 |
| 页面浏览 | 页面浏览，单页应用也包括在内 |

Cloudflare 后台里域名本身的流量数字会把每个请求都算进去：真人、爬虫、静态资源都在里面。A7s 用脚本统计真人，用[服务端采集](/zh/docs/server-side)统计 AI。如果你的网站在 Cloudflare 上，那里的 Worker 示例可以直接在边缘统计 AI 爬虫。

这个信标不在浏览器里存储任何东西。A7s 默认会保存一个随机标识；如果你想保持这一点，请使用[无 Cookie 模式](/zh/docs/privacy-options)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Cloudflare Web Analytics 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 保留现有的 beacon.min.js 标签。如果代码里找不到它，告诉我：多半是 Cloudflare 自动注入的，我会去后台确认。
- 最后列出你改动的文件。

第二步，等我开口再做：删除 beacon.min.js 标签和它的令牌。如果开过自动注入，提醒我去 Cloudflare 后台关掉。
```
