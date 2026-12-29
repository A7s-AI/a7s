---
title: Microsoft Clarity
description: 一段话，让 Agent 将 A7s 与 Microsoft Clarity 并行接入或替换，附滚动深度统计。
---

Microsoft Clarity 通过 `clarity.ms/tag/…` 录制页面会话与热力图，并用 `window.clarity("event", name)` 记录自定义事件。A7s 不录制屏幕，提供日常流量、AI 与收入统计（也可按需并行）。

| Microsoft Clarity | A7s |
| --- | --- |
| Clarity 内联脚本 | A7s 脚本标签 |
| 滚动热图（DOM 录制） | `data-scroll-depth`（轻量深度 + 时长） |
| `clarity('event', 'signup')` | `a7s('signup')` |
| `clarity('identify', ...)` | 不要向 A7s 发送个人身份信息 |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Microsoft Clarity](/zh/vs/microsoft-clarity)。

## 贴给 Agent 的话

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把这个项目的统计从 Microsoft Clarity 迁到 A7s。现在只做第一步，做完就停。

第一步，并行：
- 在每个页面的 <head> 里、Microsoft Clarity 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-scroll-depth data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个 window.clarity?.('event', name) 旁补一行 window.a7s?.(name)。
- 不要把 clarity('identify', ...) 或用户邮箱、姓名传给 A7s。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 clarity.ms 脚本、@microsoft/clarity 依赖导入、所有 clarity() 调用及相关环境变量。
```
