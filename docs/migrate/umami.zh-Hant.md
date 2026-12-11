---
title: Umami
description: 一鍵匯入 Umami 歷史資料（支援原始事件 CSV 自動拆解 8 維表與彙總 CSV），並讓程式設計 Agent 端到端把程式碼從 Umami 遷移到 A7s。
---

把網站從 Umami（雲版或自建）遷移到 A7s 只需兩步：**一鍵匯入 Umami 歷史資料**，再讓程式碼或 Agent 把不到 2 KB 的 A7s 指令碼與事件並行掛在 Umami 旁，對賬無誤後平滑切換。

## 1. 一鍵匯入 Umami 歷史資料

開啟 **網站設定 → 匯入歷史資料**（`/zh-Hant/dashboard/sites/<siteId>/settings#import-history`），直接上傳 Umami 匯出的 CSV 檔案即可——A7s 原生相容以下兩種匯出格式：

### 方式 A：上傳 Umami 原始事件 CSV（推薦，自動一鍵拆解最多 8 張維度表）

從 Umami Cloud 或自建資料庫匯出 `website_event` 原始事件表後，**直接上傳這 1 個 CSV 檔案**。當 A7s 檢測到檔案包含時間戳列與多個維度列且不含預彙總指標列時，會自動在瀏覽器端按天 + `session_id` 精確去重並展開為最多 **8 張按日彙總表**（總訪客、頁面、來源、國家/地區、裝置、瀏覽器、作業系統、自訂事件）：

- **時間列**：`created_at`（或 `timestamp` / `date`，支援 ISO-8601 與 `YYYY-MM-DD`）
- **訪客去重列（推薦）**：`session_id`（精確計算每日獨立訪客）
- **自動識別的維度列**：`url_path`（頁面）、`referrer_domain`（來源）、`country`（國家/地區）、`device`（裝置）、`browser`（瀏覽器）、`os`（系統）、`event_name` + `event_type`（`2` 或非空事件名自動歸入自訂事件）。

自建 Umami（PostgreSQL）一行匯出命令示例：

```sql
\copy (
  SELECT e.created_at, e.session_id, e.url_path, e.referrer_domain,
         s.country, s.device, s.browser, s.os, e.event_type, e.event_name
  FROM website_event e
  JOIN session s ON s.session_id = e.session_id
  WHERE e.website_id = '<你的_UMAMI_WEBSITE_ID>'
) TO 'umami-export.csv' WITH CSV HEADER;
```

### 方式 B：上傳按日彙總 CSV

如果你匯出的是按日彙總 CSV（包含 `date` + `visitors` / `pageviews` 及可選維度列 `url_path`、`referrer_domain`、`country`、`device`、`browser`、`os` 或 `event_name`），同樣直接上傳即可自動識別入庫。

**雙計防重複**：上傳前確認頁面已自動填入「跳過該日期及之後」（網站首次收到 A7s 即時資料的本地日期）；相同檔案重複上傳會自動按 SHA-256 去重。

## 2. Umami 與 A7s 能力對照

| Umami | A7s |
| --- | --- |
| Umami 指令碼（`data-website-id`） | A7s 指令碼標籤（`data-site`） |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` 加 `data-umami-event-plan="pro"` | 呼叫 `a7s('signup', { plan: 'pro' })` 的點選處理函式 |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | 推薦 [Stripe / Creem / Waffo / Dodo 原生聯結器](/zh-Hant/docs/revenue)，或 `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })` |
| `umami.identify(…)` | 不對映：A7s 絕不識別具體個人 |

Umami 不在瀏覽器裡儲存任何內容。A7s 預設使用第一方隨機標識跨天去重；如需零本地儲存，可開啟[無 Cookie 模式](/zh-Hant/docs/privacy-options)。

## 3. 貼給 Agent 直接執行的遷移指令

直接貼上給 Claude Code、Codex、Cursor 或 OpenClaw（替換 `SITE_KEY` 和 `SITE_ID`）：

```text
我的 A7s 網站標識是 SITE_KEY，歷史匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/umami.md
請分兩階段把本專案的統計從 Umami 遷移到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 Umami。

階段 1A — 匯入 Umami 歷史資料（如當前有瀏覽器工具或本地 Umami CSV 檔案）：
- 匯出該網站的 Umami CSV（推薦含 created_at, session_id, url_path, referrer_domain, country, device, browser, os, event_type, event_name 的原始事件 CSV，或按日彙總 CSV）；遇到登入、2FA 或驗證碼立刻暫停讓我親自完成。
- 開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history，確認「跳過該日期及之後」已自動填好，直接上傳 CSV（A7s 會自動把原始事件 CSV 拆解成最多 8 張維度表），點選「開始匯入」並等到全部表顯示 OK。

階段 1B — 程式碼並行雙計（絕對不要刪除原 Umami 程式碼）：
- 在公共 <head> 中、Umami 指令碼旁邊按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動統計頁面瀏覽和 SPA 路由切換，不要手動補發 pageview。
- 在每個 umami.track(name, data) 呼叫旁用 try/catch 映象呼叫 window.a7s?.(name, data)（最多 16 個字串/數字/布林屬性），保留原 Umami 呼叫不動。
- 對帶 data-umami-event 屬性的元素，補充點選處理函式呼叫 window.a7s?.(name, props)（屬性取自 data-umami-event-*）。
- 凡是傳給 Umami revenue 和 currency 的地方，補上 window.a7s?.('revenue', { amount, currency, orderId })（用上下文裡的真實訂單號，拿不到請告訴我，不要編造）。
- 絕不向 A7s 傳送 umami.identify() 資料、電子郵件或姓名，絕不列印或提交任何金鑰。
- 跑完專案型別檢查與測試，列出修改檔案、事件對映清單和歷史匯入行數。

階段 2 — 正式清理（僅等我 24–72 小時對賬確認並明確開口後再做）：
移除 Umami 指令碼、所有 umami.* 呼叫、data-umami-* 屬性及相關環境變數。
```
