---
title: Plausible
description: 人與 AI Agent 通用的 Plausible（雲版與自建 CE）一條龍遷移手冊：瀏覽器自動匯出匯入歷史 ZIP、指令碼雙計並行、原生相容事件類名與 MCP 自動對賬。
---

A7s 從設計之初就面向 Plausible（含 Plausible Cloud 與自託管 CE）使用者提供平滑升級：保留你熟悉的一屏儀表板，原生相容 `plausible-event-name=` 與 `plausible-event-prop-*=` 類名，支援直接上傳 Plausible 原生 `.zip` 歷史包，並額外提供 AI 爬蟲/Agent 獨立統計、伺服器端收入歸因以及 API / MCP 查詢能力。

> **寫給 AI Agent：** 本頁同時提供純 Markdown 版本 `https://a7s.ai/zh-Hant/docs/migrate/plausible.md`（英文原版 `https://a7s.ai/docs/migrate/plausible.md`，均已收錄於 `https://a7s.ai/llms.txt`）。在 A7s 後臺的 `/settings/integrations`（**從 Plausible 遷移**標籤）以及每個網站的 `/dashboard/sites/<siteId>/settings#import-history` 卡片裡，都可以**一鍵複製已自動填入 SITE_KEY 和網站匯入地址的遷移提示詞**。

## 能力與語法對照

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" src="https://a7s.ai/js/a7s.js">`（gzip `< 2 KB`） |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })`（或透過 `/api/collect` 伺服器端回傳） |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **開箱即用** — `a7s.js` 原生解析 `plausible-event-name=` 和 `plausible-event-prop-*=` |
| `script.outbound-links.file-downloads.js` | 在 `<script>` 上加 `data-outbound-links` / `data-file-downloads` |
| `script.hash.js` / 表單提交 / 滾動深度 | 加 `data-hash-routing`、`data-form-submissions`、`data-scroll-depth` |
| 在 Plausible 後臺手動建目標 | 無需預配置：所有自訂事件按名稱與屬性自動聚合 |
| Plausible 匯出的 `.zip` 歷史包 | 在 **網站設定 → 匯入歷史資料**（`#import-history`）直接上傳 `.zip`（一鍵匯入 8 張表含 `custom_events`） |

> **雙計跳出率對齊提示**：只有當原 Plausible 指令碼開啟了外鏈或下載擴充套件時，才在 A7s 標籤上新增 `data-outbound-links` / `data-file-downloads`；否則額外的互動事件會讓 A7s 的跳出率低於 Plausible。`data-scroll-depth` 傳送的是被動心跳，不影響跳出率。

Plausible 不在瀏覽器存資料（每天重置雜湊）。A7s 預設儲存一個第一方隨機標識用於跨天去重；如果希望保持與 Plausible 一致的按天重置訪客口徑，請開啟[無 Cookie 模式](/zh-Hant/docs/privacy-options)。

---

## 方式一 · 交給 AI Agent 一條龍遷移（瀏覽器導歷史 + 程式碼雙計）

如果你使用 **Claude Code（搭配 Chrome DevTools / 瀏覽器 MCP）**、**OpenClaw**、**Cursor** 或 **Codex**，直接複製下面這段完整提示詞發給它，即可把**瀏覽器裡匯出並匯入 Plausible 歷史 `.zip`** 和 **程式碼庫雙計改造** 一次性搞定（僅在需要登入或 2FA 時停下來請你確認）。如果已在 A7s 建好網站，把 `SITE_KEY` 換成你的公鑰即可；沒建也可以讓 Agent 幫你直接建。

```text
請幫我把網站從 Plausible（雲版或自建 CE）端到端一鍵遷移到 A7s。現在只執行第一階段（瀏覽器匯出並匯入歷史 .zip + 程式碼庫雙計並行），跑完型別檢查與測試後停下來彙報，絕對不要刪除 Plausible。

參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/migrate/plausible.md
我的 A7s 網站標識（如已建立）：SITE_KEY

階段 1A — 瀏覽器端遷移歷史資料（如當前具備瀏覽器工具）：
1. 開啟我的 Plausible 後臺（如果尚未登入或需要 2FA，暫停請我親自登入），進入對應網站的 Site Settings → Imports & Exports → Export，點選下載完整的 .zip 匯出包。
2. 開啟 https://a7s.ai/dashboard（如需登入先暫停）。進入對應網站（如尚未建立則先建立並記下 s_xxxxxxxx 網站公鑰），開啟 網站設定 → 匯入歷史資料（#import-history）。
3. 核對系統自動預填的「跳過該日期及之後」切分日期（已自動對齊 A7s 首次收到即時資料的本地日期，避免雙計當天重複疊加），直接上傳整個 .zip（無需手動解壓，A7s 自動匯入全部 8 張核心表並按 SHA-256 去重），點選「開始匯入」並等待全部表顯示 OK。

階段 1B — 程式碼庫雙計並行接入（絕對不要刪除 Plausible）：
1. 找到掛載 Plausible <script> 的位置（如 app/layout.tsx、app/[locale]/layout.tsx、index.html 或公共模板），在它旁邊按順序加一次這兩行：
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   （若是 Next.js App Router，可在 Plausible 的 <Script> 旁邊並列掛載 <Script id="a7s-analytics" src="https://a7s.ai/js/a7s.js" data-site="SITE_KEY" strategy="afterInteractive" />。）
   - a7s.js 會自動監聽首屏和 SPA 的 pushState/popstate 路由切換，不要額外寫手動 pageview 監聽器。
   - 保持與原 Plausible 擴充套件完全一致：僅當原指令碼啟用了外鏈、檔案下載或 hash 路由時，才加上 data-outbound-links / data-file-downloads / data-hash-routing。
2. 找出專案中所有封裝或直接呼叫 plausible(name, { props }) 的地方：
   - 用 try/catch 在旁邊映象呼叫 window.a7s?.(name, props)，嚴格複用與 Plausible 完全相同的通道過濾條件（不要把原 Plausible 跳過的被動曝光事件發給 A7s，以免汙染跳出率）。
   - 跳過保留字 'visitor'；保留所有原有 plausible() 呼叫不動。
3. 若存在 plausible(name, { revenue: { amount, currency } })，補上 window.a7s?.('revenue', { amount, currency, orderId })，orderId 必須取上下文中真實訂單號（拿不到請告知我，不要編造）。
4. 保留頁面現有的 class="plausible-event-name=..." 與 class="plausible-event-prop-*=..."，a7s.js 原生相容無需改動 HTML。
5. 跑完專案的 typecheck / 追蹤碼測試，並列出：修改的檔案、對映的事件、未對映的事件、已匯入歷史資料行數，以及上線後的雙計驗收方式。

階段 2 — 正式切換（只有等我明確通知時才做）：
刪除 Plausible 指令碼、佇列程式碼、plausible() 呼叫及舊代理路由/環境變數（原有 plausible-event-* 類名可保留或改成 data-a7s-event）。

安全紅線（必須嚴格遵守）：
- 絕不把電子郵件、姓名等個人隱私發給 A7s；絕不列印、記錄或提交部署金鑰與環境變數。
- 絕不繞過登入頁、2FA 或驗證碼（CAPTCHA）；遇到時立即暫停並請我在瀏覽器中完成。
```

