---
title: DataFast
description: 一段話，讓 Agent 把網站從 DataFast 遷到 A7s，保留目標事件與伺服器端收入歸因。
---

DataFast 通常載入 `datafa.st` 的指令碼，透過 `window.datafast(name, params)` 或 `data-fast-goal` 屬性記錄目標，並用 `datafast_visitor_id` 關聯付款。

| DataFast | A7s |
| --- | --- |
| DataFast 指令碼標籤 | A7s 指令碼標籤 |
| `window.datafast('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-fast-goal="signup"` | `data-a7s-event="signup"` |
| 結賬時的 `datafast_visitor_id` | `a7s('visitor')` + `POST /api/collect` 上報收入 |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 DataFast](/zh-Hant/vs/datafast)。

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請分兩步把這個專案的統計從 DataFast 遷到 A7s。現在只做第一步，做完就停。

第一步，並行：
- 在每個頁面的 <head> 裡、DataFast 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個 window.datafast?.(name, params) 旁補一行 window.a7s?.(name, params)，保留原有呼叫。
- 在帶有 data-fast-goal="name" 的 HTML 元素上同時加上 data-a7s-event="name"。
- 在結賬附加 datafast_visitor_id 的地方，同時傳入 window.a7s?.('visitor')，便於伺服器端支付回撥使用環境變數 A7S_SECRET_KEY 把收入（amount、currency、orderId）發往 https://a7s.ai/api/collect。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 DataFast 指令碼標籤、所有 window.datafast() 呼叫、data-fast-goal-* 屬性以及 datafast_visitor_id 後設資料。
```
