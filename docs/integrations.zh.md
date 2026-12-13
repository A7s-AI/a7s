---
title: 数据集成（GSC / Cloudflare / GA4 / 支付）
description: 接入 Google Search Console、Cloudflare、Google Analytics 4 与 Waffo / Stripe / Creem / Dodo Payments —— 支持手动操作，或复制一段提示词交给 AI Agent 自动操作浏览器完成。
---

在 **设置 → 数据集成**（`/settings/integrations`）一次性连接外部数据源，即可自动匹配并同步到工作区下的所有站点。所有连接器均只申请最小只读权限或使用签名验证的 Webhook。

| 集成 | 授权方式 | 解锁的数据能力 | 同步频率与历史范围 |
| --- | --- | --- | --- |
| [Google Search Console](#google-search-console) | Google OAuth（`webmasters.readonly`、`openid`、`email`，仅只读） | 搜索点击、展示、CTR、平均排名、热门关键词与页面、4 类 SEO 机会雷达 | 绑定秒级拉取近 30 天；2–3 分钟内自动回补满 16 个月；每日定时更新（Google 延迟 24–48 小时） |
| [Cloudflare](#cloudflare) | 只读 API Token（`Zone:Read`、`Analytics:Read`） | 边缘流量、缓存命中率、4xx/5xx 报错路径、已验证 AI 爬虫与 Agent 抓取 | 每 6 小时自动同步；Free 套餐在 A7s 永久归档 24h 爬虫 / 30 天边缘数据；付费套餐自动回补 365 天边缘 + 7 天爬虫 |
| [Google Analytics 4](#google-analytics-4) | Google OAuth（`analytics.readonly`、`openid`、`email`，仅只读） | 历史访客、浏览量、来源渠道、国家/地区、设备与着陆页 | 一键导入，自动识别切分日期避免与 A7s 实时统计重复计数 |
| [Waffo, Stripe, Creem, Dodo Payments](#waffo-stripe-creem-dodo-payments) | 验签 Webhook + 生产 API Key（Waffo 零密钥 RSA；Waffo/Dodo 自动注册 Webhook） | 净收入、新购 vs 续费、退款、多币种分布与分渠道归因收入 | Webhook 实时入账 + 投递诊断面板 + 365 天历史回补与每 6 小时自动对账 |

> **写给 AI Agent：** 本页同时提供纯 Markdown 版本，地址为 `https://a7s.ai/zh/docs/integrations.md`（英文原版 `https://a7s.ai/docs/integrations.md`，均已收录于 `https://a7s.ai/llms.txt`）。在 A7s 后台的 `/settings/integrations` 页面顶部，还提供**已自动填入你当前站点列表与设置直达链接**的一键复制提示词入口。

## 交给 AI Agent 自动操作浏览器接入

如果你使用 **Claude Code（搭配 Chrome DevTools / 浏览器 MCP）**、**OpenClaw**、**Antigravity**、**Codex** 或任何能控制浏览器的 AI Agent，复制下面这段提示词直接发给它，即可自动完成全部连接与校验。只有遇到登录、账号选择或二次验证（2FA）时，Agent 才会停下来请你亲自操作。

```text
请帮我在浏览器里完成 A7s 工作区的数据集成接入。

参考文档（纯 Markdown）：https://a7s.ai/zh/docs/integrations.md
工作区集成中心：https://a7s.ai/settings/integrations

执行步骤：
1. 在浏览器打开 https://a7s.ai/settings/integrations。如果我尚未登录 A7s，先暂停并请我完成登录。查看当前工作区里的所有站点以及哪些集成已经连接。
2. 接入 Google Search Console：
   - 点击「连接 Google Search Console」。
   - 如果 Google 页面需要选择账号、登录或二次验证，暂停让我操作。
   - 确认只读授权（webmasters.readonly、openid、email）。跳回 A7s 后，系统会自动绑定匹配的现有站点并启动 16 个月历史回补。
   - 检查工作区站点列表，若有未自动匹配的站点，帮我选对对应属性并保存。
3. 接入 Cloudflare（边缘流量与 AI 爬虫）：
   - 打开 Cloudflare 官方预填的只读 API Token 模板链接（仅含 Zone:Read 和 Analytics:Read，覆盖所有站点）：
     https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   - 若 Cloudflare 需要登录或人机校验，暂停让我亲自完成。
   - 依次点击「Continue to summary」→「Create Token」→ 复制生成的 Token，回到 A7s 的 Cloudflare 区块粘贴并提交（如果某个站点在另一个 Cloudflare 账号下，可直接打开该站点的 /dashboard/sites/<siteId>/settings#cloudflare 粘贴第二个 Token）。
   - 保存成功后，立刻关闭显示明文 Token 的 Cloudflare 标签页。
4. 接入 Google Analytics 4（可选历史数据导入）：
   - 在 /settings/integrations#ga4 点击「连接 Google Analytics」并完成只读授权。
   - 对需要导入历史数据的站点，打开 /dashboard/sites/<siteId>/settings#ga4-import，核对自动匹配的 GA4 属性和「跳过该日期及之后的数据」切分日期（防止与 A7s 实时数据重复），然后点击「导入 GA4 历史数据」。
5. 接入支付收入（Waffo Pancake / Stripe / Creem / Dodo Payments）：
   - Waffo Pancake：可在 /settings/integrations#payments 点击「添加 Waffo 账号」，一次性填入 Merchant ID 和生产环境 Private Key，系统会自动匹配工作区下的全部 Waffo Store、自动注册 Webhook 并回补 365 天历史收入；若选择免密钥纯 Webhook 模式，打开单站 /dashboard/sites/<siteId>/settings#payments → Waffo 标签，直接点「启用 Waffo Webhook（无需密钥）」（A7s 内置 Waffo 官方 RSA 公钥自动验签），把 URL 粘到 Waffo 后台并勾选 `order.completed`、`subscription.payment_succeeded`、`refund.succeeded`。
   - Dodo Payments：打开单站 /dashboard/sites/<siteId>/settings#payments → Dodo Payments 标签，填入生产 Live API Key 保存即可自动注册 Webhook、保存 Standard Webhooks `whsec_` 签名密钥并回补 365 天历史；也可纯 Webhook 模式订阅 `payment.succeeded` 与 `refund.succeeded`。
   - Stripe / Creem：打开单站 /dashboard/sites/<siteId>/settings#payments，填入生产 API Key（Stripe 预填只读受限 Key 链接：https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read）即可自动回补 365 天历史并每 6 小时同步，同时配置 Webhook URL + 签名密钥实现实时入账。
   - 若当前会话能访问我的代码仓库，在浏览器同步调用 `window.a7s?.('visitor')` 并捕获异常。仅将有效的 32 位小写十六进制 ID 作为 `a7s_visitor_id` 合入已有元数据，在服务端校验该字段。无有效值则省略，绝不能让统计延误或中断结账。
6. 核验面板数据：
   - 打开已连接站点的仪表盘确认数据正常；查看 Google Search Console 时请把时间范围切到「近 7 天」或「近 30 天」（Google 自身有 24–48 小时延迟）。
   - 最后给我一份简洁清单：哪些站点和集成已连好并同步，哪些还需我手动补齐。

安全红线（必须严格遵守）：
- 绝不在对话输出、日志或代码文件里打印、回显、记录任何 Cloudflare Token、Stripe Key 或 Webhook 密钥。
- 绝不绕过登录页、二次验证（2FA）或验证码（CAPTCHA）；遇到时立即暂停并请我在浏览器里完成。
```

## Google Search Console

连接 Google Search Console 后，每个站点面板都会直接展示自然搜索点击量、展示量、平均 CTR、平均排名、热门查询词、热门着陆页，以及 4 项 SEO 增长机会雷达（**高展示低点击**、**冲刺首页词**、**下滑预警词**、**关键词内耗**）。

### 手动配置步骤

1. 打开 `/settings/integrations`（或进入单个站点的 **设置 → Google Search Console**，直达锚点 `/dashboard/sites/<siteId>/settings#gsc`）。
2. 点击 **连接 Google Search Console**。
3. 选择拥有站点权限的 Google 账号，确认授予仅限只读的权限（`https://www.googleapis.com/auth/webmasters.readonly`，以及仅用于识别并展示所连 Google 账号的 `openid` 和 `email`；不申请任何 Search Console 写入或管理权限）。
4. 跳回 A7s 后，系统会自动匹配工作区内的已有站点（含已填写的**别名域名**），无需额外点击即完成绑定并开始同步。
5. 如果你的网站分散在多个 Google 账号下，点击 **连接另一个 Google 账号** 即可叠加；也可以展开 **导入未添加的站点**，一键把 GSC 中的已验证域名创建为 A7s 站点。

### 时间筛选与历史回补说明

- **Google 24–48 小时数据延迟：** Search Console 不会实时产出当天数据，因此面板选「今天」通常暂无 GSC 数据；切换到 **近 7 天**、**近 30 天** 或更长区间即可查看。
- **16 个月自动回补：** 绑定后几秒内先同步最近 30 天，随后后台会自动连续回补满 Google 保留的 16 个月历史（约 2–3 分钟完成）。
- **日常更新：** 已绑定站点每日自动增量同步，也随时支持点击 **立即同步**。

## Cloudflare

接入 Cloudflare 后，A7s 可以直接看到**不执行 JavaScript 的真实边缘请求**：已验证 AI 爬虫与搜索 Agent（`GPTBot`、`ClaudeBot`、`PerplexityBot`、`OAI-SearchBot`、`Google-Extended` 等）、搜索引擎蜘蛛、缓存命中率、带宽消耗以及 `4xx`/`5xx` 异常报错路径。

### 手动配置步骤

1. 打开 `/settings/integrations` 找到 **Cloudflare** 区块，或直接前往站点设置 `/dashboard/sites/<siteId>/settings#cloudflare`。
2. 点击 **创建只读 Token**，跳转到 Cloudflare 官方预填模板（严格限定 `Zone:Read` 和 `Analytics:Read` 两项只读权限，覆盖所有域名）：
   ```text
   https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22analytics%22%2C%22type%22%3A%22read%22%7D%5D&name=A7s%20Analytics%20(Read-Only)&accountId=*&zoneId=all
   ```
   A7s 无法修改你的 DNS、防火墙规则、Workers 或任何站点配置。
3. 在 Cloudflare 页面依次点击 **Continue to summary** → **Create Token** → **Copy**。
4. 回到 A7s 粘贴 Token 并点击 **连接 Token**，匹配的站点将自动绑定并开始同步。
5. **多 Cloudflare 账号支持：** 如果某站点域名位于另一个 Cloudflare 账号，直接在该站点的 **设置 → Cloudflare**（`#cloudflare`）中粘贴第二个只读 Token 即可，一个工作区可同时挂载多个 Cloudflare Token。

### 时间筛选与套餐保留差异

- **Free 免费版域名：** Cloudflare GraphQL API 对 Free 域名仅保留 **24 小时** 自适应爬虫/报错明细与 **30 天** 边缘日汇总。A7s 会每 6 小时自动快照并永久沉淀到 ClickHouse，从接入当天起历史数据会持续累积，不再丢失。
- **Pro / Business / Enterprise 付费域名：** 接入后 A7s 自动回补最长 **365 天** 边缘汇总与 **7 天** 自适应 AI 爬虫及 `4xx`/`5xx` 路径明细，并持续每 6 小时归档。

## Google Analytics 4

一键导入 Google Analytics 4 历史流量，让站点长期趋势图无缝衔接迁移前的历史数据与迁移后的 A7s 实时统计。

### 手动配置步骤

1. 在 `/settings/integrations#ga4` 点击 **连接 Google Analytics**（仅申请只读权限：`https://www.googleapis.com/auth/analytics.readonly`，以及仅用于识别并展示所连 Google 账号的 `openid` 和 `email`；不申请任何 GA4 写入或管理权限）。
2. 进入要导入历史数据的站点设置：`/dashboard/sites/<siteId>/settings#ga4-import`。
3. 确认自动匹配好的 GA4 属性（支持主域名与**别名域名**匹配）。
4. 核对日期区间与 **跳过该日期及之后的数据**（切分日期）：
   - A7s 会自动检测该站点最早产生原生埋点数据的日期，自动填入切分日期，并将默认导入区间设为切分前的 2 年。
   - 切分日期及之后的日期会自动跳过，避免与 A7s 实时数据重复计数。
5. 点击 **导入 GA4 历史数据**。导入支持幂等重跑——重复导入同一区间只会覆盖该区间的 GA4 历史记录，不会重复累加。

如果还需要把站点代码里的 `gtag.js` 迁移为 A7s 统计脚本，可参考 [从 Google Analytics 4 迁移](/zh/docs/migrate/google-analytics)。如果是从 Plausible 迁移，直接查看 [从 Plausible 一键迁移](/zh/docs/migrate/plausible)（含 `.zip` 历史包一键导入与 AI Agent 一条龙提示词）。

## Waffo, Stripe, Creem, Dodo Payments

直接连接支付网关，让 A7s 自动记录真实的支付成交、订阅续费与退款，无需自己写服务端上报代码。四大支付渠道均支持 **365 天历史订单回补**、**每 6 小时自动对账**、**测试环境密钥防误填拦截**，以及站点设置内的 **实时 Webhook 投递诊断面板**。

### Waffo Pancake 快捷接入（推荐）

Waffo Pancake 支持两种接入方式：

- **方式一 · 工作区一键多店同步（自动装 Webhook + 回补 365 天历史）：**
  1. 在 `/settings/integrations#payments` 点击 **添加 Waffo 账号**，填入你的 **Merchant ID**（`MER_…`）和 **生产环境 API Private Key**（A7s 仅用于只读 GraphQL 同步和注册 Webhook，AES-256-GCM 加密存储）。
  2. A7s 会自动列出该商户号名下的所有 Store，并自动匹配工作区站点（如 `raphael.app` ↔ `Raphael`、`yeri.ai` ↔ `Yeri`）。
  3. 匹配成功的站点会自动注册生产 Webhook 并立即启动 **365 天历史订单与退款回补**（自动根据 `periodNumber` 准确区分新购与续费），同时每 6 小时自动对账；其余站点可在列表下拉框一键绑定。
- **方式二 · 零密钥纯 Webhook 模式（无需提供 API 私钥）：**
  1. 进入单个站点的 `/dashboard/sites/<siteId>/settings#payments`，切换到 **Waffo** 标签。
  2. 点击 **启用 Waffo Webhook（无需密钥）**——A7s 内置 Waffo 官方生产 RSA 公钥（验证 `X-Waffo-Signature: t=...,v1=...`），**不需要在 Waffo 后台翻找或复制任何密钥**。
  3. 复制该 URL 粘贴到 Waffo 后台的 Store Webhooks，勾选 `order.completed`、`subscription.payment_succeeded`、`refund.succeeded` 即可。

### Dodo Payments 快捷接入（自动注册 Webhook + 365 天回补）

1. 进入单个站点的 `/dashboard/sites/<siteId>/settings#payments`，切换到 **Dodo Payments** 标签。
2. 粘贴你在 Dodo Payments 后台生成的 **生产 Live API Key** 并点击 **保存并连接**。
3. A7s 会自动在 Dodo Payments 创建 Webhook 端点（订阅 `payment.succeeded` 与 `refund.succeeded`）、自动拉取并加密保存 **Standard Webhooks** 签名密钥（`whsec_…`），并立即回补过去 **365 天** 的成功订单与退款。
4. *（可选纯 Webhook 模式）* 也可点击 **生成 Webhook 地址**，在 Dodo Payments 后台手动添加并把 `whsec_…` 签名密钥粘贴回 A7s。

### Stripe & Creem 配置步骤

1. 进入单个站点的 **设置 → 支付收入**（`/dashboard/sites/<siteId>/settings#payments`），切换到 **Stripe** 或 **Creem**。
2. 粘贴生产环境 **Live API Key** 即可立即启动 **365 天历史回补** 与每 6 小时自动对账（Stripe 推荐使用下方预填只读受限 Key 链接；若 Key 具备 Webhook 写权限，A7s 还会自动注册端点并保存签名密钥）：
   ```text
   https://dashboard.stripe.com/apikeys/create?name=A7s%20Analytics%20(Read-Only)&permissions[]=rak_charge_read&permissions[]=rak_refund_read&permissions[]=rak_invoice_read&permissions[]=rak_checkout_session_read
   ```
3. 如需开启实时 Webhook（未自动注册时），复制该站点专属回调 URL：
   ```text
   https://a7s.ai/api/integrations/payments/webhook/<token>
   ```
   在支付平台后台添加端点并订阅下表事件，再将签名密钥填回 A7s 保存：

| 支付平台 | 需要订阅的事件 | 验签方式 | 历史回补与自动对账 |
| --- | --- | --- | --- |
| **Waffo Pancake** | `order.completed`, `subscription.payment_succeeded`, `refund.succeeded` | **无需填写**（内置官方 RSA 公钥自动验签） | 365 天历史回补 + 每 6 小时同步（支持工作区多店一键自动装 Webhook） |
| **Stripe** | `charge.succeeded`, `charge.refunded` | Webhook 签名密钥（`whsec_…`） | 365 天历史回补 + 每 6 小时同步（只读受限 API Key） |
| **Creem** | `checkout.completed`, `subscription.paid`, `refund.created` | Webhook 签名密钥（`whsec_…`，`creem-signature`） | 365 天历史回补 + 每 6 小时同步（生产 API Key） |
| **Dodo Payments** | `payment.succeeded`, `refund.succeeded` | Standard Webhooks（`whsec_…`，填 API Key 时自动获取） | 365 天历史回补 + 每 6 小时同步（自动注册 Webhook） |

> **Stripe 提示**：只需订阅 `charge.succeeded` 与 `charge.refunded`。同时配置只读受限 API Key（Restricted Key）可在有匹配发票/Checkout 数据及权限时，辅助识别订阅续费并补充收款归因（退款归因直接读取 Charge/Refund 元数据）。

4. 配置完成后，直接在页面下方的 **最近 Webhook 投递记录** 诊断面板即可实时查看每笔推送的验签状态、入账金额与归因命中情况。

### 把收入归因到具体来源渠道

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

需要自定义服务端上报或前端感谢页上报，请参阅 [收入统计](/zh/docs/revenue)。

## 常见问题排查

- **为什么 Search Console 选「今天」没有数据？** Google Search Console 天然有 24–48 小时延迟。切换到 **近 7 天** 或 **近 30 天** 即可看到数据（空状态卡片里也提供了快捷切换按钮）。
- **为什么 Cloudflare 免费版刚接入时只能看最近几天？** Cloudflare Free 套餐在边缘侧只保留 24 小时自适应爬虫日志。保持连接即可，A7s 每 6 小时自动归档入库，从接入日开始长期积累。
- **为什么某个站点没有自动匹配到 GSC 属性或 Cloudflare 域名？** 可先在站点 **设置 → 基本信息 → 别名域名** 里补充旧域名或跳转域名，或在下拉框手动选择对应项。
- **如何撤销授权？** 随时可在 `/settings/integrations` 解绑站点或断开账号（A7s 会立即删除本地加密凭据），也可以在 Google 账号安全中心撤销授权或在 Cloudflare / Stripe 后台删除 API Token。
