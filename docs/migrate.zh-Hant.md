---
title: 從其他工具遷移
description: 同時面向開發者與程式設計 Agent 可直接執行的完整遷移手冊：GA4、Plausible、Umami、Fathom、Simple Analytics、Matomo 一鍵歷史匯入、雙計並行與 MCP 自動對賬。
---

把老網站遷移到 A7s，從設計第一天起就保證**人能直接看懂、AI Agent（Claude Code、Codex、Cursor、OpenClaw）讀完也能端到端直接執行**，而且歷史曲線不斷檔。下面每篇指南都嚴格遵循**安全兩階段協議**：

1. **階段一：匯入歷史資料 + 程式碼雙計並行。** 先把舊統計工具積累的歷史資料一鍵導進 A7s（自動填入防雙計切分日期），再在原指令碼旁掛上不到 2 KB 的 A7s 指令碼並映象互動事件，**暫不刪除任何舊程式碼**。
2. **階段二：自動對賬 + 確認切換。** 跑滿 24–72 小時，透過儀表板或 A7s MCP / HTTP API 對比核驗無誤後，等你明確拍板再讓 Agent 清理舊工具程式碼。

## 主流統計歷史資料一鍵匯入對照

A7s 在所有方案（含永久免費版）下都**永久保留按日彙總歷史**，在 **網站設定（Site Settings）** 裡可直接匯入市面上絕大多數主流統計工具的歷史資料：

| 你當前使用的工具 | A7s 內建匯入入口 | 自動識別與匯入能力 |
| --- | --- | --- |
| **Google Analytics 4（GA4）** | **Google OAuth 一鍵直連匯入**（`#ga4-import`）或 **GA4 CSV 上傳**（`#import-history`） | OAuth 一次拉回最多 **2 年的多維度資料**（總訪客/PV、頁面、來源、渠道、國家、裝置、瀏覽器、系統與事件）；直接上傳 GA4 匯出的 CSV 也原生自動跳過 `#` 註釋頭、識別 `YYYYMMDD` 日期與英文國家全名。 |
| **Plausible（雲版或自建 CE）** | **整包 `.zip` 直接拖入**（`#import-history`） | 無需手動解壓，直接上傳整份 `.zip` 一鍵匯入全部 8 張核心表（`visitors`、`pages`、`sources`、`locations`、`devices`、`browsers`、`operating_systems`、`custom_events`），輔助表自動跳過。 |
| **Umami（雲版或自建）** | **原始事件 CSV 或彙總 CSV 直接上傳**（`#import-history`） | 直接上傳 Umami 匯出的 `website_event` 原始事件表（`created_at`、`session_id`、`url_path`、`referrer_domain`、`country`、`device`、`browser`、`os`、`event_type`、`event_name`），瀏覽器端**自動聚合並拆解為最多 8 張按日彙總表**一鍵入庫；也支援按日彙總 CSV。 |
| **Fathom Analytics** | **CSV 直接上傳**（`#import-history`） | 原生識別 `uniques`、`pathname`、`referrer_hostname`，自動清洗網域名稱與引數。 |
| **Simple Analytics** | **CSV 直接上傳**（`#import-history`） | 原生識別 `path`、`referrer`、`country_code`、`device_type`、`browser_name`、`os_name`、`pageviews`、`visitors`。 |
| **Matomo（Piwik）** | **CSV 直接上傳**（`#import-history`） | 同時相容逗號 `,` 與歐洲常用分號 `;` 分隔，識別 `nb_uniq_visitors`、`nb_visits`、`nb_pageviews` 與國家全名。 |
| **Cloudflare / 其他工具** | **CSV 直接上傳**（`#import-history`） | 任意含日期列（`YYYY-MM-DD`、ISO 時間戳、`YYYYMMDD` 或 `YYYY/MM/DD`）與 `visitors`/`users`/`pageviews`/`events` 列的 CSV 均可直接匯入。 |

**兩道防重保險：**

- **自動切分防雙計（`beforeDate`）**：一旦網站在 A7s 收到第一條即時造訪，匯入頁面會自動把「跳過該日期及之後」鎖定為首個即時本地日期，歷史資料與即時採集無縫拼接，絕不重複疊加。
- **SHA-256 冪等去重**：同一個檔案重複點匯入會自動按雜湊去重，絕不會在 ClickHouse 裡把資料翻倍。

