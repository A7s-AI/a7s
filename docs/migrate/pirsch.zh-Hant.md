---
title: Pirsch Analytics
description: 分兩階段把網站統計從 Pirsch Analytics 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Pirsch Analytics 歷史資料

從 Pirsch 後臺（**Settings → Export**）匯出按日 CSV，在 A7s 開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳即可。A7s 自動識別日期、訪客、路徑與來源，並自動填入防雙計切分日期與 SHA-256 冪等去重。

## 2. Pirsch Analytics 與 A7s 能力對照

Pirsch 從 `api.pirsch.io` 載入 `pa.js`（實測 `3.37 KB` gzip），透過 `pirsch(name, { meta })` 或 `data-pirsch-event` 屬性上報事件。

| Pirsch Analytics | A7s |
| --- | --- |
| Pirsch script (`api.pirsch.io/pa.js`, `data-code`) | A7s script (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Server-side `pirsch-sdk` middleware hits | Optional A7s Server-Side API (`/docs/server-side`) + 1.95 KB frontend tag |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Pirsch Analytics](/zh-Hant/vs/pirsch)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/pirsch.md
請分兩階段把本專案的統計從 Pirsch Analytics 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Pirsch Analytics。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Pirsch Analytics 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `pirsch(name, { meta })` 旁用 try/catch 補一行 `window.a7s?.(name, meta)`。
- 在帶有 `data-pirsch-event` 的元素上同步加上 `data-a7s-event`。
- 第一階段暫不動伺服器端 Pirsch SDK，同時列出所有僅伺服器端上報的路由。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `api.pirsch.io/pa.js`、`pirsch-sdk` 依賴、所有 `pirsch()` 呼叫、`data-pirsch-*` 屬性及相關環境變數。
```
