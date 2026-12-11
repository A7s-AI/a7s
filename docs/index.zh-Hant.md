---
title: 快速開始
description: 幾分鐘把 A7s 裝到網站上，看到真人和 AI 分開計數。
---

A7s 把網站的訪客分成兩類來數：用瀏覽器的真人，和讀你頁面的 AI。它還會告訴你哪些 AI 助手把人帶了過來；如果你上報了付款，還能看到每個來源帶來多少收入。

## 1. 註冊帳戶

用 Google 帳號或電子郵件驗證碼[註冊](/zh-Hant/auth/register)。免費版不用綁卡。註冊後會自動得到一個工作區，網站都放在工作區裡。

## 2. 新增網站

在儀表板裡新增網站，填上網域名稱，比如 `example.com`。它的子網域名稱也算在同一個網站裡。再選一個時區，報表裡的“一天”從這個時區的零點算起。

新增完成後，A7s 會給出這個網站的指令碼標籤，其中 `data-site` 的值就是網站標識。網站標識是公開的，會出現在你的網頁裡，作用只是告訴 A7s 這條記錄屬於哪個網站。

## 3. 加上指令碼標籤

把標籤放進每個頁面的 `<head>` 裡：

```html
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

把 `SITE_KEY` 換成你的網站標識。如果你的程式碼會在頁面載入過程中呼叫 `a7s()`，請在它前面加上[指令碼標籤](/zh-Hant/docs/script)裡那一行佔位程式碼。通常網站有一個公共的佈局或模板來渲染所有頁面的 `<head>`，在那裡加一次就夠了。[指令碼標籤](/zh-Hant/docs/script)講了它做什麼，[單頁應用](/zh-Hant/docs/single-page-apps)列出了常見框架裡該放在哪兒。

這一步也可以交給程式設計 Agent：[交給 Agent 安裝](/zh-Hant/docs/install-with-an-agent)裡有一段可以直接貼給 Claude Code、Codex 或 Cursor 的話。

## 4. 確認已經生效

部署後，用瀏覽器開啟你的網站，再開啟 A7s 裡這個網站的儀表板，就能看到你剛才的造訪。

![A7s 即時資料看板：真人流量、AI 爬蟲、來源渠道與支付收入一屏打通](./media/dashboard-overview-zh.png)

指令碼在 `localhost` 等本地地址上不傳送任何資料，所以開發伺服器上的頁面不會被統計。想在本地試，可以再新增一個網域名稱為 `localhost` 的網站，並在開發時給標籤加上 `data-debug`。這樣它會在 `localhost` 上傳送，並在瀏覽器主控台裡列印每個事件：

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

## 5. 看見不執行 JavaScript 的 AI

指令碼能數到真人，以及在瀏覽器裡幹活的 AI Agent。但 AI 爬蟲、為了回答某個問題即時讀取頁面的 AI 助手，通常只下載 HTML，不執行裡面的指令碼，任何指令碼都看不到它們。而你的伺服器能看到每一個請求。[伺服器端採集](/zh-Hant/docs/server-side)介紹了怎麼用幾行程式碼把這些請求上報給 A7s。

## 接下來

- [自訂事件](/zh-Hant/docs/custom-events)：註冊、下載，以及其他你想統計的動作。
- [收入歸因](/zh-Hant/docs/revenue)：零程式碼接入 Stripe / Creem / Waffo / Dodo Payments（含 365 天回填），或用介面上報每筆訂單。
- [資料整合](/zh-Hant/docs/integrations)：接入 Google Search Console（16 個月 + 4 大 SEO 雷達）、Cloudflare 邊緣與 AI 爬蟲、GA4 一鍵歷史匯入與支付聯結器。
- [MCP 服務與 Ask AI](/zh-Hant/docs/mcp)：用 41 個原生 MCP 工具直連 Claude Code / Cursor / Codex / OpenClaw（18 項核心流量、工作區、會話、AI 爬蟲、GSC、Cloudflare、收入與標註工具 + 23 項 SEO & AI 增長智慧工具），或一鍵複製 19 模組 Ask AI 情報包與只讀金鑰。
- [從其他工具遷移](/zh-Hant/docs/migrate)：一鍵匯入 GA4（OAuth / CSV）、Plausible（`.zip` / CSV）、Umami（原始事件表自動拆 8 維 / 彙總 CSV）、Fathom、Simple Analytics、Matomo 歷史資料，附 Agent 可直接執行的雙計遷移手冊。
- [方案與限額](/zh-Hant/docs/plans-and-limits)：哪些流量計入方案用量。
- [回饋與支援](/zh-Hant/docs/feedback-and-support)：在 GitHub 公開倉庫提交 Bug、提功能建議或改進這套文件。
