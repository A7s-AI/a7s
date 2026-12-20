<div align="center">

<a href="https://a7s.ai">
  <img src="https://raw.githubusercontent.com/A7s-AI/.github/main/assets/logo.png" alt="A7s Analytics Logo" width="68" height="68" />
</a>

<h1>A7s Analytics — Official Agent Skills, Telemetry Auditors &amp; Docs</h1>

<p>
  <strong>Web analytics built for the AI agent era — humans, AI, and revenue on one clean page.</strong><br/>
  Official MIT-licensed Agent Skills suite (4 focused skills + zero-dependency offline code auditors), 8-language documentation, and public issue tracker for <a href="https://a7s.ai"><strong>a7s.ai</strong></a>.
</p>

<p>
  <a href="https://a7s.ai"><img src="https://img.shields.io/badge/Website-a7s.ai-141112?style=for-the-badge" alt="Website" /></a>
  <a href="https://a7s.ai/share/demo"><img src="https://img.shields.io/badge/Live_Demo-Explore-A8423F?style=for-the-badge" alt="Live Demo" /></a>
  <a href="https://a7s.ai/docs"><img src="https://img.shields.io/badge/Docs-a7s.ai%2Fdocs-141112?style=for-the-badge" alt="Docs" /></a>
  <a href="https://glama.ai/mcp/connectors/ai.a7s/a7s"><img src="https://glama.ai/mcp/connectors/ai.a7s/a7s/badges/score.svg" alt="A7s.ai (A7s Analytics) MCP connector on Glama" height="28" /></a>
  <a href="https://hol.org/registry/plugins/a7s-ai%2Fa7s-analytics?utm_source=hol_marketplace&utm_medium=plugins_badge&utm_campaign=plugins&utm_content=a7s-ai%2Fa7s-analytics&ref=plugin-author-015ba8a6"><img src="https://hol.org/api/registry/badges/plugin?slug=a7s-ai%2Fa7s-analytics&metric=release&format=svg" alt="HOL Guard" height="28" /></a>
  <a href="https://github.com/A7s-AI/a7s/issues/new/choose"><img src="https://img.shields.io/badge/Feedback-Open_an_Issue-A8423F?style=for-the-badge" alt="Open an Issue" /></a>
</p>

<p>
  <a href="#english"><strong>English</strong></a> &nbsp;·&nbsp; <a href="#chinese"><strong>中文说明</strong></a> &nbsp;·&nbsp; <a href="./CHANGELOG.md"><strong>Changelog / 更新日志</strong></a> &nbsp;·&nbsp; <a href="./CONTRIBUTING.md"><strong>Contributing Guide / 文档贡献指南</strong></a> &nbsp;·&nbsp; <a href="#connect"><strong>WeChat &amp; X / 关注公众号</strong></a>
</p>

<br/>

<a href="https://a7s.ai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/A7s-AI/.github/main/assets/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/A7s-AI/.github/main/assets/hero-light.png" />
    <img src="https://raw.githubusercontent.com/A7s-AI/.github/main/assets/hero-light.png" alt="A7s Analytics — Web Analytics for the AI Agent Era" width="100%" />
  </picture>
</a>

</div>

---

<a id="english"></a>

## Keep campaign reports while filtering URLs

[URL privacy](./docs/privacy-options.md) removes unneeded query parameters and fragments in the browser. Choose which campaign fields to keep, mask dynamic paths and skip an event with a synchronous callback. Use `a7s-privacy.js` or `a7s-quality-privacy.js`. Existing tags stay compatible until you replace and redeploy them. Configure cookieless mode independently.

## SEO & AI Growth Intelligence, Live Lighthouse & Fix Prompts

