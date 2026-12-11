---
title: Vemetric
description: 分兩階段把網站統計從 Vemetric 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Vemetric 歷史資料

趁 Vemetric 免費版 1 個月留存視窗到期前匯出按日 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）永久儲存。

## 2. Vemetric 與 A7s 能力對照

Vemetric 從 `cdn.vemetric.com` 載入 `main.js`（實測 `2.57 KB` gzip），透過 `vmtr.trackEvent(name, { eventData })` 或 `data-vmtrc` 屬性上報事件。

| Vemetric | A7s |
| --- | --- |
| Vemetric script (`cdn.vemetric.com/main.js`, `data-token`) | A7s script (`1.95 KB` gzip, `data-site`) |
| `vmtr.trackEvent('Signup', { eventData: { plan } })` | `a7s('Signup', { plan })` |
| `data-vmtrc="cta_click"` | `data-a7s-event="cta_click"` |
| `vmtr.identify(...)` | Skip PII — attribute payments natively via Stripe/Creem/Waffo |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Vemetric](/zh-Hant/vs/vemetric)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/vemetric.md
請分兩階段把本專案的統計從 Vemetric 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Vemetric。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Vemetric 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `vmtr.trackEvent(name, opts)` 旁補一行 `window.a7s?.(name, opts?.eventData)`。
- 在 `data-vmtrc` 旁同步新增 `data-a7s-event`。
- 不要把 `vmtr.identify()` 中的個人資料發給 A7s。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `cdn.vemetric.com/main.js`、`@vemetric/*` 依賴、`vmtr.*()` 呼叫及 `data-vmtrc*` 屬性。
```
