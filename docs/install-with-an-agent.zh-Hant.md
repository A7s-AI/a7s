---
title: 交給 Agent 安裝
description: 一段貼給 Claude Code、Codex 或 Cursor 的話，讓它把 A7s 裝進你的專案。
---

讓程式設計 Agent 來安裝，往往比你自己去找該改哪個佈局檔案還快。把下面這段話貼給 Claude Code、Codex、Cursor，或者任何在你的程式碼倉庫裡工作的 Agent。貼之前，先把第一行的 `SITE_KEY` 換成你的網站識別碼，新增網站時 A7s 會顯示它。

```text
我的 A7s 網站識別碼是 SITE_KEY。請給這個專案接入 A7s 網站統計。

1. 找到渲染所有頁面 <head> 的地方（比如 Next.js 的 app/layout.tsx、Vite 專案的 index.html、伺服器端渲染網站的基礎模板），在 <head> 裡按順序加一次這兩行：
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   指令碼會自己統計頁面瀏覽，單頁應用的路由切換也包括在內。不要再加別的頁面瀏覽程式碼。
2. 如果專案裡的結賬最後回到自己的成功頁或感謝頁，在那裡每個訂單上報一次：
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   金額用真實金額，單位是元而不是分；幣種用 ISO 程式碼；orderId 用訂單號。
3. 如果付款是在伺服器端確認的（支付回撥），在結賬開始時用 window.a7s('visitor', (id) => ...) 取到訪客識別碼，把它帶進結賬流程（比如寫進支付的 metadata），然後在支付回撥裡按 https://a7s.ai/zh-Hant/docs/revenue 的說明上報每筆付款、續費和退款，訂單號保持一致。
4. 如果網站有自己的伺服器端或邊緣程式碼（Next.js 的 middleware 或 proxy、Express、Hono、Cloudflare Worker），按 https://a7s.ai/zh-Hant/docs/server-side 的說明上報自動化客戶端的請求。
5. 金鑰從環境變數 A7S_SECRET_KEY 讀取，絕不要寫進前端程式碼或提交到倉庫，這個變數我自己來配置。
6. 不要把姓名、電子郵件或使用者 ID 發給 A7s，也不要刪掉專案裡其他的統計工具。
7. 完成後，列出你改動的檔案，並告訴我怎麼確認已經生效。
```

## 裝完後檢查

- 每個頁面的 `<head>` 裡有且只有一份佔位程式碼和標籤。標籤載入兩次的頁面，每次瀏覽會被數成兩次。
- 標籤裡的網站識別碼，和 A7s 為這個網站顯示的一致。
- 金鑰只出現在你的環境變數配置裡，沒有出現在 Agent 改過的任何檔案裡。
- 部署後用瀏覽器開啟網站，儀表板裡能看到這次造訪。

想自己動手，可以按[快速開始](/zh-Hant/docs)來做。
