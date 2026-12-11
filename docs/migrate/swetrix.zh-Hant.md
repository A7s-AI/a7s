---
title: Swetrix
description: 分兩階段把網站統計從 Swetrix 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Swetrix 歷史資料

從 Swetrix 匯出按日 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`），自動防雙計去重。

## 2. Swetrix 與 A7s 能力對照

Swetrix 從 `swetrix.org` 載入 `swetrix.js`（實測 `6.54 KB` gzip，A7s 的 3.4 倍），透過 `swetrix.track({ ev, meta })` 上報事件。

| Swetrix | A7s |
| --- | --- |
| `swetrix.org/swetrix.js` + `swetrix.init(PID)` | A7s single tag (`1.95 KB` gzip, zero init setup) |
| `swetrix.track({ ev: 'Signup', meta })` | `a7s('Signup', meta)` |
| `swetrix.trackViews()` | Automatic on page load & SPA routes |
| `swetrix.trackErrors()` | Keep separate dedicated error tracker (e.g. Sentry) if needed |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Swetrix](/zh-Hant/vs/swetrix)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/swetrix.md
請分兩階段把本專案的統計從 Swetrix 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Swetrix。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Swetrix 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `swetrix.track({ ev, meta })` 旁補一行 `window.a7s?.(ev, meta)`。
- 跳過 `swetrix.trackViews()`（A7s 自動統計 PV 與 SPA 路由）。
- 如程式碼中有 `swetrix.trackErrors()`，在報告中提醒我是否需要另配報錯監控再執行第二步清理。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `swetrix.org/swetrix.js`、`swetrix` npm 包、`swetrix.init()` 及所有 `swetrix.track*()` 呼叫。
```
