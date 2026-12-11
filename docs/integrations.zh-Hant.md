---
title: 資料整合（GSC / Cloudflare / GA4 / 支付）
description: 接入 Google Search Console、Cloudflare、Google Analytics 4 與 Waffo / Stripe / Creem / Dodo Payments —— 支援手動操作，或複製一段提示詞交給 AI Agent 自動操作瀏覽器完成。
---

在 **設定 → 資料整合**（`/settings/integrations`）一次性連線外部資料來源，即可自動匹配並同步到工作區下的所有網站。所有聯結器均只申請最小隻讀許可權或使用簽名驗證的 Webhook。

| 整合 | 授權方式 | 解鎖的資料能力 | 同步頻率與歷史範圍 |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth（`webmasters.readonly` 只讀） | 搜尋點選、展示、CTR、平均排名、熱門關鍵詞與頁面、4 類 SEO 機會雷達 | 繫結秒級拉取近 30 天；2–3 分鐘內自動回補滿 16 個月；每日定時更新（Google 延遲 24–48 小時） |
| [Cloudflare](#cloudflare) | 只讀 API Token（`Zone:Read`、`Analytics:Read`） | 邊緣流量、快取命中率、4xx/5xx 報錯路徑、已驗證 AI 爬蟲與 Agent 抓取 | 每 6 小時自動同步；Free 方案在 A7s 永久歸檔 24h 爬蟲 / 30 天邊緣資料；付費方案自動回補 365 天邊緣 + 7 天爬蟲 |
| [Google Analytics 4](#google-analytics-4) | Google OAuth（`analytics.readonly` 只讀） | 歷史訪客、瀏覽量、來源渠道、國家/地區、裝置與著陸頁 | 一鍵匯入，自動識別切分日期避免與 A7s 即時統計重複計數 |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | 驗籤 Webhook + 生產 API Key（Waffo 零金鑰 RSA；Waffo/Dodo 自動註冊 Webhook） | 淨收入、新購 vs 續費、退款、多幣種分佈與分渠道歸因收入 | Webhook 即時入賬 + 投遞診斷面板 + 365 天曆史回補與每 6 小時自動對賬 |

> **寫給 AI Agent：** 本頁同時提供純 Markdown 版本，地址為 `https://a7s.ai/zh-Hant/docs/integrations.md`（英文原版 `https://a7s.ai/docs/integrations.md`，均已收錄於 `https://a7s.ai/llms.txt`）。在 A7s 後臺的 `/settings/integrations` 頁面頂部，還提供**已自動填入你當前網站列表與設定直達連結**的一鍵複製提示詞入口。

## 交給 AI Agent 自動操作瀏覽器接入

如果你使用 **Claude Code（搭配 Chrome DevTools / 瀏覽器 MCP）**、**OpenClaw**、**Cursor**、**Codex** 或任何能控制瀏覽器的 AI Agent，複製下面這段提示詞直接發給它，即可自動完成全部連線與校驗。只有遇到登入、帳號選擇或二次驗證（2FA）時，Agent 才會停下來請你親自操作。

```text
請幫我在瀏覽器裡完成 A7s 工作區的資料整合接入。

參考文件（純 Markdown）：https://a7s.ai/zh-Hant/docs/integrations.md
工作區整合中心：https://a7s.ai/settings/integrations

執行步驟：
1. 在瀏覽器開啟 https://a7s.ai/settings/integrations。如果我尚未登入 A7s，先暫停並請我完成登入。檢視當前工作區裡的所有網站以及哪些整合已經連線。
2. 接入 Google Search Console：
   - 點選「連線 Google Search Console」。
   - 如果 Google 頁面需要選擇帳號、登入或二次驗證，暫停讓我操作。
   - 確認只讀授權（webmasters.readonly）。跳回 A7s 後，系統會自動繫結匹配的現有網站並啟動 16 個月曆史回補。
   - 檢查工作區網站列表，若有未自動匹配的網站，幫我選對對應屬性並儲存。
3. 接入 Cloudflare（邊緣流量與 AI 爬蟲）：
   - 開啟 Cloudflare 官方預填的只讀 API Token 模板連結（僅含 Zone:Read 和 Analytics:Read，覆蓋所有網站）：
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - 若 Cloudflare 需要登入或人機校驗，暫停讓我親自完成。
   - 依次點選「Continue to summary」→「Create Token」→ 複製生成的 Token，回到 A7s 的 Cloudflare 區塊貼上並提交（如果某個網站在另一個 Cloudflare 帳號下，可直接開啟該網站的 /dashboard/sites/<siteId>/settings#cloudflare 貼上第二個 Token）。
   - 儲存成功後，立刻關閉顯示明文 Token 的 Cloudflare 標籤頁。
4. 接入 Google Analytics 4（可選歷史資料匯入）：
   - 在 /settings/integrations#ga4 點選「連線 Google Analytics」並完成只讀授權。
   - 對需要匯入歷史資料的網站，開啟 /dashboard/sites/<siteId>/settings#ga4-import，核對自動匹配的 GA4 屬性和「跳過該日期及之後的資料」切分日期（防止與 A7s 即時資料重複），然後點選「匯入 GA4 歷史資料」。
5. 接入支付收入（Waffo Pancake / Stripe / Creem / Dodo Payments）：
   - Waffo Pancake：可在 /settings/integrations#payments 點選「新增 Waffo 帳號」，一次性填入 Merchant ID 和生產環境 Private Key，系統會自動匹配工作區下的全部 Waffo Store、自動註冊 Webhook 並回補 365 天曆史收入；若選擇免金鑰純 Webhook 模式，開啟單站 /dashboard/sites/<siteId>/settings#payments → Waffo 標籤，直接點「啟用 Waffo Webhook（無需金鑰）」（A7s 內建 Waffo 官方 RSA 公鑰自動驗籤），把 URL 粘到 Waffo 後臺並勾選 `order.completed`、`subscription.payment_succeeded`、`refund.succeeded`。
   - Dodo Payments：開啟單站 /dashboard/sites/<siteId>/settings#payments → Dodo Payments 標籤，填入生產 Live API Key 儲存即可自動註冊 Webhook、儲存 Standard Webhooks `whsec_` 簽名金鑰並回補 365 天曆史；也可純 Webhook 模式訂閱 `payment.succeeded` 與 `refund.succeeded`。
   - Stripe / Creem：開啟單站 /dashboard/sites/<siteId>/settings#payments，填入生產 API Key（Stripe 預填只讀受限 Key 連結：https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read）即可自動回補 365 天曆史並每 6 小時同步，同時配置 Webhook URL + 簽名金鑰實現即時入賬。
   - 如果本次會話開啟了我的網站程式碼倉庫，也請在建立結賬會話時補充 `metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }`（若後端有 metadata 白名單，請一併放行 `a7s_visitor_id`），以便按來源渠道歸因收入。
6. 核驗面板資料：
   - 開啟已連線網站的儀表板確認資料正常；檢視 Google Search Console 時請把時間範圍切到「近 7 天」或「近 30 天」（Google 自身有 24–48 小時延遲）。
   - 最後給我一份簡潔清單：哪些網站和整合已連好並同步，哪些還需我手動補齊。

安全紅線（必須嚴格遵守）：
- 絕不在對話輸出、日誌或程式碼檔案裡列印、回顯、記錄任何 Cloudflare Token、Stripe Key 或 Webhook 金鑰。
- 絕不繞過登入頁、二次驗證（2FA）或驗證碼（CAPTCHA）；遇到時立即暫停並請我在瀏覽器裡完成。
```

## Google Search Console

連線 Google Search Console 後，每個網站面板都會直接展示自然搜尋點選量、展示量、平均 CTR、平均排名、熱門查詢詞、熱門著陸頁，以及 4 項 SEO 增長機會雷達（**高展示低點選**、**衝刺首頁詞**、**下滑預警詞**、**關鍵詞內耗**）。

### 手動配置步驟

1. 開啟 `/settings/integrations`（或進入單個網站的 **設定 → Google Search Console**，直達錨點 `/dashboard/sites/<siteId>/settings#gsc`）。
2. 點選 **連線 Google Search Console**。
3. 選擇擁有網站許可權的 Google 帳號，確認授予僅限只讀的 `webmasters.readonly` 許可權。
4. 跳回 A7s 後，系統會自動匹配工作區內的已有網站（含已填寫的**別名網域名稱**），無需額外點選即完成繫結並開始同步。
5. 如果你的網站分散在多個 Google 帳號下，點選 **連線另一個 Google 帳號** 即可疊加；也可以展開 **匯入未新增的網站**，一鍵把 GSC 中的已驗證網域名稱建立為 A7s 網站。

### 時間篩選與歷史回補說明

- **Google 24–48 小時資料延遲：** Search Console 不會即時產出當天資料，因此面板選「今天」通常暫無 GSC 資料；切換到 **近 7 天**、**近 30 天** 或更長區間即可檢視。
- **16 個月自動回補：** 繫結後幾秒內先同步最近 30 天，隨後後臺會自動連續回補滿 Google 保留的 16 個月曆史（約 2–3 分鐘完成）。
- **日常更新：** 已繫結網站每日自動增量同步，也隨時支援點選 **立即同步**。

## Cloudflare

接入 Cloudflare 後，A7s 可以直接看到**不執行 JavaScript 的真實邊緣請求**：已驗證 AI 爬蟲與搜尋 Agent（`GPTBot`、`ClaudeBot`、`PerplexityBot`、`OAI-SearchBot`、`Google-Extended` 等）、搜尋引擎蜘蛛、快取命中率、頻寬消耗以及 `4xx`/`5xx` 異常報錯路徑。

### 手動配置步驟

1. 開啟 `/settings/integrations` 找到 **Cloudflare** 區塊，或直接前往網站設定 `/dashboard/sites/<siteId>/settings#cloudflare`。
2. 點選 **建立只讀 Token**，跳轉到 Cloudflare 官方預填模板（嚴格限定 `Zone:Read` 和 `Analytics:Read` 兩項只讀許可權，覆蓋所有網域名稱）：
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s 無法修改你的 DNS、防火牆規則、Workers 或任何網站配置。
3. 在 Cloudflare 頁面依次點選 **Continue to summary** → **Create Token** → **Copy**。
4. 回到 A7s 貼上 Token 並點選 **連線 Token**，匹配的網站將自動繫結並開始同步。
5. **多 Cloudflare 帳號支援：** 如果某網站網域名稱位於另一個 Cloudflare 帳號，直接在該網站的 **設定 → Cloudflare**（`#cloudflare`）中貼上第二個只讀 Token 即可，一個工作區可同時掛載多個 Cloudflare Token。

### 時間篩選與方案保留差異

- **Free 免費版網域名稱：** Cloudflare GraphQL API 對 Free 網域名稱僅保留 **24 小時** 自適應爬蟲/報錯明細與 **30 天** 邊緣日彙總。A7s 會每 6 小時自動快照並永久沉澱到 ClickHouse，從接入當天起歷史資料會持續累積，不再丟失。
- **Pro / Business / Enterprise 付費網域名稱：** 接入後 A7s 自動回補最長 **365 天** 邊緣彙總與 **7 天** 自適應 AI 爬蟲及 `4xx`/`5xx` 路徑明細，並持續每 6 小時歸檔。

## Google Analytics 4

一鍵匯入 Google Analytics 4 歷史流量，讓網站長期趨勢圖無縫銜接遷移前的歷史資料與遷移後的 A7s 即時統計。

### 手動配置步驟

1. 在 `/settings/integrations#ga4` 點選 **連線 Google Analytics**（僅申請只讀許可權 `analytics.readonly`）。
2. 進入要匯入歷史資料的網站設定：`/dashboard/sites/<siteId>/settings#ga4-import`。
3. 確認自動匹配好的 GA4 屬性（支援主網域名稱與**別名網域名稱**匹配）。
4. 核對日期區間與 **跳過該日期及之後的資料**（切分日期）：
   - A7s 會自動檢測該網站最早產生原生追蹤碼資料的日期，自動填入切分日期，並將預設匯入區間設為切分前的 2 年。
   - 切分日期及之後的日期會自動跳過，避免與 A7s 即時資料重複計數。
5. 點選 **匯入 GA4 歷史資料**。匯入支援冪等重跑——重複匯入同一區間只會覆蓋該區間的 GA4 歷史記錄，不會重複累加。

如果還需要把網站程式碼裡的 `gtag.js` 遷移為 A7s 統計指令碼，可參考 [從 Google Analytics 4 遷移](/zh-Hant/docs/migrate/google-analytics)。如果是從 Plausible 遷移，直接檢視 [從 Plausible 一鍵遷移](/zh-Hant/docs/migrate/plausible)（含 `.zip` 歷史包一鍵匯入與 AI Agent 一條龍提示詞）。

## Waffo, Stripe, Creem, Dodo Payments

直接連線支付閘道器，讓 A7s 自動記錄真實的支付成交、訂閱續費與退款，無需自己寫伺服器端上報程式碼。四大支付渠道均支援 **365 天曆史訂單回補**、**每 6 小時自動對賬**、**測試環境金鑰防誤填攔截**，以及網站設定內的 **即時 Webhook 投遞診斷面板**。

### Waffo Pancake 快捷接入（推薦）

Waffo Pancake 支援兩種接入方式：

- **方式一 · 工作區一鍵多店同步（自動裝 Webhook + 回補 365 天曆史）：**
  1. 在 `/settings/integrations#payments` 點選 **新增 Waffo 帳號**，填入你的 **Merchant ID**（`MER_…`）和 **生產環境 API Private Key**（A7s 僅用於只讀 GraphQL 同步和註冊 Webhook，AES-256-GCM 加密儲存）。
  2. A7s 會自動列出該商戶號名下的所有 Store，並自動匹配工作區網站（如 `raphael.app` ↔ `Raphael`、`yeri.ai` ↔ `Yeri`）。
  3. 匹配成功的網站會自動註冊生產 Webhook 並立即啟動 **365 天曆史訂單與退款回補**（自動根據 `periodNumber` 準確區分新購與續費），同時每 6 小時自動對賬；其餘網站可在列表下拉框一鍵繫結。
- **方式二 · 零金鑰純 Webhook 模式（無需提供 API 私鑰）：**
  1. 進入單個網站的 `/dashboard/sites/<siteId>/settings#payments`，切換到 **Waffo** 標籤。
  2. 點選 **啟用 Waffo Webhook（無需金鑰）**——A7s 內建 Waffo 官方生產 RSA 公鑰（驗證 `X-Waffo-Signature: t=...,v1=...`），**不需要在 Waffo 後臺翻找或複製任何金鑰**。
  3. 複製該 URL 貼上到 Waffo 後臺的 Store Webhooks，勾選 `order.completed`、`subscription.payment_succeeded`、`refund.succeeded` 即可。

### Dodo Payments 快捷接入（自動註冊 Webhook + 365 天回補）

1. 進入單個網站的 `/dashboard/sites/<siteId>/settings#payments`，切換到 **Dodo Payments** 標籤。
2. 貼上你在 Dodo Payments 後臺生成的 **生產 Live API Key** 並點選 **儲存並連線**。
3. A7s 會自動在 Dodo Payments 建立 Webhook 端點（訂閱 `payment.succeeded` 與 `refund.succeeded`）、自動拉取並加密儲存 **Standard Webhooks** 簽名金鑰（`whsec_…`），並立即回補過去 **365 天** 的成功訂單與退款。
4. *（可選純 Webhook 模式）* 也可點選 **生成 Webhook 地址**，在 Dodo Payments 後臺手動新增並把 `whsec_…` 簽名金鑰貼上回 A7s。

### Stripe & Creem 配置步驟

1. 進入單個網站的 **設定 → 支付收入**（`/dashboard/sites/<siteId>/settings#payments`），切換到 **Stripe** 或 **Creem**。
2. 貼上生產環境 **Live API Key** 即可立即啟動 **365 天曆史回補** 與每 6 小時自動對賬（Stripe 推薦使用下方預填只讀受限 Key 連結；若 Key 具備 Webhook 寫許可權，A7s 還會自動註冊端點並儲存簽名金鑰）：
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
3. 如需開啟即時 Webhook（未自動註冊時），複製該網站專屬回撥 URL：
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   在支付平臺後臺新增端點並訂閱下表事件，再將簽名金鑰填回 A7s 儲存：

| 支付平臺 | 需要訂閱的事件 | 驗籤方式 | 歷史回補與自動對賬 |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **無需填寫**（內建官方 RSA 公鑰自動驗籤） | 365 天曆史回補 + 每 6 小時同步（支援工作區多店一鍵自動裝 Webhook） |
| **Stripe** | `invoice.paid`, `charge.succeeded`, `charge.refunded` | Webhook 簽名金鑰（`whsec_…`） | 365 天曆史回補 + 每 6 小時同步（只讀受限 API Key） |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Webhook 簽名金鑰（`whsec_…`，`creem-signature`） | 365 天曆史回補 + 每 6 小時同步（生產 API Key） |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks（`whsec_…`，填 API Key 時自動獲取） | 365 天曆史回補 + 每 6 小時同步（自動註冊 Webhook） |

4. 配置完成後，直接在頁面下方的 **最近 Webhook 投遞記錄** 診斷面板即可即時檢視每筆推送的驗籤狀態、入賬金額與歸因命中情況。

### 把收入歸因到具體來源渠道

若想看到每一筆訂單來自哪個搜尋詞、AI 助手或外鏈，只需在建立結賬會話時把 A7s 訪客 ID 寫進訂單 metadata：

```js
metadata: { a7s_visitor_id: window.a7s?.('visitor') ?? '' }
```

需要自訂伺服器端上報或前端感謝頁上報，請參閱 [收入統計](/zh-Hant/docs/revenue)。

## 常見問題排查

- **為什麼 Search Console 選「今天」沒有資料？** Google Search Console 天然有 24–48 小時延遲。切換到 **近 7 天** 或 **近 30 天** 即可看到資料（空狀態卡片裡也提供了快捷切換按鈕）。
- **為什麼 Cloudflare 免費版剛接入時只能看最近幾天？** Cloudflare Free 方案在邊緣側只保留 24 小時自適應爬蟲日誌。保持連線即可，A7s 每 6 小時自動歸檔入庫，從接入日開始長期積累。
- **為什麼某個網站沒有自動匹配到 GSC 屬性或 Cloudflare 網域名稱？** 可先在網站 **設定 → 基本資訊 → 別名網域名稱** 裡補充舊網域名稱或跳轉網域名稱，或在下拉框手動選擇對應項。
- **如何撤銷授權？** 隨時可在 `/settings/integrations` 解綁網站或斷開帳號（A7s 會立即刪除本地加密憑據），也可以在 Google 帳號安全中心撤銷授權或在 Cloudflare / Stripe 後臺刪除 API Token。