Switch any site to **SEO & AI** to audit `robots.txt` AI crawlers, `/llms.txt`, and JSON-LD, run asynchronous **Live Lighthouse** audits with Core Web Vitals and prioritized issues, and **Copy Fix Prompt** straight into Claude Code, Codex, or Cursor. Read the [SEO & AI guide](./docs/seo-and-ai.md) or explore the read-only [SEO & AI showcase (`demo.a7s.ai`)](https://a7s.ai/share/demo/seo-ai) without signing in.

New guides: [WordPress (exclude logged-in users)](./docs/wordpress.md) · [Visitor journey (entry → exit pages)](./docs/visitor-journey.md) · [Comparing with other tools](./docs/comparing-numbers.md)

## See which visits included trusted input

Disguised browser automation can pass the filters in [Plausible](https://plausible.io/docs/bot-traffic-filtering), [GA4](https://support.google.com/analytics/answer/18765056?hl=en) and A7s. [Try the Traffic quality example](https://a7s.ai/docs/traffic-quality) or [read the setup guide](./docs/traffic-quality.md). One optional script lets you investigate suspicious Direct traffic and filter whole visits without losing the landing page.

[Case study · Why A7s and Plausible differed by 1,459 visitors in one day](https://a7s.ai/blog/traffic-quality-headless-browsers) · [中文图文版](https://a7s.ai/zh/blog/traffic-quality-headless-browsers)

## About This Repository

The A7s Analytics core platform (`a7s.ai`) is proprietary software, while **our official Agent Skill &amp; MCP Plugin, all 8-language documentation, and community issue tracking live publicly right here**:

1. **Install the Official Agent Skill &amp; Plugin (`MIT`)**: Teach Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, or OpenCode to install `a7s-privacy.js`, run safe two-stage migrations (GA4 / Plausible / Umami / Fathom / Matomo), and audit traffic, AI crawlers, GSC SEO radars, Cloudflare `4xx`/`5xx`, and revenue via our **remote MCP server** (`https://a7s.ai/mcp`, Official MCP Registry `ai.a7s/a7s`).
2. **Report Bugs & Request Features**: Found an edge case, integration request, or dashboard bug? [Open an Issue](https://github.com/A7s-AI/a7s/issues/new/choose).
3. **Contribute Documentation (Text, Images & Videos)**: Every page under [`https://a7s.ai/docs`](https://a7s.ai/docs) (and its agent-readable `.md` endpoints + [`/llms.txt`](https://a7s.ai/llms.txt)) is synced from the [`docs/`](./docs) folder in this repository.

### Quick Install: Agent Skill &amp; MCP Plugin

```bash
# 1. Universal Agent Skill CLI (Claude Code, Codex, Cursor, Gemini CLI, OpenCode, etc.)
npx skills add A7s-AI/a7s

# 2. Claude Code — add the remote MCP server directly (OAuth 2.1)
claude mcp add --transport http a7s https://a7s.ai/mcp

# 3. Claude Code — install as a plugin (includes SKILL.md + mcp.json)
/plugin marketplace add A7s-AI/a7s
/plugin install a7s-analytics@a7s
```

For **Cursor** (`.cursor/mcp.json`) or **OpenCode** (`opencode.json`):

```json
// .cursor/mcp.json
{
  "mcpServers": {
    "a7s": { "url": "https://a7s.ai/mcp" }
  }
}
```

```json
// opencode.json
{
  "mcp": {
    "a7s": {
      "type": "remote",
      "url": "https://a7s.ai/mcp"
    }
  }
}
```

See [`skills/a7s-analytics/SKILL.md`](./skills/a7s-analytics/SKILL.md) and [`https://a7s.ai/docs/mcp`](https://a7s.ai/docs/mcp) for the full tool reference and permission guardrails (`stats:read`, `site:write`, `intelligence:spend`).

### Included Agent Skills (`MIT`, 3 Work Completely Offline)

| Skill | Bundled Engine / Reference | Works Offline? | What It Does |
| :--- | :--- | :---: | :--- |
| [`telemetry-code-audit`](./skills/telemetry-code-audit/SKILL.md) | [`audit-telemetry.js`](./skills/telemetry-code-audit/scripts/audit-telemetry.js) | **Yes (zero deps)** | Static code scan for duplicate script mounts, manual SPA double-counting, PII passed into events, hardcoded secrets, passive bounce-rate traps, and proxy/CSP gaps. |
| [`ai-crawler-readiness`](./skills/ai-crawler-readiness/SKILL.md) | [`audit-ai-crawlers.mjs`](./skills/ai-crawler-readiness/scripts/audit-ai-crawlers.mjs) | **Yes (zero deps)** | Evaluates `robots.txt` across 10 AI search/citation vs. training user agents, validates `llms.txt` & sitemap/canonical/JSON-LD hygiene, and optionally cross-checks live A7s MCP logs. |
| [`seo-telemetry-triage`](./skills/seo-telemetry-triage/SKILL.md) | [`triage-decision-tree.md`](./skills/seo-telemetry-triage/references/triage-decision-tree.md) | **Yes (CSV/logs)** | Maps AI Overview CTR drops, Striking Distance / cannibalization, `4xx`/`5xx` broken links, and conversion gaps to ICE-ranked codebase diffs. |
| [`a7s-analytics`](./skills/a7s-analytics/SKILL.md) | [`inventory-analytics.mjs`](./skills/a7s-analytics/scripts/inventory-analytics.mjs) | **Yes (inventory)** | Scans 11 analytics providers & custom event call sites (`interactive` vs. `passive-skip`) to build a safe two-stage migration plan and optional A7s MCP parity check. |

### Repository Layout

```text
.
├── skills/
│   ├── telemetry-code-audit/  # Offline static telemetry/PII/secret/CSP auditor (MIT)
│   ├── ai-crawler-readiness/  # Offline robots.txt (10 AI bots), llms.txt & SEO auditor (MIT)
│   ├── seo-telemetry-triage/  # 4-quadrant telemetry-to-code triage & ICE workflow (MIT)
│   └── a7s-analytics/         # 11-provider legacy analytics inventory & migration skill (MIT)
├── .claude-plugin/            # Claude Code plugin & marketplace manifests
├── plugin.json                # Cross-client Agent Plugin manifest (Agent Plugins v1.0.0)
├── mcp.json                   # Remote Streamable HTTP MCP config (https://a7s.ai/mcp)
├── server.json                # Official MCP Registry manifest (ai.a7s/a7s)
├── SECURITY.md                # Security disclosure policy
├── docs/                      # All documentation pages across 8 languages
│   ├── index.md               # English (/docs)
│   ├── index.zh.md            # Simplified Chinese (/zh/docs)
│   ├── migrate/               # Migration guides (/docs/migrate/*)
│   └── media/                 # Images (.png, .jpg, .webp, .gif, .svg) & videos (.mp4, .webm)
├── scripts/
│   └── validate-docs.mjs      # Frontmatter, media link & XSS safety validator
└── CONTRIBUTING.md            # How to edit docs and embed images/videos
```

### Supported Languages (8 Locales)

Every documentation slug has an English base file (`docs/<slug>.md`) alongside full native translations in 7 languages:

| Locale | Language | File Pattern in `docs/` | Live Documentation URL | Agent Markdown URL |
| :--- | :--- | :--- | :--- | :--- |
| `en` | English (Base) | `<slug>.md` | [`a7s.ai/docs`](https://a7s.ai/docs) | [`a7s.ai/docs.md`](https://a7s.ai/docs.md) |
| `zh` | 简体中文 (Simplified Chinese) | `<slug>.zh.md` | [`a7s.ai/zh/docs`](https://a7s.ai/zh/docs) | [`a7s.ai/zh/docs.md`](https://a7s.ai/zh/docs.md) |
| `de` | Deutsch (German) | `<slug>.de.md` | [`a7s.ai/de/docs`](https://a7s.ai/de/docs) | [`a7s.ai/de/docs.md`](https://a7s.ai/de/docs.md) |
| `es` | Español (Spanish) | `<slug>.es.md` | [`a7s.ai/es/docs`](https://a7s.ai/es/docs) | [`a7s.ai/es/docs.md`](https://a7s.ai/es/docs.md) |
| `pt` | Português (Portuguese) | `<slug>.pt.md` | [`a7s.ai/pt/docs`](https://a7s.ai/pt/docs) | [`a7s.ai/pt/docs.md`](https://a7s.ai/pt/docs.md) |
| `fr` | Français (French) | `<slug>.fr.md` | [`a7s.ai/fr/docs`](https://a7s.ai/fr/docs) | [`a7s.ai/fr/docs.md`](https://a7s.ai/fr/docs.md) |
| `ja` | 日本語 (Japanese) | `<slug>.ja.md` | [`a7s.ai/ja/docs`](https://a7s.ai/ja/docs) | [`a7s.ai/ja/docs.md`](https://a7s.ai/ja/docs.md) |
| `ko` | 한국어 (Korean) | `<slug>.ko.md` | [`a7s.ai/ko/docs`](https://a7s.ai/ko/docs) | [`a7s.ai/ko/docs.md`](https://a7s.ai/ko/docs.md) |

Every live documentation page includes an **Edit on GitHub** link localized to the exact language file currently being viewed. See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for full instructions on editing multi-language pages and embedding screenshots or `.mp4` / `.webm` walkthrough videos.

### Compare A7s Analytics vs 32 Analytics & AI Visibility Tools

Looking to migrate from another tool? Explore our live-tested **[32+ Alternatives Hub (`a7s.ai/alternatives`)](https://a7s.ai/alternatives)** (with measured script gzip sizes, real 2026 pricing, and live screenshots) or jump straight into top head-to-head comparisons & agent-executable migration playbooks:

- **Lightweight & Privacy**: [vs Plausible](https://a7s.ai/vs/plausible) · [vs Fathom](https://a7s.ai/vs/fathom) · [vs Umami](https://a7s.ai/vs/umami) · [vs Simple Analytics](https://a7s.ai/vs/simple-analytics) · [vs Pirsch](https://a7s.ai/vs/pirsch) · [vs Swetrix](https://a7s.ai/vs/swetrix) · [vs Cabin](https://a7s.ai/vs/cabin) · [vs GoatCounter](https://a7s.ai/vs/goatcounter) · [vs Ahrefs Analytics](https://a7s.ai/vs/ahrefs-web-analytics)
- **Indie Revenue & Product**: [vs DataFast](https://a7s.ai/vs/datafast) · [vs Seline](https://a7s.ai/vs/seline) · [vs OpenPanel](https://a7s.ai/vs/openpanel) · [vs Rybbit](https://a7s.ai/vs/rybbit) · [vs Vemetric](https://a7s.ai/vs/vemetric) · [vs PostHog](https://a7s.ai/vs/posthog) · [vs Mixpanel](https://a7s.ai/vs/mixpanel) · [vs Amplitude](https://a7s.ai/vs/amplitude)
- **Enterprise, Platform & Replay**: [vs GA4](https://a7s.ai/vs/google-analytics) · [vs Matomo](https://a7s.ai/vs/matomo) · [vs Piwik PRO](https://a7s.ai/vs/piwik-pro) · [vs Vercel Analytics](https://a7s.ai/vs/vercel-analytics) · [vs Cloudflare Analytics](https://a7s.ai/vs/cloudflare-web-analytics) · [vs Microsoft Clarity](https://a7s.ai/vs/microsoft-clarity) · [vs Hotjar](https://a7s.ai/vs/hotjar)
- **AI Search / GEO & Asia**: [vs Peec AI](https://a7s.ai/vs/peec-ai) · [vs Otterly.AI](https://a7s.ai/vs/otterly-ai) · [vs Profound](https://a7s.ai/vs/profound) · [vs Semrush AI Visibility](https://a7s.ai/vs/semrush) · [vs Baidu Tongji](https://a7s.ai/vs/baidu-tongji) · [vs 51.la](https://a7s.ai/vs/51la)

### Related Open-Source Project: A7s Builder

Building a new site or AI product from scratch? **Build with A7s Builder. Grow with A7s Analytics.** Use MIT open-source **[A7s Builder](https://builder.a7s.ai/?utm_source=github&utm_medium=readme&utm_campaign=a7s_docs_readme)** — our agent-native full-stack generator with Cloudflare Workers/D1/R2 (`cf` CLI), Stripe/Dodo/Waffo payments, 8 languages, and A7s Analytics wired in out of the box ([GitHub](https://github.com/A7s-AI/a7s-builder) · Agent playbook: `https://builder.a7s.ai/start.md`).

---

<a id="chinese"></a>

## 中文说明 · A7s Analytics 官方 Agent Skill、文档与社区 Issue 仓库

[网址隐私保护](./docs/privacy-options.zh.md)支持在浏览器中移除不需要的查询参数和井号片段，保留选定的推广字段，遮盖动态路径，或通过同步回调取消事件。请换用 `a7s-privacy.js` 或 `a7s-quality-privacy.js` 并重新部署。现有标签保持原有行为，无 Cookie 模式可独立设置。

[试试流量质量的交互示例](https://a7s.ai/zh/docs/traffic-quality)。伪装浏览器通过过滤后，Plausible、GA4 和 A7s 都可能将它计入真人访客。换用[增强版脚本](./docs/traffic-quality.zh.md)，可以按可信交互筛选整段访问，同时保留首个落地页和来源。

欢迎来到 **[A7s Analytics](https://a7s.ai)**（为 AI Agent 时代而生的网站统计工具）的公开仓库！

A7s Analytics 核心服务端与分析引擎代码不开源，但我们把 **MIT 开源的官方 Agent Skill 与多客户端插件（[`skills/a7s-analytics/`](./skills/a7s-analytics)）、全套 8 语种官方文档（含图文与视频资源）以及产品 Issue 反馈入口** 全部公开放在这里：

1. **一键安装官方 Agent Skill & MCP 插件（MIT 开源）**：
   ```bash
   # 通用 Skills CLI（支持 Claude Code / Codex / Cursor / Gemini CLI / OpenCode）
   npx skills add A7s-AI/a7s

   # Claude Code 一行接入官方远程 MCP（OAuth 2.1）
   claude mcp add --transport http a7s https://a7s.ai/mcp
   ```
   装完后直接让你的 Agent 安装带网址隐私保护的统计脚本、从 GA4 / Plausible / Umami / Fathom / Matomo 两阶段安全迁移并导入历史数据，或直接查询实时流量、AI 爬虫、GSC SEO 机会雷达、Cloudflare `4xx`/`5xx` 与收入归因，结合代码库闭环修复。
2. **提 Issue 反馈问题或建议**：不管是用着不顺手的地方、新收款渠道/框架接入需求，还是 Bug 反馈，直接点击 **[新建 Issue](https://github.com/A7s-AI/a7s/issues/new/choose)** 提交即可。
3. **补充与完善文档（支持图文与视频）**：[`https://a7s.ai/zh/docs`](https://a7s.ai/zh/docs) 上的每一篇文档（包括给 AI Agent 直接读取的 `.md` 纯文本接口和 [`/llms.txt`](https://a7s.ai/llms.txt)）都源自本仓库的 [`docs/`](./docs) 目录。

### 如何提交文档修改（含图片与视频）

- **修改文字**：直接编辑 `docs/<slug>.zh.md`（中文）或 `docs/<slug>.md`（英文）并提交 Pull Request。
- **插入图片或视频**：
  - 将图片（`.png` / `.jpg` / `.webp` / `.gif` / `.svg` / `.avif`）或视频（`.mp4` / `.webm`）放入 `docs/media/` 目录；
  - 在 `docs/<slug>.zh.md` 中使用相对路径 `![截图说明](./media/example.png)` 或 `![演示视频](./media/demo.mp4)`（若在 `docs/migrate/` 子目录下则写 `../media/...`）；
  - PR 通过自动校验并由维护者审核合并后，会通过发版工作流同步上线至 `a7s.ai`。

详细规范请查看 **[CONTRIBUTING.md](./CONTRIBUTING.md)**。

### 常用链接

- **A7s Analytics 官网**：https://a7s.ai
- **32 家竞品一手实测对比总览**：https://a7s.ai/zh/alternatives（含 [对比 Plausible](https://a7s.ai/zh/vs/plausible) · [对比 GA4](https://a7s.ai/zh/vs/google-analytics) · [对比 Fathom](https://a7s.ai/zh/vs/fathom) · [对比 Umami](https://a7s.ai/zh/vs/umami) · [对比 PostHog](https://a7s.ai/zh/vs/posthog) · [对比 DataFast](https://a7s.ai/zh/vs/datafast) · [对比百度统计](https://a7s.ai/zh/vs/baidu-tongji) · [对比 Peec AI](https://a7s.ai/zh/vs/peec-ai)）
- **中文在线实时演示站（免登录）**：https://a7s.ai/zh/share/demo · [SEO & AI 只读演示](https://a7s.ai/zh/share/demo/seo-ai)
- **新功能与热门文档**：[SEO & AI 与实时 Lighthouse（Copy Fix Prompt）](./docs/seo-and-ai.zh.md) · [WordPress 排除登录用户实测指南](./docs/wordpress.zh.md) · [访客路径（入口 → 出口页）](./docs/visitor-journey.zh.md) · [与其他工具对数](./docs/comparing-numbers.zh.md)
- **中文接入与迁移文档**：https://a7s.ai/zh/docs/migrate
- **版本更新日志**：[CHANGELOG.md](./CHANGELOG.md) · 公网版本接口：https://a7s.ai/api/version
- **提交 Issue 反馈**：https://github.com/A7s-AI/a7s/issues/new/choose

### 相关开源项目：A7s Builder

如果要从零搭建新网站或出海 AI 产品，**用 A7s Builder 做出产品，用 A7s Analytics 看懂增长。** 直接使用 MIT 开源的 **[A7s Builder](https://builder.a7s.ai/zh/?utm_source=github&utm_medium=readme&utm_campaign=a7s_docs_readme&utm_content=zh)** —— 面向编程 Agent 的全栈生成器，开箱内置 Cloudflare Workers / D1 / R2（`cf` CLI）、Stripe / Dodo / Waffo 支付、8 语国际化与 A7s Analytics 统计闭环（[GitHub 仓库](https://github.com/A7s-AI/a7s-builder) · Agent 启动手册见 `https://builder.a7s.ai/start.md` ）。

---

<a id="connect"></a>

## About the Maker &amp; Connect · 关于作者与关注方式

<table>
  <tr>
    <td width="64%" valign="middle">
      <h3>刘小排 (Liu Xiaopai)</h3>
      <p>
        Indie founder &amp; builder of <strong>Raphael AI</strong> and <strong>A7s</strong> (<strong>RAPHAEL AI PTE. LTD.</strong>).<br/>
        Sharing hands-on notes on AI products, global indie hacking, SEO growth, and agent workflows.
      </p>
      <p>
        <strong>Raphael AI</strong> &amp; <strong>A7s</strong> 创始人，专注出海 AI 产品、SEO 增长与 AI Agent 工程实践。
      </p>
      <ul>
        <li><strong>Website / 官网</strong>：<a href="https://a7s.ai">https://a7s.ai</a></li>
        <li><strong>Live Demo / 实时演示</strong>：<a href="https://a7s.ai/zh/share/demo">https://a7s.ai/zh/share/demo</a></li>
        <li><strong>Docs / 在线文档</strong>：<a href="https://a7s.ai/zh/docs">https://a7s.ai/zh/docs</a></li>
        <li><strong>X (Twitter)</strong>：<a href="https://x.com/bourneliu66">@bourneliu66</a></li>
        <li><strong>WeChat Official Account / 微信公众号</strong>：<strong>刘小排r</strong>（右侧扫码关注 →）</li>
        <li><strong>Contact / 联系邮箱</strong>：<a href="mailto:support@a7s.ai">support@a7s.ai</a></li>
      </ul>
    </td>
    <td width="36%" align="center" valign="middle">
      <img src="https://raw.githubusercontent.com/A7s-AI/.github/main/assets/wechat-qrcode.jpg" alt="微信公众号：刘小排r 二维码" width="190" />
      <br/>
      <strong>微信公众号：刘小排r</strong><br/>
      <sub>Scan to follow on WeChat</sub>
    </td>
  </tr>
</table>

---

## License

- **Agent Skills, Scripts &amp; Plugin manifests** ([`skills/`](./skills), [`.claude-plugin/`](./.claude-plugin), [`plugin.json`](./plugin.json), [`mcp.json`](./mcp.json)): licensed under the [MIT License](./skills/a7s-analytics/LICENSE).
- **Documentation content** in [`docs/`](./docs): licensed under [CC-BY-4.0](./LICENSE).

© 2026 RAPHAEL AI PTE. LTD.
