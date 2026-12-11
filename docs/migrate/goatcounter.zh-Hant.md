---
title: GoatCounter
description: 分兩階段把網站統計從 GoatCounter 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 GoatCounter 歷史資料

在 GoatCounter 後臺（**Settings → Export**）匯出 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. GoatCounter 與 A7s 能力對照

GoatCounter 從 `gc.zgo.at` 載入 `count.js`（實測 `3.25 KB` gzip，反而比 A7s 重 67%），透過 `window.goatcounter.count({ path, event: true })` 上報事件。

| GoatCounter | A7s |
| --- | --- |
| `gc.zgo.at/count.js` (`data-goatcounter`) | A7s script (`1.95 KB` gzip — 67% lighter, `data-site`) |
| `goatcounter.count({ path: 'click-cta', event: true })` | `a7s('click-cta')` |
| `goatcounter.count({ path })` (pageview) | Automatic on page load & History API route changes |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 GoatCounter](/zh-Hant/vs/goatcounter)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/goatcounter.md
請分兩階段把本專案的統計從 GoatCounter 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 GoatCounter。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 GoatCounter 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 將每個 `event: true` 的 `goatcounter.count()` 映象為 `window.a7s?.(path || title)`。
- 普通 PV 統計的 `goatcounter.count()` 直接跳過，A7s 自動統計路由切換。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `gc.zgo.at/count.js`、`data-goatcounter` 與所有 `window.goatcounter.*` 呼叫。
```
