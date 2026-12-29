---
title: DataFast
description: 一段话，让 Agent 把网站从 DataFast 迁到 A7s，保留目标事件与服务端收入归因。
---

DataFast 通常加载 `datafa.st` 的脚本，通过 `window.datafast(name, params)` 或 `data-fast-goal` 属性记录目标，并用 `datafast_visitor_id` 关联付款。

| DataFast | A7s |
| --- | --- |
| DataFast 脚本标签 | A7s 脚本标签 |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| 结账时的 `datafast_visitor_id` | `a7s('visitor')` + `POST /api/collect` 上报收入 |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 DataFast](/zh/vs/datafast)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 DataFast 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、DataFast 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 window.datafast?.(name, params) 旁补一行 window.a7s?.(name, params)，保留原有调用。
- 在带有 data-fast-goal="name" 的 HTML 元素上同时加上 data-a7s-event="name"。
- 在结账附加 datafast_visitor_id 的地方，同时传入 window.a7s?.('visitor')，便于服务端支付回调使用环境变量 A7S_SECRET_KEY 把收入（amount、currency、orderId）发往 https://a7s.ai/api/collect。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 DataFast 脚本标签、所有 window.datafast() 调用、data-fast-goal-* 属性以及 datafast_visitor_id 元数据。
```
