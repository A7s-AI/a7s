---
title: Peec AI
description: 分兩階段把網站統計從 Peec AI 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 從 Peec AI 升級到第一方真實 AI 統計

Peec AI 是在站外模擬發問的外部工具，沒有第一方網站歷史資料可匯出。花 60 秒裝上 A7s，立刻開始記錄真實的 `GPTBot`/`OAI-SearchBot`/`ClaudeBot`/`PerplexityBot` 抓取日誌（永久免費不計配額）、真實 AI 推薦訪客與 Stripe/Creem/Waffo 成交金額。

## 2. Peec AI 與 A7s 能力對照

Peec AI 在你網站上沒有任何統計程式碼。接入一行僅 `1.95 KB` gzip 的 A7s 指令碼（並可選配伺服器端邊緣上報捕全無頭 AI 爬蟲），即可把站外盲猜升級成第一方真實流量與美金歸因。

| Peec AI | A7s |
| --- | --- |
| External synthetic prompt checks ($95–$495/mo) | A7s 1st-party AI crawler + referral + revenue dashboard ($0–$19/mo) |
| No real AI crawler access logs | 25+ AI bots tracked automatically (GPTBot, ClaudeBot, PerplexityBot — unbilled) |
| No real ChatGPT/Perplexity click & Stripe attribution | Native AI referrals → Stripe / Creem / Waffo revenue funnel |
| No developer coding-agent MCP | 41 native MCP tools for Claude Code, Cursor & Codex |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Peec AI](/zh-Hant/vs/peec-ai)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/peec-ai.md
請分兩階段把本專案的統計從 Peec AI 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Peec AI。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Peec AI 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個頁面的 `<head>` 中新增這兩行 A7s 指令碼，立刻開始記錄真實人類訪客、ChatGPT/Perplexity/Claude/Gemini 推薦流量與轉化。
- 如果倉庫包含伺服器端中介軟體或邊緣代理（Next.js、Cloudflare Workers、TanStack Start、Express），參考 https://a7s.ai/zh-Hant/docs/server-side.md 建議補上輕量 AI 爬蟲轉發，100% 捕獲不執行 JS 的 GPTBot 與 ClaudeBot。
- 暫不刪除現有其他統計，彙報修改的檔案與自檢結果。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：確認 A7s 第一方 AI 爬蟲、引流與美金成交資料穩定入庫後，即可退訂 $95–$495/月的 Peec AI 訂閱。
```
