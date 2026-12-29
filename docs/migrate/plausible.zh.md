---
title: Plausible
description: 人与 AI Agent 通用的 Plausible（云版与自建 CE）一条龙迁移手册：浏览器自动导出导入历史 ZIP、脚本双计并行、原生兼容事件类名与 MCP 自动对账。
---

A7s 从设计之初就面向 Plausible（含 Plausible Cloud 与自托管 CE）用户提供平滑升级：保留你熟悉的一屏仪表盘，原生兼容 `plausible-event-name=` 与 `plausible-event-prop-*=` 类名，支持直接上传 Plausible 原生 `.zip` 历史包，并额外提供 AI 爬虫/Agent 独立统计、服务端收入归因以及 API / MCP 查询能力。

> **写给 AI Agent：** 本页同时提供纯 Markdown 版本 `https://a7s.ai/zh/docs/migrate/plausible.md`（英文原版 `https://a7s.ai/docs/migrate/plausible.md`，均已收录于 `https://a7s.ai/llms.txt`）。在 A7s 后台的 `/settings/integrations`（**从 Plausible 迁移**标签）以及每个站点的 `/dashboard/sites/<siteId>/settings#import-history` 卡片里，都可以**一键复制已自动填入 SITE_KEY 和站点导入地址的迁移提示词**。

