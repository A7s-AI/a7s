---
title: Profound
description: 分兩階段把網站統計從 Profound 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 從 Profound 升級到第一方真實 AI 統計

從 Profound 的高價企業方案切到自助式 A7s 不到 2 分鐘：掛上 1.95 KB 指令碼（並可選邊緣中介軟體捕獲無頭爬蟲），立刻以 $0–$19/月拿齊第一方 AI 爬蟲日誌、AI 推薦轉化和支付歸因。

## 2. Profound 與 A7s 能力對照

Profound 需要企業級 CDN 日誌管道與定製銷售合同；A7s 提供開箱即用的 `1.95 KB` 全棧統計與極簡邊緣 AI 爬蟲接入。

| Profound | A7s |
| --- | --- |
| Enterprise demo & $399+/workspace contracts | Self-serve $0 Free / $9 Starter / $19 Pro (2M PV) |
| Separate web analytics still required | Human traffic, 25+ AI crawlers & revenue unified in one dashboard |
| No $0 developer MCP | 41 native MCP tools wired into Claude Code, Cursor & Codex |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Profound](/zh-Hant/vs/profound)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/profound.md
請分兩階段把本專案的統計從 Profound 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Profound。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Profound 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在全站 `<head>` 新增這兩行 A7s 指令碼，立即開啟第一方全站與 AI 推薦統計。
- 檢查倉庫中是否存在 Profound 的 CDN 日誌轉發指令碼；第一階段暫不刪除，同時參考 https://a7s.ai/zh-Hant/docs/server-side.md 建議接入 A7s 輕量伺服器端 AI 爬蟲轉發。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：核對無誤後移除 Profound 日誌轉發器並終止高價企業合約。
```
