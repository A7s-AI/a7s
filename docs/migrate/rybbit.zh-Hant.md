---
title: Rybbit
description: 分兩階段把網站統計從 Rybbit 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Rybbit 歷史資料

從 Rybbit（雲端或自託管）匯出按日 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Rybbit 與 A7s 能力對照

Rybbit 從 `app.rybbit.io/api/script.js` 載入指令碼（實測 `11.53 KB` gzip，A7s 的 5.9 倍），透過 `window.rybbit.event(name, props)` 上報事件。

| Rybbit | A7s |
| --- | --- |
| `app.rybbit.io/api/script.js` (`data-site-id`) | A7s script (`1.95 KB` gzip — 5.9× lighter, `data-site`) |
| `window.rybbit.event('Signup', { plan })` | `a7s('Signup', { plan })` |
| `window.rybbit.pageview()` | Automatic on History API route changes |
| `window.rybbit.identify(userId)` | Skip PII — keep A7s cookieless & attach Stripe/Creem/Waffo webhooks |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Rybbit](/zh-Hant/vs/rybbit)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/rybbit.md
請分兩階段把本專案的統計從 Rybbit 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Rybbit。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Rybbit 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `window.rybbit?.event(name, props)` 旁補一行 `window.a7s?.(name, props)`（去除 PII）。
- 跳過 `rybbit.pageview()` 與 `rybbit.identify()`。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `app.rybbit.io/api/script.js`（或自託管指令碼）、所有 `rybbit.*()` 呼叫與相關環境變數。
```
