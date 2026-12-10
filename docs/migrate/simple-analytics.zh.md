---
title: Simple Analytics
description: 一段话，让 Agent 把网站从 Simple Analytics 迁到 A7s，含 `sa_event` 与自动事件。
---

Simple Analytics 加载 `latest.js`（及可选的 `auto-events.js`），并通过 `window.sa_event(name, metadata)` 发送自定义事件。

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` 脚本标签 | A7s 脚本标签 |
| `auto-events.js`（外链/下载） | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Simple Analytics](/zh/vs/simple-analytics)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Simple Analytics 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Simple Analytics 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 window.sa_event?.(name, metadata) 旁补一行 window.a7s?.(name, metadata)。
- 在带有 data-sa-link-event="name" 的链接或按钮上同时加上 data-a7s-event="name"。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Simple Analytics 的 latest.js / auto-events.js、所有 sa_event() 调用、data-sa-* 属性及 noscript 像素标签。
```
