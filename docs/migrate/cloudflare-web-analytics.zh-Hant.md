---
title: Cloudflare Web Analytics
description: 用 A7s 替換 Cloudflare 的統計信標，並在邊緣統計 AI 爬蟲。
---

Cloudflare Web Analytics 是一個信標指令碼：`static.cloudflareinsights.com/beacon.min.js`，帶一個 `data-cf-beacon` 令牌。對於走 Cloudflare 代理的網站，它也可以自動注入，這時你的程式碼裡找不到它。它沒有自訂事件，所以也沒有事件需要對映。

| Cloudflare Web Analytics | A7s |
| --- | --- |
| 信標指令碼 | A7s 指令碼標籤 |
| 代理網站的自動注入 | 沒有注入：加上標籤；切換時在 Cloudflare 後臺關掉自動注入 |
| 頁面瀏覽 | 頁面瀏覽，單頁應用也包括在內 |

Cloudflare 後臺裡網域名稱本身的流量數字會把每個請求都算進去：真人、爬蟲、靜態資源都在裡面。A7s 用指令碼統計真人，用[伺服器端採集](/zh-Hant/docs/server-side)統計 AI。如果你的網站在 Cloudflare 上，那裡的 Worker 示例可以直接在邊緣統計 AI 爬蟲。

這個信標不在瀏覽器裡儲存任何東西。A7s 預設會儲存一個隨機識別碼；如果你想維持不在瀏覽器儲存資料的行為，請使用[無 Cookie 模式](/zh-Hant/docs/privacy-options)。

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請分兩步把這個專案的統計從 Cloudflare Web Analytics 遷到 A7s。現在只做第一步，做完就停。

第一步，並行：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 保留現有的 beacon.min.js 標籤。如果程式碼裡找不到它，告訴我：多半是 Cloudflare 自動注入的，我會去後臺確認。
- 最後列出你改動的檔案。

第二步，等我開口再做：刪除 beacon.min.js 標籤和它的令牌。如果開過自動注入，提醒我去 Cloudflare 後臺關掉。
```
