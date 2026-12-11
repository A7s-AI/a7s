---
title: Fathom Analytics
description: 一段話，讓 Agent 把網站從 Fathom Analytics 遷到 A7s，包含自訂事件與金額。
---

## 1. 一鍵匯入 Fathom 歷史 CSV 資料

從 Fathom 後臺匯出按日 CSV（總流量、頁面、來源、裝置、瀏覽器或國家/地區），在 A7s 開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳即可。A7s 原生識別 Fathom 的列名（`uniques`、`pageviews`、`pathname`、`referrer_hostname` 與英文國家全名），自動提取乾淨路徑並自動填入防雙計切分日期，重複上傳按 SHA-256 冪等去重。

## 2. Fathom 與 A7s 能力對照

Fathom 從 `cdn.usefathom.com`（或自訂網域名稱）載入指令碼，透過 `fathom.trackEvent(name, { _value })` 上報事件（`_value` 通常以“分”為單位）。

| Fathom Analytics | A7s |
| --- | --- |
| Fathom 指令碼標籤 | A7s 指令碼標籤 |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | 自動監聽 History API 路由切換 |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 Fathom Analytics](/zh-Hant/vs/fathom)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/fathom.md
請分兩階段把本專案的統計從 Fathom Analytics 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Fathom。

階段 1A — 匯入 Fathom 歷史 CSV（如具備瀏覽器工具或本地匯出檔案）：
- 開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history，核對自動填入的「跳過該日期及之後」切分日期，直接上傳 Fathom CSV 並點選「開始匯入」（遇到登入、2FA 或驗證碼立刻暫停讓我親自完成）。

階段 1B — 程式碼並行雙計（暫不刪除原 Fathom 程式碼）：
- 在每個頁面的 <head> 裡、Fathom Analytics 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個不含金額的 fathom.trackEvent(name) 旁補一行 window.a7s?.(name)。
- 當 fathom.trackEvent(name, { _value }) 代表真實付款（注意 Fathom 單位通常為分）時，補一行 window.a7s?.('revenue', { amount: _value / 100, currency, orderId })，幣種和訂單號取真實值（缺失請告知我，不要編造）。
- 跳過 fathom.trackPageview()，A7s 會自動統計單頁路由切換。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 Fathom 指令碼、fathom-client 依賴匯入、所有 fathom.*() 呼叫及相關環境變數。
```
