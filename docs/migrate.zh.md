---
title: 从其他工具迁移
description: 同时面向开发者与编程 Agent 可直接执行的完整迁移手册：GA4、Plausible、Umami、Fathom、Simple Analytics、Matomo 一键历史导入、双计并行与 MCP 自动对账。
---

把老网站迁移到 A7s，从设计第一天起就保证**人能直接看懂、AI Agent（Claude Code、Codex、Antigravity、OpenClaw）读完也能端到端直接执行**，而且历史曲线不断档。下面每篇指南都严格遵循**安全两阶段协议**：

1. **阶段一：导入历史数据 + 代码双计并行。** 先把旧统计工具积累的历史数据一键导进 A7s（自动填入防双计切分日期），再在原脚本旁挂上 A7s 脚本并镜像互动事件，**暂不删除任何旧代码**。
2. **阶段二：自动对账 + 确认切换。** 跑满 24–72 小时，通过仪表盘或 A7s MCP / HTTP API 对比核验无误后，等你明确拍板再让 Agent 清理旧工具代码。

## 主流统计历史数据一键导入对照

A7s 在所有套餐（含永久免费版）下都**永久保留按日汇总历史**，在 **站点设置（Site Settings）** 里可直接导入市面上绝大多数主流统计工具的历史数据：

| 你当前使用的工具 | A7s 内置导入入口 | 自动识别与导入能力 |
| --- | --- | --- |
| **Google Analytics 4（GA4）** | **Google OAuth 一键直连导入**（`#ga4-import`）或 **GA4 CSV 上传**（`#import-history`） | OAuth 一次拉回最多 **2 年、7 大维度**（总访客/PV、页面、来源、渠道、国家、设备、浏览器、系统与事件）；直接上传 GA4 导出的 CSV 也原生自动跳过 `#` 注释头、识别 `YYYYMMDD` 日期与英文国家全名。 |
| **Plausible（云版或自建 CE）** | **整包 `.zip` 直接拖入**（`#import-history`） | 无需手动解压，直接上传整份 `.zip` 一键导入全部 8 张核心表（`visitors`、`pages`、`sources`、`locations`、`devices`、`browsers`、`operating_systems`、`custom_events`），辅助表自动跳过。 |
| **Umami（云版或自建）** | **原始事件 CSV 或汇总 CSV 直接上传**（`#import-history`） | 直接上传 Umami 导出的 `website_event` 原始事件表（`created_at`、`session_id`、`url_path`、`referrer_domain`、`country`、`device`、`browser`、`os`、`event_type`、`event_name`），浏览器端**自动聚合并拆解为最多 8 张按日汇总表**一键入库；也支持按日汇总 CSV。 |
| **Fathom Analytics** | **CSV 直接上传**（`#import-history`） | 原生识别 `uniques`、`pathname`、`referrer_hostname`，自动清洗域名与参数。 |
| **Simple Analytics** | **CSV 直接上传**（`#import-history`） | 原生识别 `path`、`referrer`、`country_code`、`device_type`、`browser_name`、`os_name`、`pageviews`、`visitors`。 |
| **Matomo（Piwik）** | **CSV 直接上传**（`#import-history`） | 同时兼容逗号 `,` 与欧洲常用分号 `;` 分隔，识别 `nb_uniq_visitors`、`nb_visits`、`nb_pageviews` 与国家全名。 |
| **Cloudflare / 其他工具** | **CSV 直接上传**（`#import-history`） | 任意含日期列（`YYYY-MM-DD`、ISO 时间戳、`YYYYMMDD` 或 `YYYY/MM/DD`）与 `visitors`/`users`/`pageviews`/`events` 列的 CSV 均可直接导入。 |

**两道防重保险：**

- **自动切分防双计（`beforeDate`）**：一旦站点在 A7s 收到第一条实时访问，导入页面会自动把「跳过该日期及之后」锁定为首个实时本地日期，历史数据与实时采集无缝拼接，绝不重复叠加。
- **行级仅追加去重**：CSV 导入会按 `(日期, 维度, 键值)` 自动跳过已存在的每日记录，因此重复上传绝不会把数据翻倍，也不会覆盖已有行。（若日后需要替换某张表或某段日期已导入的 CSV 历史，请勿直接重传修改后的文件，请联系 `support@a7s.ai` 协助定向替换。）
- **包含导入日的每日汇总与一键切实时区间**：凡是包含历史导入日期的时间范围，系统会自动切换至每日汇总口径（导入日访客按日级估算累加，实时日跨天估算去重，筛选与小时视图暂停）。在单站仪表盘顶部的提示条中，点击「**仅看 … 起实时数据 →**」即可一键切换至实时起始日，立即恢复精确筛选与小时图。

