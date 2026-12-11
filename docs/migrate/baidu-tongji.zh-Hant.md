---
title: Baidu Tongji (百度統計)
description: 一段話，讓 Agent 把網站從百度統計（`hm.js`）遷到 A7s，自動對映 `_hmt.push` 事件。
---

百度統計透過 `hm.baidu.com/hm.js` 載入，並使用 `window._hmt.push([...])` 上報事件。A7s 體積不到 2 KB、全球造訪輕快，原生監聽單頁路由，並同時識別 DeepSeek、豆包、Kimi、通義、元寶及 ChatGPT、Claude、Perplexity 等 AI 助手。

| Baidu Tongji (百度統計) | A7s |
| --- | --- |
| `hm.baidu.com/hm.js` | A7s 指令碼標籤 |
| `_hmt.push(['_trackPageview', url])` | 自動統計（含 SPA 路由） |
| `_hmt.push(['_trackEvent', cat, act, lbl, val])` | `a7s(act || cat, { category: cat, label: lbl, value: val })` |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 Baidu Tongji (百度統計)](/zh-Hant/vs/baidu-tongji)。

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請分兩步把這個專案的統計從 Baidu Tongji (百度統計) 遷到 A7s。現在只做第一步，做完就停。

第一步，並行：
- 在每個頁面的 <head> 裡、Baidu Tongji (百度統計) 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個 _hmt.push(['_trackEvent', category, action, optLabel, optValue]) 旁補一行 window.a7s?.(action || category, { category, label: optLabel, value: optValue })。
- 跳過 _trackPageview 呼叫，A7s 會自動監聽單頁路由切換。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 hm.baidu.com/hm.js 指令碼、_hmt 初始化、所有 _hmt.push() 呼叫及百度統計網站 ID 環境變數。
```
