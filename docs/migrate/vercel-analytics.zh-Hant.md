---
title: Vercel Web Analytics
description: 一段話，讓 Agent 把網站從 Vercel Web Analytics 遷到 A7s。
---

Vercel Web Analytics 來自 `@vercel/analytics` 包：根佈局裡的 `<Analytics />` 元件，以及在瀏覽器或伺服器端傳送自訂事件的 `track(name, properties)`。

| Vercel Web Analytics | A7s |
| --- | --- |
| `@vercel/analytics` 的 `<Analytics />` | 根佈局裡的 A7s 指令碼標籤 |
| 瀏覽器裡的 `track('Signup', { plan: 'pro' })` | `a7s('Signup', { plan: 'pro' })` |
| `@vercel/analytics/server` 的 `track()` | 沒有伺服器端對應：改為在使用者隨後看到的頁面上傳送事件 |
| 用 `beforeSend` 排除頁面 | 只在需要統計的頁面加標籤 |

Speed Insights（`@vercel/speed-insights`）衡量的是效能，A7s 不做這件事；如果你在用，請保留它。

Vercel Web Analytics不在瀏覽器裡儲存任何東西。A7s 預設會儲存一個隨機識別碼；如果你想維持不在瀏覽器儲存資料的行為，請使用[無 Cookie 模式](/zh-Hant/docs/privacy-options)。

如果網站部署在 Vercel 上，[伺服器端採集](/zh-Hant/docs/server-side)裡的 Next.js 示例可以統計那些不執行 JavaScript 的 AI 爬蟲。

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請分兩步把這個專案的統計從 Vercel Web Analytics 遷到 A7s。現在只做第一步，做完就停。

第一步，並行：
- 在根佈局的 <head> 裡、<Analytics /> 旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個來自 @vercel/analytics 的瀏覽器端 track(name, properties) 呼叫旁邊，加上 window.a7s?.(name, properties)，屬性相同。保留原來的呼叫。
- 對來自 @vercel/analytics/server 的 track() 呼叫，找到使用者在這個動作之後看到的頁面，建議在那裡加一個 a7s() 呼叫。不要在伺服器端加呼叫。
- 不要把電子郵件、姓名或使用者 ID 發給 A7s。
- 不要動 @vercel/speed-insights。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 <Analytics />、所有 track() 呼叫和 @vercel/analytics 包。
```
