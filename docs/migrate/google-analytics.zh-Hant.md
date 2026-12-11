---
title: Google Analytics 4（GA4）
description: 一鍵 Google OAuth（或上傳 GA4 CSV）匯入 GA4 歷史資料，並讓程式設計 Agent 平滑把程式碼從 gtag.js 遷移到不到 2 KB 的 A7s。
---

從 Google Analytics 4 遷到 A7s 只需兩步：**一鍵匯入 GA4 歷史資料**，再把 `gtag.js` 切換為不到 2 KB 的 A7s 指令碼（先雙計對賬，確認無誤再下線 GA4）。

## 1. 一鍵匯入 GA4 歷史資料（歷史零丟失）

改程式碼之前，先把你在 GA4 積累的歷史資料導進 A7s，讓 30 天、12 個月與全部時間曲線從第一天就是滿的：

### 方式 A：Google OAuth 一鍵直連匯入（推薦）

1. 進入 **設定 → 資料整合**（或當前網站的 **網站設定 → `#ga4-import`**），點選 **連線 Google Analytics 4**，完成嚴格只讀的 Google OAuth 授權（`analytics.readonly`）。
2. 確認自動匹配好的 GA4 媒體資源，點選 **匯入 GA4 歷史資料**。
3. A7s 會自動把匯入截止日期鎖在第一條即時 A7s 事件之前（徹底杜絕切流日重複計算），並把最多 **2 年** 的每日彙總、頁面、來源、渠道、國家/地區、裝置、瀏覽器、作業系統與事件冪等寫入 ClickHouse。

### 方式 B：直接上傳 GA4 匯出的 CSV 檔案

如果不方便做 OAuth 授權、或手頭只有歷史匯出的表格，也可以在 **網站設定 → `#import-history`** 直接上傳 GA4 CSV 檔案。A7s 原生自動跳過 GA4 頂部的 `#` 註釋頭、識別 `YYYYMMDD` 緊湊日期、將英文國家全名自動轉為 ISO-2 程式碼，並自動匹配 `Active users`、`Views`、`Page path`、`Session source`、`Device category` 與 `Event name`。

詳見 [資料整合 · GA4](/zh-Hant/docs/integrations#google-analytics-4)。

## 2. GA4 與 A7s 能力對照

| GA4 | A7s |
| --- | --- |
| `gtag.js`（約 50 KB） | `a7s.js`（gzip 不到 2 KB） |
| 自動頁面瀏覽與 SPA 路由 | 自動頁面瀏覽與 SPA 路由 |
| 增強型衡量（出站連結點擊、檔案下載、捲動深度、表單提交） | 原生可選屬性：`data-outbound-links`、`data-file-downloads`、`data-scroll-depth`、`data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | 推薦直接接 [Stripe / Creem / Waffo / Dodo 原生聯結器](/zh-Hant/docs/revenue)，或呼叫 `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID 與個人屬性 | 預設不採集，拒絕追蹤個人身份 |

## 3. 貼給 Agent 直接執行的遷移指令

直接貼上給 Claude Code、Codex、Cursor 或 OpenClaw（替換 `SITE_KEY` 和 `SITE_ID`）：

```text
我的 A7s 網站標識是 SITE_KEY，GA4 匯入頁是 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#ga4-import。
參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/google-analytics.md
請分兩階段把本專案的統計從 Google Analytics 4 遷到 A7s。現在只完成第一階段並跑完檢查，然後停下來彙報，不要刪除 GA4。

階段 1A — 匯入 GA4 歷史資料（如當前具備瀏覽器工具或本地 GA4 CSV 檔案）：
- 優先（OAuth 一鍵直連）：開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#ga4-import，連線 Google Analytics 4（遇到 Google 登入、2FA 或驗證碼立刻暫停讓我親自完成），核對匹配的 GA4 媒體資源和自動填入的「跳過該日期及之後」切分日期，點選「匯入 GA4 歷史資料」。
- 備選（上傳 CSV）：直接開啟 https://a7s.ai/zh-Hant/dashboard/sites/SITE_ID/settings#import-history 上傳 GA4 CSV（A7s 自動跳過 # 註釋行並解析 YYYYMMDD 日期）。

階段 1B — 程式碼並行雙計（絕對不要刪除原 GA4 程式碼）：
- 在公共 <head> 中、現有 GA4 程式碼旁邊按順序加入這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自動記錄頁面瀏覽和 SPA 路由跳轉，無需手動補發 pageview。
- 在每個 gtag('event', name, params) 旁用 try/catch 補一行 window.a7s?.(name, props)，保留最多 16 個標量屬性（字串、數字或布林值），保留原 gtag 呼叫不動。
- 遇到 gtag('event', 'purchase', ...) 時補一行 window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id })，或備註將由 A7s 的 Stripe/Creem/Waffo/Dodo 原生聯結器同步。
- 嚴禁向 A7s 傳送 user_id、電子郵件、姓名等個人隱私資料，絕不列印或提交任何金鑰。
- 如果 GA4 掛在 Google Tag Manager 裡，不要修改容器，列出我需要在 GTM 裡核查的標籤與觸發器即可。
- 跑完專案型別檢查與測試，列出修改檔案、已對映/未對映事件清單及歷史資料匯入範圍與行數。

階段 2 — 正式清理（僅等我 24–72 小時對賬確認並明確開口後再做）：
移除 gtag.js、GA4 衡量 ID、所有 gtag() 呼叫及相關依賴和環境變數。
```

## 切換完成後

並行對比幾天資料（也可以直接用 [MCP 或 Ask AI](/zh-Hant/docs/mcp) 讓 AI 自動幫你核對差異）。如果 Google Tag Manager 原本只用來掛 GA4，階段 2 時一併移除即可。
