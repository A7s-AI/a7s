---
title: Mixpanel
description: 分兩階段把網站統計從 Mixpanel 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Mixpanel 歷史資料

從 Mixpanel Insights 匯出按日網站流量彙總 CSV，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`）。

## 2. Mixpanel 與 A7s 能力對照

Mixpanel 瀏覽器 SDK 實測高達 `40.92 KB` gzip（`128.6 KB` 原始碼）——**比 A7s 重整整 21 倍**——透過 `mixpanel.track(name, props)` 上報事件。

| Mixpanel | A7s |
| --- | --- |
| `mixpanel-browser` / `mixpanel-2-latest.min.js` (`40.92 KB` gzip) | A7s script (`1.95 KB` gzip — 21× lighter, cookieless) |
| `mixpanel.track('Signup', { plan })` | `a7s('Signup', { plan })` |
| `mixpanel.track_pageview()` | Automatic on page load & History API route changes |
| `mixpanel.identify()` / `mixpanel.people.set()` | Skip PII — keep A7s GDPR-banner free & use Stripe/Creem/Waffo webhooks |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Mixpanel](/zh-Hant/vs/mixpanel)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/mixpanel.md
請分兩階段把本專案的統計從 Mixpanel 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Mixpanel。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Mixpanel 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 將關鍵獲客/轉化類 `mixpanel.track(name, props)` 映象為 `window.a7s?.(name, cleanProps)`（務必剔除電子郵件、姓名、userId 等 PII）。
- 跳過 `mixpanel.track_pageview()`、`mixpanel.identify()` 與 `mixpanel.people.*()`。
- 彙報中註明登入態 App 內部是否仍需保留 Mixpanel，待我確認後再做第二步移除。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `mixpanel-browser` 依賴 / CDN 指令碼、`mixpanel.init()` 及官網側 `mixpanel.*()` 呼叫。
```
