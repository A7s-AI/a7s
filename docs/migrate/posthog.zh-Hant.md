---
title: PostHog
description: 一段話，讓 Agent 把網站統計這部分從 PostHog 遷到 A7s。
---

PostHog 透過 `posthog-js` 包或程式碼片段載入，用 `posthog.init('phc_…', { … })` 啟動。它記錄頁面瀏覽，開啟自動採集後還會記錄點選和表單輸入；你自己的事件透過 `posthog.capture(name, properties)` 傳送。

PostHog 還提供產品分析、會話回放、功能開關和實驗，這些 A7s 都不做。如果你在用其中任何一項，就繼續用 PostHog 做那些事，只把網站統計遷過來：頁面瀏覽、來源和關鍵事件。

| PostHog | A7s |
| --- | --- |
| `posthog.init(…)` | A7s 指令碼標籤 |
| 自動採集的 `$pageview` | 自動傳送的頁面瀏覽，單頁應用也包括在內 |
| `posthog.capture('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| 自動採集的點選和輸入 | 不會自動統計；需要哪個，就在哪裡加一個 `a7s()` 呼叫 |
| `posthog.identify(…)`、分組、使用者屬性 | 無：A7s 不識別具體的人 |
| 伺服器端 SDK 的 `capture()` | 沒有伺服器端對應：改為在使用者隨後看到的頁面上傳送事件 |
| 帶金額的購買事件 | `a7s('revenue', { amount, currency, orderId })` |

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請在這個專案裡、PostHog 旁邊加上 A7s，用來做網站統計。現在只做第一步，做完就停。

第一步，並行：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 對瀏覽器端記錄關鍵事件（註冊、購買、升級之類）的 posthog.capture(name, properties) 呼叫，在旁邊加上 window.a7s?.(name, props)，最多 16 個屬性（值為字串、數字或布林值）。只服務於產品分析的事件跳過不管，所有 PostHog 呼叫都保留。
- 對購買，加上 window.a7s?.('revenue', { amount, currency, orderId })，金額用以元為單位的真實金額，orderId 用訂單號。
- 不要把 identify() 的資料、使用者屬性、電子郵件或姓名傳給 A7s。
- 最後列出你對映了哪些事件、跳過了哪些。

第二步，等我開口再做：如果我還要用 PostHog 做別的事，就關掉它的頁面瀏覽採集（capture_pageview）；如果不用了，就把 PostHog 整個刪掉。
```
