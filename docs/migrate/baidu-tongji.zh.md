---
title: Baidu Tongji (百度统计)
description: 一段话，让 Agent 把网站从百度统计（`hm.js`）迁到 A7s，自动映射 `_hmt.push` 事件。
---

百度统计通过 `hm.baidu.com/hm.js` 加载，并使用 `window._hmt.push([...])` 上报事件。A7s 原生监听单页路由，并同时识别 DeepSeek、豆包、Kimi、通义、元宝及 ChatGPT、Claude、Perplexity 等 AI 助手。

| Baidu Tongji (百度统计) | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | A7s 脚本标签 |
| `_hmt.push(['_trackPageview', url])` | 自动统计（含 SPA 路由） |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Baidu Tongji (百度统计)](/zh/vs/baidu-tongji)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Baidu Tongji (百度统计) 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Baidu Tongji (百度统计) 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 _hmt.push(['_trackEvent', category, action, optLabel, optValue]) 旁补一行 window.a7s?.(action || category, { category, label: optLabel, value: optValue })。
- 跳过 _trackPageview 调用，A7s 会自动监听单页路由切换。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 hm.baidu.com/hm.js 脚本、_hmt 初始化、所有 _hmt.push() 调用及百度统计站点 ID 环境变量。
```
