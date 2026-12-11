---
title: Statcounter
description: 分兩階段把網站統計從 Statcounter 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Statcounter 歷史資料

從 Statcounter 匯出歷史彙總 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Statcounter 與 A7s 能力對照

Statcounter 載入 `counter.js`（實測高達 `18.65 KB` gzip / `55 KB` 原始碼，A7s 的 9.6 倍）及全域性 `sc_project`/`sc_security` 變數。

| Statcounter | A7s |
| --- | --- |
| `statcounter.com/counter/counter.js` (`18.65 KB` gzip) | A7s script (`1.95 KB` gzip — 9.6× lighter, ad-free) |
| 500-pageview free log cap | A7s 100K human PV/mo free forever |
| Legacy noscript image pixel | Remove in Stage 2; A7s is modern cookieless telemetry |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Statcounter](/zh-Hant/vs/statcounter)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/statcounter.md
請分兩階段把本專案的統計從 Statcounter 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Statcounter。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Statcounter 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在現有 Statcounter `sc_project` / `counter.js` 程式碼旁並行新增 A7s 兩行指令碼（暫不刪除舊程式碼）。
- 如專案中有自訂點選統計回撥，一併映象為 `window.a7s?.(name)`。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `statcounter.com/counter/counter.js`、`sc_project`/`sc_security` 全域性變數與 `<noscript>` 追蹤畫素。
```
