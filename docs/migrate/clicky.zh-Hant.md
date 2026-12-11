---
title: Clicky
description: 分兩階段把網站統計從 Clicky 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Clicky 歷史資料

從 Clicky 匯出按日 CSV 報表，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Clicky 與 A7s 能力對照

Clicky 從 `static.getclicky.com` 載入老式指令碼，透過 `clicky.goal(id, revenue)` 和 `clicky.log()` 上報目標與事件。

| Clicky | A7s |
| --- | --- |
| `static.getclicky.com` + `clicky_site_ids` | A7s script (`1.95 KB` gzip, cookieless) |
| `clicky.log('/cta', 'Signup', 'click')` | `a7s('Signup')` |
| `clicky.goal('Purchase', 29)` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Clicky](/zh-Hant/vs/clicky)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/clicky.md
請分兩階段把本專案的統計從 Clicky 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Clicky。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Clicky 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 將 `clicky.log()` 互動事件映象為 `window.a7s?.(title || href)`。
- 對代表真實收款的 `clicky.goal(name, revenue)`，補一行 `window.a7s?.('revenue', { amount: revenue, currency, orderId })`（不要編造訂單號）。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `static.getclicky.com` 指令碼、`clicky_site_ids`、noscript 畫素及所有 `clicky.*()` 呼叫。
```
