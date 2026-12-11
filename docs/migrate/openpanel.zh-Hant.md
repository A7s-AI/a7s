---
title: OpenPanel
description: 分兩階段把網站統計從 OpenPanel 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 OpenPanel 歷史資料

從 OpenPanel 匯出歷史統計 CSV，在 A7s 開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）直接上傳即可。

## 2. OpenPanel 與 A7s 能力對照

OpenPanel 從 `openpanel.dev` 載入 `op1.js`（實測 `3.58 KB` gzip，A7s 的 1.8 倍）或 `@openpanel/web`，透過 `op.track(name, props)` 上報事件。

| OpenPanel | A7s |
| --- | --- |
| `openpanel.dev/op1.js` or `<OpenPanelComponent />` | A7s script (`1.95 KB` gzip, zero React bundle weight) |
| `op.track('checkout_started', { plan })` | `a7s('checkout_started', { plan })` |
| `op.screenView()` | Automatic on History API route changes |
| `op.identify({ email })` | Skip PII — keep A7s cookieless & GDPR-banner free |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 OpenPanel](/zh-Hant/vs/openpanel)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/openpanel.md
請分兩階段把本專案的統計從 OpenPanel 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 OpenPanel。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 OpenPanel 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `op.track(name, props)` 或 `window.op('track', ...)` 旁補一行 `window.a7s?.(name, props)`（去除 PII 欄位）。
- 跳過 `op.screenView()`（A7s 自動監聽 SPA 路由），且不要映象包含個人資訊的 `op.identify()`。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `openpanel.dev/op1.js`、`@openpanel/*` 依賴、所有 `op.*()` 呼叫及 OpenPanel 環境變數。
```
