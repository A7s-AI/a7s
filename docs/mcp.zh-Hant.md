---
title: MCP 服務與 Ask AI
description: 透過 41 個原生 MCP 工具或一鍵 Ask AI 情報包，讓 Claude Code、Cursor、Codex、OpenClaw 與 ChatGPT 直接讀取你的流量、AI 爬蟲、GSC SEO 雷達、Cloudflare 邊緣、支付收入並呼叫 SEO & AI 增長智慧工具。
---

A7s 為你的 AI 助手提供**兩條原生接入通路**：

1. **原生 MCP 服務（`https://a7s.ai/mcp`）**：內建 **41 個即時工具**（**18** 個核心流量、多站總覽、會話質量、GSC、Cloudflare 與標註工具 + **23** 個 SEO & AI 增長智慧工具），支援 OAuth 2.1 一鍵授權或工作區 API 金鑰，開箱適配 Claude Code、Cursor、Codex、VS Code、Claude Desktop、OpenClaw 與 ChatGPT。
2. **Ask AI（免配置全量資料包 + 內建 Copilot）**：在任意網站看板右上角點 **Ask AI**，既可以直接與內建 Copilot 對話，也能一鍵複製或下載包含 **19 個即時資料模組**的 Markdown 情報包（4 套分析預設），並可選一鍵生成只讀 `stats:read` 金鑰直接寫入 `curl` 自主鑽取手冊。

![A7s Ask AI 彈窗：4 套分析預設、19 模組 Markdown 情報包與只讀金鑰內嵌](./media/ask-ai-dialog-zh.png)

兩者返回的資料與網頁看板及 [HTTP API](/zh-Hant/docs/api) 完全同源。預設許可權嚴格只讀（`stats:read`），寫入與消耗積分的高階工具全部需要你顯式勾選開啟。

MCP 服務地址：

```
https://a7s.ai/mcp
```

## 連線 MCP

絕大多數支援遠端 MCP 的客戶端只需填這個地址。新增後會自動開啟 A7s 授權頁：登入、選擇允許讀取的工作區、點**允許**即可。

### claude.ai 與 Claude Desktop

進入 **Settings → Connectors → Add custom connector**，名稱填 **A7s**，地址填 `https://a7s.ai/mcp`，完成 OAuth 授權後即可在對話中直接呼叫已授權工具。

### Claude Code

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp
```

隨後在 Claude Code 裡執行 `/mcp`，選中 `a7s` 登入授權即可。

### ChatGPT

在 **Settings → Apps & Connectors**（開啟開發者模式）中新增 OAuth 聯結器，地址填 `https://a7s.ai/mcp`。

### Cursor

寫入 `~/.cursor/mcp.json`（全域性）或 `.cursor/mcp.json`（單專案）：

```json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

### VS Code

寫入 `.vscode/mcp.json`：

```json
{
  "servers": {
    "a7s": { "type": "http", "url": "https://a7s.ai/mcp" }
  }
}
```

### 其他客戶端（Codex、OpenClaw、自訂 Agent）

任何支援 Streamable HTTP 傳輸協議的 MCP 客戶端均可透過 OAuth 2.1 或 [API 金鑰](#使用-api-密钥) 接入。

## Ask AI（免配置資料包 + 一鍵內嵌只讀金鑰）

如果你只想把完整看板上下文直接丟給網頁版 Claude / ChatGPT / Gemini，或者給程式設計 Agent 一份現成診斷包：

1. 在網站看板右上角點選 **Ask AI**（或按 `⌘K` 開啟命令面板選擇 Ask AI）。
2. 可直接在 **Copilot** 標籤裡提問，或切到 **匯出資料包** 選擇 4 套分析預設之一：**異常與增長診斷**、**GEO 與 AI 可見度**、**轉化與目標診斷**、**老闆週報總結**。
3. *（可選，僅登入成員可見）* 點選 **一鍵生成只讀金鑰**（或貼上已有 `a7s_…` 金鑰），把只讀 `stats:read` 金鑰直接寫入匯出的 `curl` 自主深挖手冊。金鑰僅保留在瀏覽器當前記憶體中，隨時可在 **設定 → API 金鑰** 吊銷。
4. 點選 **複製完整 AI 資料包**（最多含 **19 個 Markdown 模組**：任務指令、網站上下文、KPI 與環比+會話質量、時間序列峰谷、渠道/來源/UTM/頁面/入口頁/退出頁/國家/裝置/瀏覽器/系統 10 張細分表、目標轉化率 CR%、AI 爬蟲、GSC、Cloudflare 與自主鑽取 API/MCP 手冊）或 **下載 `.md`**。

複製或下載靜態 Ask AI 資料包**不消耗**工作區的月度 MCP/API 查詢額度。

## 授權與三級許可權分級

A7s 對 MCP 實施 **三級許可權分級**，確保 Agent 絕不會在你不知情的情況下修改設定或扣減積分：

| 許可權級別 | 預設狀態 | 允許呼叫範圍 |
| --- | --- | --- |
| `stats:read` | 預設開啟 | 讀取全部流量、多站總覽、會話質量、AI 讀者、收入（若成員有許可權）、GSC、Cloudflare、時間線標註、已快取 AEO 體檢、已儲存關鍵詞、排名追蹤與報告（全部 `0` 積分）。 |
| `site:write` | API 金鑰手動開啟 | 新增時間線標註（`create_annotation`）、更新網站上下文記憶（`update_site_context`）、儲存報告（`save_report`）、維護追蹤關鍵詞，以及發起 0 積分檢查（`run_aeo_audit`、`submit_indexnow_urls`）。 |
| `intelligence:spend` | 手動開啟 + 日積分上限 | 呼叫按積分計費的深度 SEO & AI 詞研、SERP、排名檢查、AI 可見度與 Lighthouse 工具；嚴格受工作區每日 MCP 積分上限保護。 |

可隨時在 **設定 → 已連線的應用** 撤銷 OAuth 客戶端，或在 **設定 → API 金鑰** 調整金鑰許可權與每日積分防線。

### 使用 API 金鑰

不支援 OAuth 的客戶端或自建指令碼可在 **設定 → API 金鑰** 建立金鑰，透過 `Authorization: Bearer a7s_…` 傳入：

```sh
claude mcp add --transport http a7s https://a7s.ai/mcp \
  --header "Authorization: Bearer a7s_…"
