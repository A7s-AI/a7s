---
title: 快速开始
description: 几分钟把 A7s 装到网站上，看到真人和 AI 分开计数。
---

A7s 把网站的访客分成两类来数：用浏览器的真人，和读你页面的 AI。它还会告诉你哪些 AI 助手把人带了过来；如果你上报了付款，还能看到每个来源带来多少收入。

[看哪些访问发生了可信交互 →](/zh/docs/traffic-quality)

## 1. 注册账户

用 Google 账号或邮箱验证码[注册](/zh/auth/register)。免费版不用绑卡。注册后会自动得到一个工作区，站点都放在工作区里。

## 2. 添加站点

在仪表盘里添加站点，填上域名，比如 `example.com`。它的子域名也算在同一个站点里。再选一个时区，报表里的“一天”从这个时区的零点算起。

添加完成后，A7s 会给出这个站点的脚本标签，其中 `data-site` 的值就是站点标识。站点标识是公开的，会出现在你的网页里，作用只是告诉 A7s 这条记录属于哪个站点。

## 3. 加上脚本标签

把标签放进每个页面的 `<head>` 里：

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

[网址隐私保护](/zh/docs/privacy-options) · 选择隐私版脚本，在浏览器里过滤网址后再上报。用新标签替换旧标签，只加载一份。保留现有的用户同意逻辑和代理配置。

把 `SITE_KEY` 换成你的站点标识。如果你的代码会在页面加载过程中调用 `a7s()`，请在它前面加上[脚本标签](/zh/docs/script)里那一行占位代码。通常网站有一个公共的布局或模板来渲染所有页面的 `<head>`，在那里加一次就够了。[脚本标签](/zh/docs/script)讲了它做什么，[单页应用](/zh/docs/single-page-apps)列出了常见框架里该放在哪儿。

这一步也可以交给编程 Agent：[交给 Agent 安装](/zh/docs/install-with-an-agent)里有一段可以直接贴给 Claude Code、Codex 或 Cursor 的话。

## 4. 确认已经生效

部署后，用浏览器打开你的网站，再打开 A7s 里这个站点的仪表盘，就能看到你刚才的访问。

![A7s 实时数据看板：真人流量、AI 爬虫、来源渠道与支付收入一屏打通](./media/dashboard-overview-zh.png)

脚本在 `localhost` 等本地地址上不发送任何数据，所以开发服务器上的页面不会被统计。想在本地试，可以再添加一个域名为 `localhost` 的站点，并在开发时给标签加上 `data-debug`。这样它会在 `localhost` 上发送，并在浏览器控制台里打印每个事件：

```html
<script defer data-debug data-site="LOCALHOST_SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

## 5. 看见不执行 JavaScript 的 AI

脚本能数到真人，以及在浏览器里干活的 AI Agent。但 AI 爬虫、为了回答某个问题实时读取页面的 AI 助手，通常只下载 HTML，不执行里面的脚本，任何脚本都看不到它们。而你的服务器能看到每一个请求。[服务端采集](/zh/docs/server-side)介绍了怎么用几行代码把这些请求上报给 A7s。

## 接下来

- [自定义事件](/zh/docs/custom-events)：注册、下载，以及其他你想统计的动作。
- [收入归因](/zh/docs/revenue)：零代码接入 Stripe / Creem / Waffo / Dodo Payments（含 365 天回填），或用接口上报每笔订单。
- [数据集成](/zh/docs/integrations)：接入 Google Search Console（16 个月 + 4 大 SEO 雷达）、Cloudflare 边缘与 AI 爬虫、GA4 一键历史导入与支付连接器。
- [MCP 服务与 Ask AI](/zh/docs/mcp)：用 46 个原生 MCP 工具直连 Claude Code / Cursor / Codex / OpenClaw（23 项核心流量、工作区、会话、AI 爬虫、GSC、Cloudflare、收入与标注工具 + 23 项 SEO & AI 增长智能工具），或一键复制 19 模块 Ask AI 情报包与只读密钥。
- [从其他工具迁移](/zh/docs/migrate)：一键导入 GA4（OAuth / CSV）、Plausible（`.zip` / CSV）、Umami（原始事件表自动拆 8 维 / 汇总 CSV）、Fathom、Simple Analytics、Matomo 历史数据，附 Agent 可直接执行的双计迁移手册。
- [套餐与限额](/zh/docs/plans-and-limits)：哪些流量计入套餐用量。
- [反馈与支持](/zh/docs/feedback-and-support)：在 GitHub 公开仓库提交 Bug、提功能建议或改进这套文档。
