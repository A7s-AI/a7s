---
title: Seline
description: 分兩階段把網站統計從 Seline 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Seline 歷史資料

從 Seline 專案後臺匯出歷史 CSV，在 A7s 開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳，自動去重防雙計。

## 2. Seline 與 A7s 能力對照

Seline 從 `cdn.seline.com` 載入 `seline.js`（實測 `1.88 KB` gzip），透過 `seline.track(name, data)` 或 `data-sln-event` 上報自訂事件。

| Seline | A7s |
| --- | --- |
| Seline script (`cdn.seline.com/seline.js`, `data-token`) | A7s script (`https://a7s.ai/js/a7s.js`, `data-site`) |
| `seline.track('Signup', { tier: 'pro' })` | `a7s('Signup', { tier: 'pro' })` |
| `data-sln-event="upgrade"` | `data-a7s-event="upgrade"` |
| `seline.setUser(...)` (PII) | Skip PII — connect Stripe/Creem/Waffo webhooks natively in A7s |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Seline](/zh-Hant/vs/seline)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/seline.md
請分兩階段把本專案的統計從 Seline 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Seline。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Seline 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `seline.track(name, props)` 旁補一行 `window.a7s?.(name, props)`（過濾掉電子郵件/姓名等 PII）。
- 在帶有 `data-sln-event` 的元素上同步加上 `data-a7s-event`。
- 不要把 `seline.setUser()` 中的電子郵件或個人資料發給 A7s——營收歸因直接在 A7s 後臺一鍵接 Stripe/Creem/Waffo Webhook。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `cdn.seline.com/seline.js`、`@seline-analytics/web` 依賴、所有 `seline.*()` 呼叫與 `data-sln-*` 屬性。
```