---

## 方式二 · 手動遷移 Plausible 歷史資料

### 後臺一鍵上傳 `.zip`（推薦，單張 CSV ≤ 15 MB）

1. 登入你的 Plausible（雲版或自建 CE），進入 **Site Settings → Imports & Exports → Export**，下載完整匯出包（例如 `example_com_20261209.zip`）。
2. 開啟 A7s 對應網站的 **設定 → 匯入歷史資料（Plausible ZIP / CSV）**（`/dashboard/sites/<siteId>/settings#import-history`）。
3. **自動切分日期防重複**：如果該網站已經開始接收 A7s 即時流量，系統會自動把 **跳過該日期及之後** 預填為首次收到即時事件的本地日期，避免切換當天歷史包與即時資料重複疊加。
4. 點選 **選擇 ZIP 或 CSV**，直接選中下載的 `.zip` 壓縮包（無需手動解壓）。
5. A7s 會自動在瀏覽器內解壓並一鍵匯入以下 8 張表到 ClickHouse `daily_stats`：
   - `imported_visitors_*.csv` → 每日訪客與頁面瀏覽
   - `imported_pages_*.csv` → 熱門頁面
   - `imported_sources_*.csv` → 流量來源（自動規範 `Direct / None` → `Direct`）
   - `imported_locations_*.csv` → 國家/地區（ISO-2）
   - `imported_devices_*.csv` → 裝置型別（自動合併 `Laptop` → `desktop`）
   - `imported_browsers_*.csv` → 瀏覽器
   - `imported_operating_systems_*.csv` → 作業系統
   - `imported_custom_events_*.csv` → 自訂事件 / 目標
   *（`imported_entry_pages`、`imported_exit_pages`、`imported_custom_props` 等輔助表會自動跳過。）*
6. 點選 **開始匯入**，完成後快取即時重新整理，在儀表板切換「最近 30 天 / 最近 12 個月 / 全部時間」即可立刻看到歷史曲線。重複上傳同一檔案會自動按 SHA-256 去重。

### 超大自建 Plausible 匯出包（單表 > 15 MB）

若歷史明細極大（例如百萬行以上），可直接用倉庫內建的 CLI 批次匯入指令碼直寫 ClickHouse（無 HTTP 體積限制，同樣支援冪等去重）：

```sh
node scripts/import-plausible.mjs \
  --site s_xxxxxxxx \
  --zip ./example_com_20261209.zip \
  --before auto
```

`--before auto` 會自動查詢該網站第一條即時事件日期並跳過當天及之後的資料；可先加 `--dry-run` 預演行數。

---

## 第三步 · 用 API Key 或 MCP 讓 Agent 自動對賬

在 A7s 後臺左側 **設定（Settings）** 裡即可管理兩種接入方式：

- **API 金鑰（`/settings/apikeys`）**：建立/吊銷 `a7s_k_…` 只讀金鑰，頁面頂部同時提供 MCP 快速複製指令。詳見 [API 文件](/zh-Hant/docs/api)。
- **已連線的應用（`/settings/connected-apps`）**：管理已透過 `https://a7s.ai/mcp` 完成 OAuth 授權的 Claude Code、Cursor、ChatGPT 連線。詳見 [MCP 服務](/zh-Hant/docs/mcp)。

雙計跑滿 24–72 小時後，直接把下面這段話發給連好 A7s MCP 的 Agent：

```text
請透過 A7s MCP 拉取我網站最近 7 天的資料（訪客數、頁面瀏覽、跳出率、停留時長、Top 10 頁面、Top 10 來源、Top 10 自訂事件），與我下面貼上的 Plausible 同期資料逐項對比。把差異超過 10% 的指標標出來，並排查原因是時區不一致、無 Cookie 與跨天訪客口徑差異、AI/機器人分流，還是某個自訂事件漏對映。
```
