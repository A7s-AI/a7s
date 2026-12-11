---
title: Cabin Analytics
description: 分兩階段把網站統計從 Cabin Analytics 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Cabin Analytics 歷史資料

趁 Cabin 免費版 30 天留存滾動清除前匯出 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Cabin Analytics 與 A7s 能力對照

Cabin 從 `scripts.withcabin.com` 載入 `hello.js`（實測 `1.93 KB` gzip），透過 `cabin.event(name)` 上報事件。

| Cabin Analytics | A7s |
| --- | --- |
| `scripts.withcabin.com/hello.js` | A7s script (`1.95 KB` gzip, 10× bigger free tier) |
| `cabin.event('Newsletter Signup')` | `a7s('Newsletter Signup')` |
| Basic hits only | A7s adds 25+ AI crawlers, Stripe/Creem/Waffo revenue & 41 MCP tools |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Cabin Analytics](/zh-Hant/vs/cabin)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/cabin.md
請分兩階段把本專案的統計從 Cabin Analytics 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Cabin Analytics。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Cabin Analytics 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在每個 `window.cabin?.event(name)` 旁補一行 `window.a7s?.(name)`。
- 無需手動補 PV 呼叫，A7s 自動追蹤單頁路由。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `scripts.withcabin.com/hello.js` 與所有 `cabin.event()` 呼叫。
```