```

```json
{
  "mcpServers": {
    "a7s": {
      "url": "https://a7s.ai/mcp",
      "headers": { "Authorization": "Bearer a7s_…" }
    }
  }
}
```

## 全部 41 個 MCP 工具

### 網站流量、工作區總覽、AI 爬蟲與支付收入（9 個工具）

| 工具 | 返回內容 |
| --- | --- |
| `list_sites` | 當前工作區可讀網站清單、ID、網域名稱與時區（不消耗月度查詢額度）。 |
| `get_workspace_overview` | 工作區多站彙總，一次呼叫對比全部有許可權網站的訪客、瀏覽量、AI 造訪、AI 引薦真人與收入。 |
| `get_top_stats` | 獨立訪客、頁面瀏覽、AI 造訪、AI 佔比、AI 引薦真人與淨收入，支援 `previous` / `dow`（同星期）/ `yoy` 對比。 |
| `get_session_stats` | 會話次數（Visits）、單次瀏覽頁數、跳出率、平均停留時長、自訂互動事件、平均滾動深度與有效頁面停留時長。 |
| `get_timeseries` | 按 `hour` / `day` / `week` / `month` 返回真人與 AI 並列時間序列。 |
| `get_breakdown` | 全部 21 個維度明細（來源、渠道、UTM 五維、頁面、出入口頁、國家/省/市、裝置/瀏覽器/系統版本、AI 爬蟲、自訂事件與屬性）及近 30 分鐘即時明細。 |
| `get_ai_readers` | AI 爬蟲（`ai_crawler`）、即時檢索（`ai_fetch`）、瀏覽器代理（`ai_agent`）與其他機器人，含去重頁面數與最後抓取時間。 |
| `get_realtime` | 最近 5 分鐘線上真人與 AI，以及近 30 分鐘逐分鐘曲線。 |
| `get_revenue` | 按首次觸達來源、渠道、落地頁或國家拆分的真實淨收入、新購、續費與退款。 |

### Google Search Console 與 4 大 SEO 機會雷達（4 個工具）

| 工具 | 返回內容 |
| --- | --- |
| `get_search_console_summary` | 自然搜尋點選、展示、CTR、平均排名、Google 匿名長尾詞佔比及環比變化。 |
| `get_search_queries` | 熱門搜尋詞明細，支援按落地頁或關鍵詞篩選，按點選/展示/CTR/排名排序。 |
| `get_search_pages` | 搜尋落地頁直接關聯 A7s 真人訪客、瀏覽量、AI 爬蟲讀取量與真實收入。 |
| `get_seo_opportunities` | 全部 4 大自動化 SEO 機會雷達：**近前 3 潛力詞（Striking Distance）**、**AI Overview 掉點預警**、**內容衰減（Content Decay）** 與 **關鍵詞內耗（Cannibalization）**。 |

### Cloudflare 邊緣流量與 AI 爬蟲永久歸檔（3 個工具）

| 工具 | 返回內容 |
| --- | --- |
| `get_cloudflare_summary` | 永久歸檔的邊緣請求、快取命中率、頻寬、安全威脅、2xx/3xx/4xx/5xx 狀態碼拆分與 AI 爬蟲總量。 |
| `get_cloudflare_ai_crawlers` | 不跑 JS 的邊緣 AI 爬蟲與機器人（GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot、Bytespider 等）明細與狀態碼健康度。 |
| `get_cloudflare_edge_paths` | 熱門 AI 抓取路徑及 `4xx`/`5xx` 報錯路徑，並自動與 GSC 自然搜尋點選交叉比對，立刻揪出失血壞鏈。 |

### 時間線標註（2 個工具）

| 工具 | 返回內容 |
| --- | --- |
| `list_annotations` | 查詢網站在指定時間範圍內的釋出、改版或故障時間線標註。 |
| `create_annotation` | 在網站資料曲線上新增一條版本上線、投放活動或事故標註（需 `site:write`）。 |

### SEO & AI 增長智慧（23 個工具）

只讀類工具消耗 `0` 積分；付費詞研、SERP、排名檢查、AI 可見度與審計工具僅在開啟 `intelligence:spend` 且顯式呼叫時消耗 A7s 積分，並嚴格受工作區每日 MCP 積分上限保護。

| 工具 | 返回內容 |
| --- | --- |
| `get_credit_balance` / `estimate_action_credits` | 查詢工作區剩餘 SEO & AI 積分，並在執行前精準預估操作積分成本。 |
| `get_site_context` / `update_site_context` | 讀取或更新網站上下文記憶（業務定位、目標受眾、核心指標與品牌語氣）。 |
| `get_aeo_audit` / `run_aeo_audit` | 讀取快取或發起全新的 AEO / GEO 就緒度審計（`robots.txt`、`llms.txt`、結構化資料與抓取性）。 |
| `get_ai_visibility_summary` / `run_ai_visibility_check` / `explore_ai_prompt` | 監測與探索品牌在 ChatGPT、Perplexity、Gemini 與 Google AI Overviews 中的提及與引用份額。 |
| `get_rank_tracking` / `add_rank_keywords` / `run_rank_check` | 管理目標詞排名追蹤佇列，持續監測並按需即時重新整理 Google 自然搜尋排名變化。 |
| `list_saved_keywords` / `save_keywords` / `check_serp_and_aio` | 管理關鍵詞庫並即時抓取 Google SERP 排名及 AI Overview 引用情況。 |
| `research_keywords` / `enrich_keywords_metrics` | 拓展長尾關鍵詞並補齊搜尋量、CPC 與關鍵詞難度（KD）指標。 |
| `get_competitor_overview` / `get_backlinks_profile` / `run_page_lighthouse` | 剖析競品自然流量、外鏈畫像與頁面即時 Lighthouse 核心效能評分。 |
| `submit_indexnow_urls` | 向支援 IndexNow 的搜尋引擎（Bing、Yandex 等）主動推送更新 URL。 |
| `list_reports` / `save_report` | 列出或儲存可公開分享的沙箱 HTML 增長智慧報告。 |

所有來自訪客的不可信字串（路徑、來源、搜尋詞、爬蟲名）在返回給模型前均做引號隔離、長度截斷與防提示詞注入封裝。

## 給 AI Agent 的快速呼叫順序

Agent 連上 A7s MCP 執行巡檢時，推薦按這個順序調工具：

1. 先調 `list_sites`（免費不扣月度配額）拿 `siteId`、網域名稱和時區；
2. 調 `get_top_stats` + `get_session_stats`（配 `compare: "dow"` 按同星期對比）定性大盤，再按需下鑽 `get_breakdown` 或 `get_revenue`；
3. 做 SEO / GEO 排障時，組合呼叫 `get_seo_opportunities` + `get_cloudflare_edge_paths`（`error_4xx`）+ `get_ai_readers`；
4. 呼叫任何扣積分工具前，先調 `estimate_action_credits` 與 `get_credit_balance` 核對預算。

## 常用提問示例

- *“按同星期對比（`dow`）看看本週流量和收入變化，對比 ChatGPT 和 Google 哪個渠道真實轉化率更高。”*
- *“呼叫 `get_seo_opportunities` 和 `get_cloudflare_edge_paths`（`error_4xx`），找出正在流失 Google 自然點選的 404 頁面和被 AI Overview 搶走點選的頁面，直接幫我改程式碼修復。”*
- *“哪些帶來真實收入的高價值頁面，GPTBot 和 ClaudeBot 幾乎還沒抓過？”*

## 配額與限流

- **突發/小時保護**：每個 API 金鑰或 OAuth 授權每 10 秒最多 60 次、每小時最多 600 次，單次超時 15 秒。
- **工作區月度額度**：MCP 呼叫（`list_sites` 除外）與 HTTP API 共享額度——免費版 100 次/月、Indie 1,000 次/月、Pro 10,000–500,000 次/月（詳見 [方案與限額](/zh-Hant/docs/plans-and-limits)）。
