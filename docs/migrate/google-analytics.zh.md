---
title: Google Analytics 4（GA4）
description: 一键 OAuth 导入 GA4 历史数据，并平滑把代码从 gtag.js 迁移到不到 2 KB 的 A7s。
---

从 Google Analytics 4 迁到 A7s 只需两步：**一键导入 GA4 历史数据**，再把 `gtag.js` 切换为不到 2 KB 的 A7s 脚本（先双计对账，确认无误再下线 GA4）。

## 1. 一键导入 GA4 历史数据（历史零丢失）

改代码之前，先直接把你在 GA4 积累的历史数据导进 A7s，让 30 天、12 个月与全部时间曲线从第一天就是满的：

1. 进入 **设置 → 数据集成**（或当前站点的 **站点设置 → 数据集成**），点击 **连接 Google Analytics 4**，通过只读 Google OAuth（`analytics.readonly`）登录。
2. 选择对应的 GA4 媒体资源，点击 **导入历史数据**。
3. A7s 会自动把导入截止日期锁在第一条实时 A7s 事件之前（彻底杜绝切流日重复计算），并把每日汇总、页面、来源、渠道、国家、设备、浏览器、操作系统与事件幂等写入 ClickHouse。

详见 [数据集成 · GA4](/zh/docs/integrations#google-analytics-4)。

## 2. GA4 与 A7s 能力对照

| GA4 | A7s |
| --- | --- |
| `gtag.js`（约 50 KB） | `a7s.js`（gzip 不到 2 KB） |
| 自动页面浏览与 SPA 路由 | 自动页面浏览与 SPA 路由 |
| 增强型衡量（出站点击、文件下载、滚动深度、表单提交） | 原生可选属性：`data-outbound-links`、`data-file-downloads`、`data-scroll-depth`、`data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | 推荐直接接 [Stripe / Creem / Waffo / Dodo 原生连接器](/zh/docs/revenue)，或调用 `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID 与个人属性 | 默认不采集，拒绝追踪个人身份 |

## 3. 给编程 Agent 的两步迁移 Prompt

直接粘贴给 Claude Code、Codex 或 Cursor：

```text
我的 A7s 站点标识是 SITE_KEY。请分两步把本项目的统计从 Google Analytics 4 迁到 A7s，现在只做第一步，做完就停。

第一步（并行双计）：
- 在每个页面的 <head> 中、现有 GA4 代码旁边，按顺序加入这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  脚本会自动记录页面浏览和 SPA 路由跳转，无需手动补发 pageview。
- 在每个 gtag('event', name, params) 旁补一行 window.a7s?.(name, props)，保留最多 16 个标量属性（字符串、数字或布尔值），保留原 gtag 调用不动。
- 遇到 gtag('event', 'purchase', ...) 时补一行 window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id })，或备注将由 A7s 的 Stripe/Creem/Waffo/Dodo 原生连接器同步。
- 严禁向 A7s 发送 user_id、邮箱、姓名等个人隐私数据。
- 如果 GA4 挂在 Google Tag Manager 里，不要修改容器，列出我需要在 GTM 里核查的标签与触发器即可。
- 结束后列出所有已映射和未映射的事件清单。

第二步（等我确认后再做）：移除 gtag.js、GA4 衡量 ID、所有 gtag() 调用及相关依赖和环境变量。
```

## 切换完成后

并行对比几天数据（也可以直接用 [MCP 或 Ask AI](/zh/docs/mcp) 让 AI 自动帮你核对差异）。如果 Google Tag Manager 原本只用来挂 GA4，第二步时一并移除即可。
