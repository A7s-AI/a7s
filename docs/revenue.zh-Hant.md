---
title: 收入歸因
description: 零程式碼一鍵接入 Stripe、Creem、Waffo 或 Dodo Payments（含 365 天曆史回填），也支援前端或伺服器端介面上報每筆訂單。
---

當 A7s 收到經過核驗的付款，系統會把它關聯到付款的訪客，歸因到最初帶來這位訪客的來源、渠道、落地頁與國家/地區，並在看板裡直接展示淨收入、新購、續費、退款與客單價。

接入收入有**三種方式**：

1. **零程式碼原生支付聯結器（推薦）**：在 **網站設定 → 支付** 一鍵接入 **Stripe**、**Creem**、**Waffo Pancake** 或 **Dodo Payments**，自動註冊驗籤 Webhook、**回填過去 365 天曆史訂單**、每 6 小時自動對賬並附帶 **即時 Webhook 投遞檢查器**（Indie $9/月與 Pro 檔包含）。
2. **自訂伺服器端上報**：其他支付渠道可透過 `POST /api/collect` 上報已完成訂單、續費與退款。
3. **前端指令碼上報**：暫無後端 Webhook 時，可在支付成功頁呼叫 `a7s('revenue', ...)`。

一旦某個網站收到經過核驗的聯結器或伺服器端收入，A7s 會自動忽略瀏覽器端 `a7s('revenue')` 上報，防止他人在主控台偽造收入。

## 原生支付聯結器（Stripe / Creem / Waffo / Dodo Payments）

開啟 `/dashboard/sites/<siteId>/settings#payments` 選擇對應收款商：

| 支付渠道 | 自動化能力 | 歷史回填 |
| --- | --- | --- |
| **Waffo Pancake** | 零金鑰 RSA 驗籤 + 自動註冊 Webhook 與每 6 小時對賬 | 365 天（最高 25,000 筆） |
| **Dodo Payments** | 貼上 Live API Key → 自動註冊 `payment.succeeded` / `refund.succeeded` 並儲存 `whsec_…` | 365 天 + 每 6 小時同步 |
| **Stripe** | Webhook（`checkout.session.completed`、`invoice.paid`、`charge.refunded`）+ 可選只讀 Restricted Key | 365 天 + 每 6 小時同步 |
| **Creem** | HMAC-SHA256 驗籤 Webhook（`checkout.completed`、`subscription.paid`、`refund.created`）+ 可選 API Key | 365 天 + 每 6 小時同步 |

詳細配置步驟與一鍵瀏覽器 Agent 提示詞見 [資料整合](/zh-Hant/docs/integrations#waffo-stripe-creem-dodo-payments)。為了讓訂單自動歸因到首次來源渠道，請按下方說明在結賬後設資料中透傳 `a7s('visitor')`。

## 從瀏覽器上報

在確認支付成功的頁面上，每筆訂單呼叫一次：

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| 欄位 | 含義 |
| --- | --- |
| `amount` | 實際支付金額，按貨幣主單位填寫（例如 `19.99`，不要寫 `1999`）。 |
| `currency` | 三位 ISO 4217 貨幣程式碼（不區分大小寫，如 `USD`、`EUR`、`CNY`）。 |
| `orderId` | 訂單唯一 ID。強烈建議傳入，避免重新整理感謝頁或伺服器端重複推送造成雙計。 |

## 從自訂伺服器端上報

其他支付渠道可透過網站金鑰發往 [伺服器端採集](/zh-Hant/docs/server-side) 介面：

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| 欄位 | 含義 |
| --- | --- |
| `kind` | `payment`、`renewal` 或 `refund`（必填）。 |
| `order_id` | 訂單或帳單唯一標識，最長 256 字元（必填）。 |
| `amount` | 主單位金額（必填）。 |
| `currency` | 三位 ISO 4217 貨幣程式碼（必填）。 |
| `visitor` | 從瀏覽器透傳的訪客匿名 ID。 |
| `t` | 發生時的 Unix 秒級時間戳；`/api/collect` 最早接受 7 天內（原生聯結器支援 365 天回填）。 |
| `ip`、`ua` | 無 Cookie 網站可用下單時的 `ip` 與 `ua` 替代 `visitor`。 |

相同 `kind` 與 `order_id` 重複推送天然冪等去重。

### 在結賬時透傳訪客 ID

```js
const visitor = a7s('visitor'); // 32 位匿名 ID；无 Cookie 模式下为 null
```

指令碼未載入完前也可透過 `a7s('visitor', (id) => {})` 回撥獲取。將該值寫入 Stripe / Creem / Waffo / Dodo Payments 的結賬後設資料（`a7s_visitor_id`），Webhook 入庫時即可自動關聯首次觸達來源。

## 收入如何歸因

每筆付款都會歸因到這位訪客的首次觸達渠道（來源、渠道、落地頁與國家/地區），歸因視窗預設保留 **90 天**，每發生一次付費自動續期 **400 天**，確保後續訂閱續費依然能歸因到最初帶來使用者的引流渠道。未攜帶訪客 ID 的訂單仍會計入總收入面板（標記為未歸因）。

## 支援的幣種

支援任意 ISO 4217 幣種，系統按付款當日歐洲央行（ECB）參考匯率自動折算為美元（USD）。

## 不要傳送的內容

切勿使用使用者電子郵件或客戶 ID 作為 `order_id`，切勿傳送銀行卡號、姓名或帳單地址。
