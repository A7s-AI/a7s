---
title: Semrush AI Visibility
description: 分兩階段把網站統計從 Semrush AI Visibility 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 從 Semrush AI Visibility 升級到第一方真實 AI 統計

Semrush 單網域名稱 $99/月的 AI Visibility 外掛僅做站外估算，不裝站內指令碼。60 秒內把 A7s 裝到你旗下所有網域名稱（$9/月 10 站、$19/月無限站），立刻獲取 100% 真實 AI 爬蟲、真實大模型點選和真實美金營收。

## 2. Semrush AI Visibility 與 A7s 能力對照

Semrush 只提供外部估算和模擬 Prompt；A7s 透過 `1.95 KB` 第一方指令碼 + 可選邊緣 AI 爬蟲轉發 + 41 個 MCP 工具給你真實業務賬本。

| Semrush AI Visibility | A7s |
| --- | --- |
| $99/mo PER DOMAIN AI Visibility (25 prompts) | A7s $0 Free / $9 (10 sites) / $19/mo (unlimited sites) |
| Estimated third-party traffic guesses | 100% real unsampled human sessions & 25+ unbilled AI crawlers |
| Zero revenue attribution | Native Stripe, Creem & Waffo webhook attribution |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Semrush AI Visibility](/zh-Hant/vs/semrush)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/semrush.md
請分兩階段把本專案的統計從 Semrush AI Visibility 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Semrush AI Visibility。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Semrush AI Visibility 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在全站 `<head>` 新增這兩行 A7s 指令碼，跨網域名稱記錄 100% 真實人類訪客、AI 推薦與轉化。
- 若專案有伺服器端或邊緣中介軟體，參考 https://a7s.ai/zh-Hant/docs/server-side.md 補充捕獲無頭 AI 爬蟲。
- 彙報改動檔案並確認指令碼正常載入。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：確認 A7s 第一方 AI 爬蟲與美金營收歸因跑穩後，即可退訂按網域名稱計費的 $99/月 Semrush AI Visibility 外掛。
```