## AI Agent 可直接执行清单（Agent Playbook）

A7s 每一篇文档在末尾加 `.md` 都是纯 Markdown（例如 `https://a7s.ai/zh/docs/migrate.md`、`https://a7s.ai/zh/docs/migrate/umami.md`），完整机器索引在 `https://a7s.ai/llms.txt`。

如果你是帮用户执行迁移的 AI Agent（Claude Code / Codex / Antigravity / OpenClaw），请严格按以下 5 步执行：

1. **先扫代码库识别旧统计工具**：检查项目里使用的是 GA4（`gtag.js` / GTM）、Plausible、Umami、Fathom、Simple Analytics、Matomo、PostHog、Vercel 还是 Cloudflare，并读取对应专属文档 `https://a7s.ai/zh/docs/migrate/<provider>.md`。
2. **确认必需参数（严禁猜测）**：
   - 拿到目标站点的公钥 `SITE_KEY`（`s_…`）与站点 ID `siteId`（如未提供，先询问用户或在 A7s 后台查看）。
   - 绝不在提示词、对话或 git 里打印或提交私钥（`a7s_sk_…`）或 API 密钥。
3. **阶段 1A — 导入历史数据** *（若具备浏览器工具或用户提供了本地导出文件）*：
   - **GA4**：打开 `https://a7s.ai/zh/dashboard/sites/<siteId>/settings#ga4-import`，确认 Google OAuth 已连接并匹配好 GA4 媒体资源，核对自动填入的切分日期后点击「导入 GA4 历史数据」（遇到登录、2FA 或验证码时立刻暂停让用户亲自完成）。
   - **Plausible / Umami / Fathom / Simple Analytics / Matomo**：从旧工具后台导出 `.zip` 或 `.csv`（或读取用户提供的文件），打开 `https://a7s.ai/zh/dashboard/sites/<siteId>/settings#import-history`，确认「跳过该日期及之后」，直接上传整包 `.zip` 或 CSV（**不要**手动解压 Plausible `.zip`，也**不要**手动拆分 Umami 原始事件 CSV，A7s 全部自动处理）并点击「开始导入」。
4. **阶段 1B — 代码双计并行（严禁删除旧统计代码）**：
   - 在公共 `<head>` 或根布局里按顺序添加一次 A7s 占位脚本与 `<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>`；不要手写 pageview 监听。不要给这个标签加 `integrity` 属性：脚本会更新，加了之后浏览器会拒绝加载。
   - 在旧统计的互动事件旁用 `try/catch` 镜像调用 `window.a7s?.(name, props)`，严格复用原有过滤条件（跳过被动曝光事件；绝不发送邮箱、姓名、用户 ID 等 PII）。
   - 运行项目类型检查与测试，向用户汇报：修改了哪些文件、映射与未映射事件清单、历史数据导入的日期范围与总行数，**然后停下来等待确认**。
5. **阶段 2 — 对账并正式清理（仅等用户明确开口后执行）**：
   - 24–72 小时后通过 [A7s MCP 服务（`https://a7s.ai/mcp`）](/zh/docs/mcp) 或只读 [HTTP API](/zh/docs/api) 自动核对新旧数据，确认无误后再移除旧脚本、旧埋点调用、依赖包与环境变量。

## 按你当前使用的工具选择指南

