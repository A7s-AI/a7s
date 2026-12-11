---
title: Hotjar (Contentsquare)
description: 分兩階段把網站統計從 Hotjar (Contentsquare) 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Hotjar (Contentsquare) 歷史資料

Hotjar / Contentsquare 以錄屏熱力圖為主，通常不含標準網站歷史 PV 匯出表。直接並行掛上 1.95 KB 的 A7s 即可立刻開始記錄乾淨流量、AI 爬蟲與營收轉化。

## 2. Hotjar (Contentsquare) 與 A7s 能力對照

Hotjar / Contentsquare 會載入約 `35–55 KB+` 的重型錄屏指令碼（`static.hotjar.com` / `t.contentsquare.net`），透過 `hj('event', name)` 上報事件。

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Hotjar / Contentsquare tag (`~38 KB+` gzip, cookies) | A7s script (`1.95 KB` gzip — 20× lighter, zero cookie banner) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Automatic on History API route changes |
| `hj('identify', ...)` | Skip PII — zero personal data sent to A7s |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Hotjar (Contentsquare)](/zh-Hant/vs/hotjar)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/hotjar.md
請分兩階段把本專案的統計從 Hotjar (Contentsquare) 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Hotjar (Contentsquare)。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Hotjar (Contentsquare) 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在現有 Hotjar / Contentsquare 指令碼旁並行新增 A7s 指令碼（暫不刪除原標籤）。
- 將每個 `hj('event', name)` 映象為 `window.a7s?.(name)`。
- 跳過 `hj('stateChange')`，且絕不映象 `hj('identify')` 個人資料。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `static.hotjar.com` / `t.contentsquare.net` 標籤、`@hotjar/browser` 依賴及所有 `hj()` 呼叫。
```
