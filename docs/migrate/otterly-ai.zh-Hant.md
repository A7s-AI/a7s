---
title: Otterly.AI
description: 分兩階段把網站統計從 Otterly.AI 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 從 Otterly.AI 升級到第一方真實 AI 統計

Otterly.AI 透過站外點數模擬查詢，不掌握你的站內真實流量。裝上一行 A7s 即可立刻看清 25+ 真實 AI 爬蟲（免費）、真實大模型引流點選和支付成交，且免費版就送 41 個 MCP 工具（無需交 $189/月解鎖）。

## 2. Otterly.AI 與 A7s 能力對照

Otterly.AI 不裝站內程式碼且把 API/MCP 鎖在 $189/月檔；A7s 只需一行 `1.95 KB` 指令碼即可從 `$0` 免費版解鎖 41 個 MCP 工具與真實 AI 歸因。

| Otterly.AI | A7s |
| --- | --- |
| 16–400 synthetic prompts ($29 → $189 → $489/mo) | A7s 1st-party web + AI crawlers + AI referrals ($0–$19/mo) |
| API/MCP gated at $189/mo Standard | 41 native MCP tools included on every plan (even $0 Free) |
| Cannot measure real AI clicks or dollars | Real ChatGPT / Perplexity / Claude → Stripe / Creem / Waffo revenue |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Otterly.AI](/zh-Hant/vs/otterly-ai)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/otterly-ai.md
請分兩階段把本專案的統計從 Otterly.AI 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Otterly.AI。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Otterly.AI 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在全站 `<head>` 新增這兩行 A7s 指令碼，立即捕獲真實人類流量與 AI 推薦來源。
- 若專案帶有伺服器端/邊緣中介軟體，參考 https://a7s.ai/zh-Hant/docs/server-side.md 建議接入輕量 AI 爬蟲轉發以 100% 捕獲無頭大模型爬蟲。
- 接入 A7s MCP（https://a7s.ai/zh-Hant/docs/mcp.md），在 IDE 中直接查詢即時 AI 流量與營收。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：確認 A7s 第一方 AI 爬蟲與營收看板跑穩後，即可退訂 $29–$489/月的 Otterly.AI 訂閱。
```