## AI Agent 可直接執行清單（Agent Playbook）

A7s 每一篇文件在末尾加 `.md` 都是純 Markdown（例如 `https://a7s.ai/zh-Hant/docs/migrate.md`、`https://a7s.ai/zh-Hant/docs/migrate/umami.md`），完整機器索引在 `https://a7s.ai/llms.txt`。

如果你是幫使用者執行遷移的 AI Agent（Claude Code / Codex / Cursor / OpenClaw），請嚴格按以下 5 步執行：

1. **先掃程式碼庫識別舊統計工具**：檢查專案裡使用的是 GA4（`gtag.js` / GTM）、Plausible、Umami、Fathom、Simple Analytics、Matomo、PostHog、Vercel 還是 Cloudflare，並讀取對應專屬文件 `https://a7s.ai/zh-Hant/docs/migrate/<provider>.md`。
2. **確認必需引數（嚴禁猜測）**：
   - 拿到目標網站的公鑰 `SITE_KEY`（`s_…`）與網站 ID `siteId`（如未提供，先詢問使用者或在 A7s 後臺檢視）。
   - 絕不在提示詞、對話或 git 裡列印或提交私鑰（`a7s_sk_…`）或 API 金鑰。
3. **階段 1A — 匯入歷史資料** *（若具備瀏覽器工具或使用者提供了本地匯出檔案）*：
   - **GA4**：開啟 `https://a7s.ai/zh-Hant/dashboard/sites/<siteId>/settings#ga4-import`，確認 Google OAuth 已連線並匹配好 GA4 媒體資源，核對自動填入的切分日期後點選「匯入 GA4 歷史資料」（遇到登入、2FA 或驗證碼時立刻暫停讓使用者親自完成）。
   - **Plausible / Umami / Fathom / Simple Analytics / Matomo**：從舊工具後臺匯出 `.zip` 或 `.csv`（或讀取使用者提供的檔案），開啟 `https://a7s.ai/zh-Hant/dashboard/sites/<siteId>/settings#import-history`，確認「跳過該日期及之後」，直接上傳整包 `.zip` 或 CSV（**不要**手動解壓 Plausible `.zip`，也**不要**手動拆分 Umami 原始事件 CSV，A7s 全部自動處理）並點選「開始匯入」。
4. **階段 1B — 程式碼雙計並行（嚴禁刪除舊統計程式碼）**：
   - 在公共 `<head>` 或根佈局裡按順序新增一次 A7s 佔位指令碼與 `<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>`；不要手寫 pageview 監聽。
   - 在舊統計的互動事件旁用 `try/catch` 映象呼叫 `window.a7s?.(name, props)`，嚴格複用原有過濾條件（跳過被動曝光事件；絕不傳送電子郵件、姓名、使用者 ID 等 PII）。
   - 執行專案型別檢查與測試，向使用者彙報：修改了哪些檔案、對映與未對映事件清單、歷史資料匯入的日期範圍與總行數，**然後停下來等待確認**。
5. **階段 2 — 對賬並正式清理（僅等使用者明確開口後執行）**：
   - 24–72 小時後透過 [A7s MCP 服務（`https://a7s.ai/mcp`）](/zh-Hant/docs/mcp) 或只讀 [HTTP API](/zh-Hant/docs/api) 自動核對新舊資料，確認無誤後再移除舊指令碼、舊追蹤碼呼叫、依賴包與環境變數。

## 按你當前使用的工具選擇指南

- [Plausible](/zh-Hant/docs/migrate/plausible) *（整包 `.zip` 一鍵匯入 8 張表 + 原生相容 `plausible-event-name=`）*
- [Google Analytics 4（GA4）](/zh-Hant/docs/migrate/google-analytics) *（Google OAuth 一鍵直連匯入 + GA4 CSV 上傳）*
- [Umami](/zh-Hant/docs/migrate/umami) *（原始事件 CSV 一鍵自動拆解 8 維表 + 彙總 CSV）*
- [Fathom Analytics](/zh-Hant/docs/migrate/fathom) *（CSV 一鍵匯入）*
- [Simple Analytics](/zh-Hant/docs/migrate/simple-analytics) *（CSV 一鍵匯入）*
- [Matomo](/zh-Hant/docs/migrate/matomo) *（支援逗號與分號 CSV 一鍵匯入）*
- [DataFast](/zh-Hant/docs/migrate/datafast)
- [Vercel Web Analytics](/zh-Hant/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/zh-Hant/docs/migrate/cloudflare-web-analytics)
- [PostHog](/zh-Hant/docs/migrate/posthog)
- [Microsoft Clarity](/zh-Hant/docs/migrate/microsoft-clarity)
- [百度統計（Baidu Tongji）](/zh-Hant/docs/migrate/baidu-tongji)


