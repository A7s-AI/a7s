---
title: Umami
description: 一键导入 Umami 历史数据（支持原始事件 CSV 自动拆解 8 维表与汇总 CSV），并让编程 Agent 端到端把代码从 Umami 迁移到 A7s。
---

把站点从 Umami（云版或自建）迁移到 A7s 只需两步：**一键导入 Umami 历史数据**，再让代码或 Agent 把 A7s 脚本与事件并行挂在 Umami 旁，对账无误后平滑切换。

## 1. 一键导入 Umami 历史数据

打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`），直接上传 Umami 导出的 CSV 文件即可——A7s 原生兼容以下两种导出格式：

### 方式 A：上传 Umami 原始事件 CSV（推荐，自动一键拆解最多 8 张维度表）

从 Umami Cloud 或自建数据库导出 `website_event` 原始事件表后，**直接上传这 1 个 CSV 文件**。当 A7s 检测到文件包含时间戳列与多个维度列且不含预汇总指标列时，会自动在浏览器端按天 + `session_id` 精确去重并展开为最多 **8 张按日汇总表**（总访客、页面、来源、国家/地区、设备、浏览器、操作系统、自定义事件）：

- **时间列**：`created_at`（或 `timestamp` / `date`，支持 ISO-8601 与 `YYYY-MM-DD`）
- **访客去重列（推荐）**：`session_id`（精确计算每日独立访客）
- **自动识别的维度列**：`url_path`（页面）、`referrer_domain`（来源）、`country`（国家/地区）、`device`（设备）、`browser`（浏览器）、`os`（系统）、`event_name` + `event_type`（`2` 或非空事件名自动归入自定义事件）。

自建 Umami（PostgreSQL）一行导出命令示例：

```sql
\copy (
  SELECT e.created_at, e.session_id, e.url_path, e.referrer_domain,
         s.country, s.device, s.browser, s.os, e.event_type, e.event_name
  FROM website_event e
  JOIN session s ON s.session_id = e.session_id
  WHERE e.website_id = '<你的_UMAMI_WEBSITE_ID>'
) TO 'umami-export.csv' WITH CSV HEADER;
```

### 方式 B：上传按日汇总 CSV

如果你导出的是按日汇总 CSV（包含 `date` + `visitors` / `pageviews` 及可选维度列 `url_path`、`referrer_domain`、`country`、`device`、`browser`、`os` 或 `event_name`），同样直接上传即可自动识别入库。

**双计防重复**：上传前确认页面已自动填入「跳过该日期及之后」（站点首次收到 A7s 实时数据的本地日期）；CSV 导入为仅追加模式，会按 `(日期, 维度, 键值)` 自动跳过已存在记录，不会重复累加或覆盖已有行。

## 2. Umami 与 A7s 能力对照

| Umami | A7s |
| --- | --- |
| Umami 脚本（`data-website-id`） | A7s 脚本标签（`data-site`） |
| `umami.track('signup', { plan: 'pro' })` | `a7s('signup', { plan: 'pro' })` |
| `data-umami-event="signup"` 加 `data-umami-event-plan="pro"` | 调用 `a7s('signup', { plan: 'pro' })` 的点击处理函数 |
| `umami.track('checkout', { revenue: 19.99, currency: 'USD' })` | 推荐 [Stripe / Creem / Waffo / Dodo 原生连接器](/zh/docs/revenue)，或 `a7s('revenue', { amount: 19.99, currency: 'USD', orderId: '…' })` |
| `umami.identify(…)` | 不映射：A7s 绝不识别具体个人 |

Umami 不在浏览器里存储任何内容。A7s 默认使用第一方随机标识跨天去重；如需零本地存储，可开启[无 Cookie 模式](/zh/docs/privacy-options)。

## 3. 贴给 Agent 直接执行的迁移指令

直接粘贴给 Claude Code、Codex、Antigravity 或 OpenClaw（替换 `SITE_KEY` 和 `SITE_ID`）：

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/umami.md
请分两阶段把本项目的统计从 Umami 迁移到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Umami。

阶段 1A — 导入 Umami 历史数据（如当前有浏览器工具或本地 Umami CSV 文件）：
- 导出该站点的 Umami CSV（推荐含 created_at, session_id, url_path, referrer_domain, country, device, browser, os, event_type, event_name 的原始事件 CSV，或按日汇总 CSV）；遇到登录、2FA 或验证码立刻暂停让我亲自完成。
- 打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history，确认「跳过该日期及之后」已自动填好，直接上传 CSV（A7s 会自动把原始事件 CSV 拆解成最多 8 张维度表），点击「开始导入」并等到全部表显示 OK。

阶段 1B — 代码并行双计（绝对不要删除原 Umami 代码）：
- 在公共 <head> 中、Umami 脚本旁边按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览和 SPA 路由切换，不要手动补发 pageview。
- 在每个 umami.track(name, data) 调用旁用 try/catch 镜像调用 window.a7s?.(name, data)（最多 16 个字符串/数字/布尔属性），保留原 Umami 调用不动。
- 对带 data-umami-event 属性的元素，补充点击处理函数调用 window.a7s?.(name, props)（属性取自 data-umami-event-*）。
- 凡是传给 Umami revenue 和 currency 的地方，补上 window.a7s?.('revenue', { amount, currency, orderId })（用上下文里的真实订单号，拿不到请告诉我，不要编造）。
- 绝不向 A7s 发送 umami.identify() 数据、邮箱或姓名，绝不打印或提交任何密钥。
- 跑完项目类型检查与测试，列出修改文件、事件映射清单和历史导入行数。

阶段 2 — 正式清理（仅等我 24–72 小时对账确认并明确开口后再做）：
移除 Umami 脚本、所有 umami.* 调用、data-umami-* 属性及相关环境变量。
```