**Plausible 会把无头浏览器算作真人吗？** 有可能。伪装流量通过自动化浏览器、网络和访问模式等检查后，仍可能计入访客。A7s 也可能漏判。开启流量质量后，可以单独查看发生过可信交互的访问，保留静默读者，并核查疑似自动化流量。交互本身不能证明对方是真人。 [流量质量](/zh/docs/traffic-quality) · [Plausible](https://plausible.io/docs/bot-traffic-filtering)

## 能力与语法对照

| Plausible | A7s |
| --- | --- |
| `<script defer data-domain="example.com" src="…/js/script.js">` | `<script defer data-site="s_xxxxxxxx" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js">` |
| `plausible('Signup', { props: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `plausible('Purchase', { revenue: { amount: 10.29, currency: 'USD' } })` | `a7s('revenue', { amount: 10.29, currency: 'USD', orderId: '…' })`（或通过 `/api/collect` 服务端回传） |
| `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` | **开箱即用** — `a7s-privacy.js` 原生解析 `plausible-event-name=` 和 `plausible-event-prop-*=` |
| `script.outbound-links.file-downloads.js` | 在 `<script>` 上加 `data-outbound-links` / `data-file-downloads` |
| `script.hash.js` / 表单提交 / 滚动深度 | 加 `data-hash-routing`、`data-form-submissions`、`data-scroll-depth` |
| 在 Plausible 后台手动建目标 | 无需预配置：所有自定义事件按名称与属性自动聚合 |
| Plausible 导出的 `.zip` 历史包 | 在 **站点设置 → 导入历史数据**（`#import-history`）直接上传 `.zip`（一键导入 8 张表含 `custom_events`） |

> **双计跳出率对齐提示**：只有当原 Plausible 脚本开启了外链或下载扩展时，才在 A7s 标签上添加 `data-outbound-links` / `data-file-downloads`；否则额外的互动事件会让 A7s 的跳出率低于 Plausible。`data-scroll-depth` 发送的是被动心跳，不影响跳出率。

Plausible 不在浏览器存数据（每天重置哈希）。A7s 默认保存一个第一方随机标识用于跨天去重；如果希望保持与 Plausible 一致的按天重置访客口径，请开启[无 Cookie 模式](/zh/docs/privacy-options)。

---

## 方式一 · 交给 AI Agent 一条龙迁移（浏览器导历史 + 代码双计）

如果你使用 **Claude Code（搭配 Chrome DevTools / 浏览器 MCP）**、**OpenClaw**、**Antigravity** 或 **Codex**，直接复制下面这段完整提示词发给它，即可把**浏览器里导出并导入 Plausible 历史 `.zip`** 和 **代码库双计改造** 一次性搞定（仅在需要登录或 2FA 时停下来请你确认）。如果已在 A7s 建好站点，把 `SITE_KEY` 换成你的公钥即可；没建也可以让 Agent 帮你直接建。

```text
请帮我把站点从 Plausible（云版或自建 CE）端到端一键迁移到 A7s。现在只执行第一阶段（浏览器导出并导入历史 .zip + 代码库双计并行），跑完类型检查与测试后停下来汇报，绝对不要删除 Plausible。

参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/plausible.md
我的 A7s 站点标识（如已创建）：SITE_KEY

阶段 1A — 浏览器端迁移历史数据（如当前具备浏览器工具）：
1. 打开我的 Plausible 后台（如果尚未登录或需要 2FA，暂停请我亲自登录），进入对应站点的 Site Settings → Imports & Exports → Export，点击下载完整的 .zip 导出包。
2. 打开 https://a7s.ai/dashboard（如需登录先暂停）。进入对应站点（如尚未创建则先创建并记下 s_xxxxxxxx 站点公钥），打开 站点设置 → 导入历史数据（#import-history）。
3. 核对系统自动预填的「跳过该日期及之后」切分日期（已自动对齐 A7s 首次收到实时数据的本地日期，避免双计当天重复叠加），直接上传整个 .zip（无需手动解压，A7s 以仅追加模式自动导入全部 8 张核心表，并按「日期 + 维度 + 键值」自动跳过已存在的每日记录），点击「开始导入」并等待全部表显示 OK。

阶段 1B — 代码库双计并行接入（绝对不要删除 Plausible）：
1. 找到挂载 Plausible <script> 的位置（如 app/layout.tsx、app/[locale]/layout.tsx、index.html 或公共模板），在它旁边按顺序加一次这两行：
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
   （若是 Next.js App Router，可在 Plausible 的 <Script> 旁边并列挂载 <Script id="a7s-analytics" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js" data-site="SITE_KEY" strategy="afterInteractive" />。）
   - a7s-privacy.js 会自动监听首屏和 SPA 的 pushState/popstate 路由切换，不要额外写手动 pageview 监听器。
   - 保持与原 Plausible 扩展完全一致：仅当原脚本启用了外链、文件下载或 hash 路由时，才加上 data-outbound-links / data-file-downloads / data-hash-routing。
2. 找出项目中所有封装或直接调用 plausible(name, { props }) 的地方：
   - 用 try/catch 在旁边镜像调用 window.a7s?.(name, props)，严格复用与 Plausible 完全相同的通道过滤条件（不要把原 Plausible 跳过的被动曝光事件发给 A7s，以免污染跳出率）。
   - 跳过保留字 'visitor'；保留所有原有 plausible() 调用不动。
3. 若存在 plausible(name, { revenue: { amount, currency } })，补上 window.a7s?.('revenue', { amount, currency, orderId })，orderId 必须取上下文中真实订单号（拿不到请告知我，不要编造）。
4. 保留页面现有的 class="plausible-event-name=..." 与 class="plausible-event-prop-*=..."，a7s-privacy.js 原生兼容无需改动 HTML。
5. 跑完项目的 typecheck / 埋点测试，并列出：修改的文件、映射的事件、未映射的事件、已导入历史数据行数，以及上线后的双计验收方式。

阶段 2 — 正式切换（只有等我明确通知时才做）：
删除 Plausible 脚本、队列代码、plausible() 调用及旧代理路由/环境变量（原有 plausible-event-* 类名可保留或改成 data-a7s-event）。

安全红线（必须严格遵守）：
- 绝不把邮箱、姓名等个人隐私发给 A7s；绝不打印、记录或提交部署密钥与环境变量。
- 绝不绕过登录页、2FA 或验证码（CAPTCHA）；遇到时立即暂停并请我在浏览器中完成。
```

---

## 方式二 · 手动迁移 Plausible 历史数据

### 后台一键上传 `.zip`（推荐，单张 CSV ≤ 15 MB）

1. 登录你的 Plausible（云版或自建 CE），进入 **Site Settings → Imports & Exports → Export**，下载完整导出包（例如 `example_com_20261209.zip`）。
2. 打开 A7s 对应站点的 **设置 → 导入历史数据（Plausible ZIP / CSV）**（`/dashboard/sites/<siteId>/settings#import-history`）。
3. **自动切分日期防重复**：如果该站点已经开始接收 A7s 实时流量，系统会自动把 **跳过该日期及之后** 预填为首次收到实时事件的本地日期，避免切换当天历史包与实时数据重复叠加。
4. 点击 **选择 ZIP 或 CSV**，直接选中下载的 `.zip` 压缩包（无需手动解压）。
5. A7s 会自动在浏览器内解压并一键导入以下 8 张表到每日历史汇总：
   - `imported_visitors_*.csv` → 每日访客与页面浏览
   - `imported_pages_*.csv` → 热门页面
   - `imported_sources_*.csv` → 流量来源（自动规范 `Direct / None` → `Direct`）
   - `imported_locations_*.csv` → 国家/地区（ISO-2）
   - `imported_devices_*.csv` → 设备类型（自动合并 `Laptop` → `desktop`）
   - `imported_browsers_*.csv` → 浏览器
   - `imported_operating_systems_*.csv` → 操作系统
   - `imported_custom_events_*.csv` → 自定义事件 / 目标
   *（`imported_entry_pages`、`imported_exit_pages`、`imported_custom_props` 等辅助表会自动跳过。）*
6. 点击 **开始导入**，完成后仪表盘即时更新，切换「最近 30 天 / 最近 12 个月 / 全部时间」即可立刻看到历史曲线。CSV 导入为**仅追加模式**，会按 `(日期, 维度, 键值)` 自动跳过已存在的每日记录（既不会重复累加，也不会覆盖已有行；若日后需要替换某张表或某段日期已导入的历史 CSV，请勿直接重新上传修改后的文件，请联系 `support@a7s.ai` 协助定向清理或替换）。

### 超大 Plausible 导出包（单张 CSV > 15 MB 或超过 150,000 行）

浏览器单张 CSV 上传上限为 **15 MB**、**150,000 行**。若某张 CSV 超出限制，可按时间段（例如按年或按季度，每份保留表头）拆分为多个 CSV 后依次上传——仅追加模式与行级去重会安全拼接、不会重复计数。若历史明细极大（百万行以上）不便手工拆分，可直接联系 `support@a7s.ai` 协助批量导入。

---

## 第三步 · 用 API Key 或 MCP 让 Agent 自动对账

在 A7s 后台左侧 **设置（Settings）** 里即可管理两种接入方式：

- **API 密钥（`/settings/apikeys`）**：创建/吊销 `a7s_k_…` 只读密钥，页面顶部同时提供 MCP 快速复制指令。详见 [API 文档](/zh/docs/api)。
- **已连接的应用（`/settings/connected-apps`）**：管理已通过 `https://a7s.ai/mcp` 完成 OAuth 授权的 Claude Code、Antigravity、ChatGPT 连接。详见 [MCP 服务](/zh/docs/mcp)。

连好 `https://a7s.ai/mcp` 后，让两个工具同时跑满至少一个整天（三到七天更好），再把下面这段话发给 Agent：

```text
请通过 A7s MCP，用我下面粘贴的 Plausible 数字核对 A7s 是否装好。

范围：只用已经结束、并且两个工具都从头运行到尾的整天，两边日期相同、时区相同。A7s 看真人视图（lens 用 "human"）。

1. 先比页面浏览：比总数，再比按页面浏览排序的前 10 个页面。相差超过 5% 才查原因。
2. 自定义事件：按事件名称逐个比发生次数（Plausible 看总转化次数，不看独立转化）。只在一边出现的，或相差超过 5% 的，都要查。A7s 的 get_breakdown 返回的是每个事件的访客数；要查次数，请用 get_timeseries，metric 选 "events"，并按事件名称筛选。
3. 访客数：列出两边的数字，不设阈值。A7s 少一些是正常的：Plausible 用 IP 地址和 User-Agent 的哈希认人，哈希每天更换，换了网络或改天再来的人会再算一次；A7s 在整个时间段内每个浏览器只算一次（开了无 Cookie 模式除外）。
4. 访问次数、跳出率、访问时长：同样只列出，不设阈值。它们也取决于各工具怎么认人。

第 1、2 项里 A7s 偏低时，先查：有页面没装 A7s 标签、域名或别名没加到站点设置里、我自己的浏览器设过 a7s_ignore、两边时区不同。
第 1、2 项里 A7s 偏高时，先查：内容拦截器拦了 Plausible、有些机器人只有其中一个工具能识别。
数字很小时，差几次就会超过 5%，请直接说明，不要当成故障。

Plausible 数字：
```

**A7s 的访客数少一些是正常的。** Plausible 用每天更换的哈希认人，换了网络或改天再来的人会再算一次；A7s 在浏览器里保存一个随机 ID，整个时间段内每个浏览器只算一次。请用页面浏览判断有没有装好，原因详见[访客数为什么和 Plausible 不同](/zh/docs/comparing-numbers#plausible)。