### 更多工具（2026 實測對比與遷移指南）

**輕量與隱私統計**

- [Pirsch Analytics](/zh-Hant/docs/migrate/pirsch) · [實測對比](/zh-Hant/vs/pirsch)
- [Swetrix](/zh-Hant/docs/migrate/swetrix) · [實測對比](/zh-Hant/vs/swetrix)
- [Cabin Analytics](/zh-Hant/docs/migrate/cabin) · [實測對比](/zh-Hant/vs/cabin)
- [GoatCounter](/zh-Hant/docs/migrate/goatcounter) · [實測對比](/zh-Hant/vs/goatcounter)
- [Clicky](/zh-Hant/docs/migrate/clicky) · [實測對比](/zh-Hant/vs/clicky)
- [Statcounter](/zh-Hant/docs/migrate/statcounter) · [實測對比](/zh-Hant/vs/statcounter)
- [Ahrefs Web Analytics](/zh-Hant/docs/migrate/ahrefs-web-analytics) · [實測對比](/zh-Hant/vs/ahrefs-web-analytics)

**獨立開發者與營收統計**

- [Seline](/zh-Hant/docs/migrate/seline) · [實測對比](/zh-Hant/vs/seline)
- [OpenPanel](/zh-Hant/docs/migrate/openpanel) · [實測對比](/zh-Hant/vs/openpanel)
- [Vemetric](/zh-Hant/docs/migrate/vemetric) · [實測對比](/zh-Hant/vs/vemetric)
- [Rybbit](/zh-Hant/docs/migrate/rybbit) · [實測對比](/zh-Hant/vs/rybbit)

**產品分析、企業級與熱力圖錄屏**

- [Mixpanel](/zh-Hant/docs/migrate/mixpanel) · [實測對比](/zh-Hant/vs/mixpanel)
- [Amplitude](/zh-Hant/docs/migrate/amplitude) · [實測對比](/zh-Hant/vs/amplitude)
- [Hotjar (Contentsquare)](/zh-Hant/docs/migrate/hotjar) · [實測對比](/zh-Hant/vs/hotjar)
- [Piwik PRO](/zh-Hant/docs/migrate/piwik-pro) · [實測對比](/zh-Hant/vs/piwik-pro)

**AI 搜尋可見度與 GEO 監控**

- [Peec AI](/zh-Hant/docs/migrate/peec-ai) · [實測對比](/zh-Hant/vs/peec-ai)
- [Otterly.AI](/zh-Hant/docs/migrate/otterly-ai) · [實測對比](/zh-Hant/vs/otterly-ai)
- [Profound](/zh-Hant/docs/migrate/profound) · [實測對比](/zh-Hant/vs/profound)
- [Semrush AI Visibility](/zh-Hant/docs/migrate/semrush) · [實測對比](/zh-Hant/vs/semrush)

**中文與國內統計**

- [51.la 統計](/zh-Hant/docs/migrate/51la) · [實測對比](/zh-Hant/vs/51la)

## 雙計期間為什麼數字不會 100% 相等

- **真人與 AI 分開計數**：A7s 把真人訪客與 AI 爬蟲、即時抓取、AI Agent 和普通機器人拆開統計，而舊工具可能混計或全部過濾。
- **跨天獨立訪客口徑**：像 Plausible / Umami 這類純無 Cookie 工具每天午夜或按會話重置訪客雜湊；A7s 預設用第一方隨機 ID 跨天識別回訪使用者，因此**單日訪客和瀏覽量非常接近，30 天週期裡 A7s 的獨立訪客通常會略低於舊工具**（如果想保持每天重置口徑，可開啟[無 Cookie 模式](/zh-Hant/docs/privacy-options)）。
- **跳出率對齊**：如果舊工具跳過了被動曝光類事件，雙計期間映象到 A7s 時也請保持同樣的過濾條件，以免被動事件把單頁會話判成已互動。