- [Plausible](/zh/docs/migrate/plausible) *（整包 `.zip` 一键导入 8 张表 + 原生兼容 `plausible-event-name=`）*
- [Google Analytics 4（GA4）](/zh/docs/migrate/google-analytics) *（Google OAuth 一键直连导入 + GA4 CSV 上传）*
- [Umami](/zh/docs/migrate/umami) *（原始事件 CSV 一键自动拆解 8 维表 + 汇总 CSV）*
- [Fathom Analytics](/zh/docs/migrate/fathom) *（CSV 一键导入）*
- [Simple Analytics](/zh/docs/migrate/simple-analytics) *（CSV 一键导入）*
- [Matomo](/zh/docs/migrate/matomo) *（支持逗号与分号 CSV 一键导入）*
- [DataFast](/zh/docs/migrate/datafast)
- [Vercel Web Analytics](/zh/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/zh/docs/migrate/cloudflare-web-analytics)
- [PostHog](/zh/docs/migrate/posthog)
- [Microsoft Clarity](/zh/docs/migrate/microsoft-clarity)
- [百度统计（Baidu Tongji）](/zh/docs/migrate/baidu-tongji)


### 更多工具（2026 实测对比与迁移指南）

**轻量与隐私统计**

- [Pirsch Analytics](/zh/docs/migrate/pirsch) · [实测对比](/zh/vs/pirsch)
- [Swetrix](/zh/docs/migrate/swetrix) · [实测对比](/zh/vs/swetrix)
- [Cabin Analytics](/zh/docs/migrate/cabin) · [实测对比](/zh/vs/cabin)
- [GoatCounter](/zh/docs/migrate/goatcounter) · [实测对比](/zh/vs/goatcounter)
- [Clicky](/zh/docs/migrate/clicky) · [实测对比](/zh/vs/clicky)
- [Statcounter](/zh/docs/migrate/statcounter) · [实测对比](/zh/vs/statcounter)
- [Ahrefs Web Analytics](/zh/docs/migrate/ahrefs-web-analytics) · [实测对比](/zh/vs/ahrefs-web-analytics)

**独立开发者与营收统计**

- [Seline](/zh/docs/migrate/seline) · [实测对比](/zh/vs/seline)
- [OpenPanel](/zh/docs/migrate/openpanel) · [实测对比](/zh/vs/openpanel)
- [Vemetric](/zh/docs/migrate/vemetric) · [实测对比](/zh/vs/vemetric)
- [Rybbit](/zh/docs/migrate/rybbit) · [实测对比](/zh/vs/rybbit)

**产品分析、企业级与热力图录屏**

- [Mixpanel](/zh/docs/migrate/mixpanel) · [实测对比](/zh/vs/mixpanel)
- [Amplitude](/zh/docs/migrate/amplitude) · [实测对比](/zh/vs/amplitude)
- [Hotjar (Contentsquare)](/zh/docs/migrate/hotjar) · [实测对比](/zh/vs/hotjar)
- [Piwik PRO](/zh/docs/migrate/piwik-pro) · [实测对比](/zh/vs/piwik-pro)

**AI 搜索可见度与 GEO 监控**

- [Peec AI](/zh/docs/migrate/peec-ai) · [实测对比](/zh/vs/peec-ai)
- [Otterly.AI](/zh/docs/migrate/otterly-ai) · [实测对比](/zh/vs/otterly-ai)
- [Profound](/zh/docs/migrate/profound) · [实测对比](/zh/vs/profound)
- [Semrush AI Visibility](/zh/docs/migrate/semrush) · [实测对比](/zh/vs/semrush)

**中文与国内统计**

- [51.la 统计](/zh/docs/migrate/51la) · [实测对比](/zh/vs/51la)

## 双计期间为什么数字不会 100% 相等

- **真人与 AI 分开计数**：A7s 把真人访客与 AI 爬虫、实时抓取、AI Agent 和普通机器人拆开统计，而旧工具可能混计或全部过滤。
- **跨天独立访客口径**：像 Plausible / Umami 这类纯无 Cookie 工具每天午夜或按会话重置访客哈希；A7s 默认用第一方随机 ID 跨天识别回访用户。**单日访客也可能相差超过 10%，天数越长差距通常越大；应该接近的是浏览量**。原因见[访客数为什么和 Plausible 不同](/zh/docs/comparing-numbers#plausible)。如果想保持每天重置口径，可开启[无 Cookie 模式](/zh/docs/privacy-options)。
- **跳出率对齐**：如果旧工具跳过了被动曝光类事件，双计期间镜像到 A7s 时也请保持同样的过滤条件，以免被动事件把单页会话判成已互动。
