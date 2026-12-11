---
title: Ahrefs Web Analytics
description: 分兩階段把網站統計從 Ahrefs Web Analytics 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Ahrefs Web Analytics 歷史資料

從 Ahrefs Web Analytics 匯出 CSV 報表，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Ahrefs Web Analytics 與 A7s 能力對照

Ahrefs Web Analytics 從 `analytics.ahrefs.com` 載入 `analytics.js`（實測 `2.81 KB` gzip，比 A7s 重 44%），使用 `data-key` 屬性和 `AhrefsAnalytics.sendEvent()`。

| Ahrefs Web Analytics | A7s |
| --- | --- |
| `analytics.ahrefs.com/analytics.js` (`data-key`) | A7s script (`1.95 KB` gzip, no $129/mo SEO upsell past 1M) |
| `AhrefsAnalytics.sendEvent('Signup', props)` | `a7s('Signup', props)` |
| No payment attribution | A7s native Stripe / Creem / Waffo revenue webhooks + 41 MCP tools |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Ahrefs Web Analytics](/zh-Hant/vs/ahrefs-web-analytics)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/ahrefs-web-analytics.md
請分兩階段把本專案的統計從 Ahrefs Web Analytics 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Ahrefs Web Analytics。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Ahrefs Web Analytics 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在 `analytics.ahrefs.com/analytics.js` 旁並行加入 A7s 指令碼（暫不刪除 Ahrefs）。
- 將每個 `AhrefsAnalytics.sendEvent(name, props)` 映象為 `window.a7s?.(name, props)`。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `analytics.ahrefs.com/analytics.js`、`data-key` 及所有 `AhrefsAnalytics.*` 呼叫。
```
