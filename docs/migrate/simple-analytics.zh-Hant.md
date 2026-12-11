---
title: Simple Analytics
description: 一段話，讓 Agent 把網站從 Simple Analytics 遷到 A7s，含 `sa_event` 與自動事件。
---

## 1. 一鍵匯入 Simple Analytics 歷史 CSV 資料

從 Simple Analytics 匯出按日 CSV 檔案，在 A7s 開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳。A7s 自動識別 `path`、`referrer`、`country_code`、`device_type`、`browser_name`、`os_name`、`visitors` 與 `pageviews`，並自帶防雙計切分日期與 SHA-256 冪等去重。

## 2. Simple Analytics 與 A7s 能力對照

Simple Analytics 載入 `latest.js`（及可選的 `auto-events.js`），並透過 `window.sa_event(name, metadata)` 傳送自訂事件。

| Simple Analytics | A7s |
| --- | --- |
| `latest.js` 指令碼標籤 | A7s 指令碼標籤 |
| `auto-events.js`（外鏈/下載） | `data-outbound-links data-file-downloads` |
| `sa_event('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-sa-link-event="name"` | `data-a7s-event="name"` |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 Simple Analytics](/zh-Hant/vs/simple-analytics)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/simple-analytics.md
請分兩階段把本專案的統計從 Simple Analytics 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Simple Analytics。

階段 1A — 匯入 Simple Analytics 歷史 CSV（如具備瀏覽器工具或本地匯出檔案）：
- 開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history，核對自動填入的「跳過該日期及之後」切分日期，直接上傳 Simple Analytics CSV 並點選「開始匯入」（遇到登入、2FA 或驗證碼立刻暫停讓我親自完成）。

階段 1B — 程式碼並行雙計（暫不刪除原 Simple Analytics 程式碼）：
- 在每個頁面的 <head> 裡、Simple Analytics 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個 window.sa_event?.(name, metadata) 旁補一行 window.a7s?.(name, metadata)。
- 在帶有 data-sa-link-event="name" 的連結或按鈕上同時加上 data-a7s-event="name"。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 Simple Analytics 的 latest.js / auto-events.js、所有 sa_event() 呼叫、data-sa-* 屬性及 noscript 畫素標籤。
```
