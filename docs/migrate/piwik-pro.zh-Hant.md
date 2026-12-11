---
title: Piwik PRO
description: 分兩階段把網站統計從 Piwik PRO 零丟數遷移到 A7s 的人機可執行指南（含實測指令碼對比、AI 爬蟲與原生營收歸因）。
---

## 1. 匯入 Piwik PRO 歷史資料

從 Piwik PRO 匯出按日 CSV 報表，上傳至 A7s **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`），原生相容英文逗號與歐洲分號分隔符。

## 2. Piwik PRO 與 A7s 能力對照

Piwik PRO 從 `*.containers.piwik.pro` 載入標籤管理器+同意管理器+統計容器，透過 `_paq.push(['trackEvent', ...])` 上報互動。

| Piwik PRO | A7s |
| --- | --- |
| Piwik PRO container + Consent Manager (`18–35 KB+`) | A7s script (`1.95 KB` gzip, cookieless — zero consent banner needed) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Automatic on page load & History API route changes |
| Action-metered CMP banner loads | Eliminated completely with cookieless A7s |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。也可檢視完整一手實測的 [A7s 對比 Piwik PRO](/zh-Hant/vs/piwik-pro)。

## 3. 貼給 Agent 直接執行的遷移指令

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/piwik-pro.md
請分兩階段把本專案的統計從 Piwik PRO 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Piwik PRO。

階段 1 — 程式碼並行安裝與事件映象（暫不刪除原 Piwik PRO 程式碼）：
- 在每個頁面的 <head> 裡按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽與 SPA 路由切換，無需額外手動報 PV。
- 在 Piwik PRO 容器指令碼旁並行加入 A7s 指令碼（暫不移除舊容器）。
- 將每個 `_paq.push(['trackEvent', category, action, name])` 映象為 `window.a7s?.(action, { category, label: name })`。
- 跳過 `trackPageView` 與包含個人資訊的 `setUserId`。
- 絕不要把電子郵件、姓名或其他個人隱私資訊發給 A7s。
- 跑完專案型別檢查/測試，列出改動檔案、已對映事件與未對映事件。

階段 2（僅等我核對資料並明確開口後執行）：刪除 `*.containers.piwik.pro` 容器指令碼、Piwik PRO 同意彈窗指令碼與所有 `_paq.push()` 呼叫。
```
