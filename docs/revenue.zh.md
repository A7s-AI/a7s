---
title: 收入归因
description: 零代码一键接入 Stripe、Creem、Waffo 或 Dodo Payments（含 365 天历史回填），也支持前端或服务端接口上报每笔订单。
---

当 A7s 收到经过核验的付款，系统会把它关联到付款的访客，归因到最初带来这位访客的来源、渠道、落地页与国家/地区，并在看板里直接展示净收入、新购、续费、退款与客单价。

同一笔付款只选择以下**一种方式**上报。

1. **零代码原生支付连接器（推荐）**：在 **站点设置 → 支付** 一键接入 **Stripe**、**Creem**、**Waffo Pancake** 或 **Dodo Payments**，自动注册验签 Webhook、**回填过去 365 天历史订单**、每 6 小时自动对账并附带 **实时 Webhook 投递检查器**（Indie $9/月与 Pro 档包含）。
2. **自定义服务端上报**：其他支付渠道可通过 `POST /api/collect` 上报已完成订单、续费与退款。
3. **前端脚本上报**：暂无后端 Webhook 时，可在支付成功页调用 `a7s('revenue', ...)`。

一旦某个站点收到经过核验的连接器或服务端收入，A7s 会自动忽略浏览器端 `a7s('revenue')` 上报，防止他人在控制台伪造收入。

## 原生支付连接器（Stripe / Creem / Waffo / Dodo Payments）

打开 `/dashboard/sites/<siteId>/settings#payments` 选择对应收款商：

| 支付渠道 | 自动化能力 | 历史回填 |
| --- | --- | --- |
| **Waffo Pancake** | 零密钥 RSA 验签 + 自动注册 Webhook 与每 6 小时对账 | 365 天（最高 25,000 笔） |
| **Dodo Payments** | 粘贴 Live API Key → 自动注册 `payment.succeeded` / `refund.succeeded` 并保存 `whsec_…` | 365 天 + 每 6 小时同步 |
| **Stripe** | Webhook（`charge.succeeded`、`charge.refunded`）+ 可选只读 Restricted Key（在有匹配发票/Checkout 数据及权限时辅助识别续费与补充收款归因） | 365 天 + 每 6 小时同步 |
| **Creem** | HMAC-SHA256 验签 Webhook（`checkout.completed`、`subscription.paid`、`refund.created`）+ 可选 API Key | 365 天 + 每 6 小时同步 |

详细配置步骤与一键浏览器 Agent 提示词见 [数据集成](/zh/docs/integrations#waffo-stripe-creem-dodo-payments)。

## 从浏览器上报

在确认支付成功的页面上，每笔订单调用一次：

```js
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' });
```

| 字段 | 含义 |
| --- | --- |
| `amount` | 实际支付金额，按货币主单位填写（例如 `19.99`，不要写 `1999`）。 |
| `currency` | 三位 ISO 4217 货币代码（不区分大小写，如 `USD`、`EUR`、`CNY`）。 |
| `orderId` | 订单唯一 ID。强烈建议传入，避免刷新感谢页或服务端重复推送造成双计。 |

## 从自定义服务端上报

其他支付渠道可通过站点密钥发往 [服务端采集](/zh/docs/server-side) 接口：

```sh
curl https://a7s.ai/api/collect \
  -H "Authorization: Bearer $A7S_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"kind":"payment","order_id":"in_123","amount":19.99,"currency":"EUR","visitor":"5f0c1b2a3d4e5f60718293a4b5c6d7e8","t":1796720000}]}'
```

| 字段 | 含义 |
| --- | --- |
| `kind` | `payment`、`renewal` 或 `refund`（必填）。 |
| `order_id` | 订单或账单唯一标识，最长 256 字符（必填）。 |
| `amount` | 主单位金额（必填）。 |
| `currency` | 三位 ISO 4217 货币代码（必填）。 |
| `visitor` | 从浏览器透传的访客匿名 ID。 |
| `t` | 发生时的 Unix 秒级时间戳；`/api/collect` 最早接受 7 天内（原生连接器支持 365 天回填）。 |
| `ip`、`ua` | 无 Cookie 站点可用下单时的 `ip` 与 `ua` 替代 `visitor`。 |

相同 `kind` 与 `order_id` 重复推送天然幂等去重。

### 在结账时透传访客 ID

在浏览器发起结账时同步读取一次访客 ID。把返回的字段合并到已有的支付元数据里，立即继续结账。

```js
function a7sMetadata() {
  try {
    const id = window.a7s?.('visitor');
    if (typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)) {
      return { a7s_visitor_id: id };
    }
  } catch {}
  return {};
}
```

**结账绝不能等待 A7s。** 无 Cookie 模式下脚本返回 `null`。脚本被拦截时，占位函数返回 `undefined`，回调可能永远不会执行。拿不到有效 ID 就省略 `a7s_visitor_id`。自建 Webhook 也只在有有效 ID 时传 `visitor`。

## 收入如何归因

每笔付款都会归因到这位访客的首次触达渠道（来源、渠道、落地页与国家/地区），归因窗口默认保留 **90 天**，每发生一次付费自动续期 **400 天**，确保后续订阅续费依然能归因到最初带来用户的引流渠道。未携带访客 ID 的订单仍会计入总收入面板（标记为未归因）。

## 支持的币种

支持任意 ISO 4217 币种，系统按付款当日欧洲央行（ECB）参考汇率自动折算为美元（USD）。

## 不要发送的内容

切勿使用用户邮箱或客户 ID 作为 `order_id`，切勿发送银行卡号、姓名或账单地址。
