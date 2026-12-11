---
title: Matomo
description: 一段話，讓 Agent 把網站從 Matomo 遷到 A7s，對映 `_paq.push` 事件和訂單收入。
---

## 1. 一鍵匯入 Matomo 歷史 CSV 資料

從 Matomo 匯出按日 CSV 報表，進入 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳。A7s 原生相容逗號 `,` 與歐洲常用分號 `;` 分隔，自動識別 `nb_uniq_visitors`、`nb_visits`、`nb_pageviews` 與英文國家全名，並自帶防雙計切分日期與 SHA-256 冪等去重。

## 2. Matomo 與 A7s 能力對照

Matomo 透過 `window._paq.push([...])` 佇列上報頁面瀏覽、外鏈下載、自訂事件（`trackEvent`）以及電商訂單（`trackEcommerceOrder`）。

| Matomo | A7s |
| --- | --- |
| `matomo.js` / `piwik.js` | A7s 指令碼標籤 |
| `_paq.push(['trackPageView'])` | 自動統計（含 SPA 路由） |
| `_paq.push(['enableLinkTracking'])` | `data-outbound-links data-file-downloads` |
| `_paq.push(['trackEvent', cat, act, name, val])` | `a7s(act || cat, { category: cat, name, value: val })` |
| `_paq.push(['trackEcommerceOrder', id, total])` | `a7s('revenue', { amount: total, currency, orderId: id })` |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 Matomo](/zh-Hant/vs/matomo)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/matomo.md
請分兩階段把本專案的統計從 Matomo 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Matomo。

階段 1A — 匯入 Matomo 歷史 CSV（如具備瀏覽器工具或本地匯出檔案）：
- 開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history，核對自動填入的「跳過該日期及之後」切分日期，直接上傳 Matomo CSV（支援逗號或分號分隔）並點選「開始匯入」（遇到登入、2FA 或驗證碼立刻暫停讓我親自完成）。

階段 1B — 程式碼並行雙計（暫不刪除原 Matomo 程式碼）：
- 在每個頁面的 <head> 裡、Matomo 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個 _paq.push(['trackEvent', category, action, name, value]) 旁補一行 window.a7s?.(action || category, { category, name, value })，跳過 trackPageView。
- 在 _paq.push(['trackEcommerceOrder', orderId, grandTotal, ...]) 旁補一行 window.a7s?.('revenue', { amount: grandTotal, currency, orderId })，使用專案實際的三位幣種程式碼。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 Matomo/Piwik 指令碼、_paq 初始化程式碼、所有 _paq.push() 呼叫以及相關環境變數。
```
