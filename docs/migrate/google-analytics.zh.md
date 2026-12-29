---
title: Google Analytics 4（GA4）
description: 一键 Google OAuth（或上传 GA4 CSV）导入 GA4 历史数据，并让编程 Agent 平滑把代码从 gtag.js 迁移到 A7s。
---

从 Google Analytics 4 迁到 A7s 只需两步：**一键导入 GA4 历史数据**，再把 `gtag.js` 切换为 A7s 脚本（先双计对账，确认无误再下线 GA4）。

## 1. 一键导入 GA4 历史数据（历史零丢失）

改代码之前，先把你在 GA4 积累的历史数据导进 A7s，让 30 天、12 个月与全部时间曲线从第一天就是满的：

### 方式 A：Google OAuth 一键直连导入（推荐）

1. 进入 **设置 → 数据集成**（或当前站点的 **站点设置 → `#ga4-import`**），点击 **连接 Google Analytics 4**，完成只读的 Google OAuth 授权（`analytics.readonly`，以及仅用于识别并展示所连 Google 账号的 `openid` 和 `email`；不含任何 GA4 写入或管理权限）。
2. 确认自动匹配好的 GA4 媒体资源，点击 **导入 GA4 历史数据**。
3. A7s 会自动把导入截止日期锁在第一条实时 A7s 事件之前（彻底杜绝切流日重复计算），并把最多 **2 年** 的每日汇总、页面、来源、渠道、国家/地区、设备、浏览器、操作系统与事件幂等写入 ClickHouse。

### 方式 B：直接上传 GA4 导出的 CSV 文件

如果不方便做 OAuth 授权、或手头只有历史导出的表格，也可以在 **站点设置 → `#import-history`** 直接上传 GA4 CSV 文件。A7s 原生自动跳过 GA4 顶部的 `#` 注释头、识别 `YYYYMMDD` 紧凑日期、将英文国家全名自动转为 ISO-2 代码，并自动匹配 `Active users`、`Views`、`Page path`、`Session source`、`Device category` 与 `Event name`。

详见 [数据集成 · GA4](/zh/docs/integrations#google-analytics-4)。

## 2. GA4 与 A7s 能力对照

| GA4 | A7s |
| --- | --- |
| `gtag.js`（约 150 KB） | `a7s-privacy.js` |
| 自动页面浏览与 SPA 路由 | 自动页面浏览与 SPA 路由 |
| 增强型衡量（出站点击、文件下载、滚动深度、表单提交） | 原生可选属性：`data-outbound-links`、`data-file-downloads`、`data-scroll-depth`、`data-form-submissions` |
| `gtag('event', 'sign_up', { method: 'email' })` | `a7s('sign_up', { method: 'email' })` |
| `gtag('event', 'purchase', { value, currency, transaction_id })` | 推荐直接接 [Stripe / Creem / Waffo / Dodo 原生连接器](/zh/docs/revenue)，或调用 `a7s('revenue', { amount: value, currency, orderId: transaction_id })` |
| User-ID 与个人属性 | 默认不采集，拒绝追踪个人身份 |

## 3. 贴给 Agent 直接执行的迁移指令

直接粘贴给 Claude Code、Codex、Antigravity 或 OpenClaw（替换 `SITE_KEY` 和 `SITE_ID`）：

```text
我的 A7s 站点标识是 SITE_KEY，GA4 导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#ga4-import。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/google-analytics.md
请分两阶段把本项目的统计从 Google Analytics 4 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 GA4。

阶段 1A — 导入 GA4 历史数据（如当前具备浏览器工具或本地 GA4 CSV 文件）：
- 优先（OAuth 一键直连）：打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#ga4-import，连接 Google Analytics 4（遇到 Google 登录、2FA 或验证码立刻暂停让我亲自完成），核对匹配的 GA4 媒体资源和自动填入的「跳过该日期及之后」切分日期，点击「导入 GA4 历史数据」。
- 备选（上传 CSV）：直接打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history 上传 GA4 CSV（A7s 自动跳过 # 注释行并解析 YYYYMMDD 日期）。

阶段 1B — 代码并行双计（绝对不要删除原 GA4 代码）：
- 在公共 <head> 中、现有 GA4 代码旁边按顺序加入这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-outbound-links data-file-downloads data-scroll-depth data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动记录页面浏览和 SPA 路由跳转，无需手动补发 pageview。
- 在每个 gtag('event', name, params) 旁用 try/catch 补一行 window.a7s?.(name, props)，保留最多 16 个标量属性（字符串、数字或布尔值），保留原 gtag 调用不动。
- 遇到 gtag('event', 'purchase', ...) 时补一行 window.a7s?.('revenue', { amount: value, currency, orderId: transaction_id })，或备注将由 A7s 的 Stripe/Creem/Waffo/Dodo 原生连接器同步。
- 严禁向 A7s 发送 user_id、邮箱、姓名等个人隐私数据，绝不打印或提交任何密钥。
- 如果 GA4 挂在 Google Tag Manager 里，不要修改容器，列出我需要在 GTM 里核查的标签与触发器即可。
- 跑完项目类型检查与测试，列出修改文件、已映射/未映射事件清单及历史数据导入范围与行数。

阶段 2 — 正式清理（仅等我 24–72 小时对账确认并明确开口后再做）：
移除 gtag.js、GA4 衡量 ID、所有 gtag() 调用及相关依赖和环境变量。
```

## 切换完成后

并行对比几天数据（也可以直接用 [MCP 或 Ask AI](/zh/docs/mcp) 让 AI 自动帮你核对差异）。如果 Google Tag Manager 原本只用来挂 GA4，阶段 2 时一并移除即可。
