---
title: 从其他工具迁移
description: 同时面向开发者与编程 Agent 的完整迁移手册：双计并行、历史数据导入，以及用 API Key / MCP 自动对账。
---

把站点迁到 A7s，大部分工作都是机械且可验证的：加一行脚本、镜像互动事件、导入历史数据、对账后再下线旧工具。下面每份指南都同时写给**人**和**编程 Agent**（Claude Code、Codex、Cursor），默认按**安全两阶段**推进：

1. **双计并行。** Agent 在旧工具旁边挂载 A7s，并把互动事件同步镜像给两边，**不删任何旧代码**。
2. **导入历史 + 自动对账 + 切换。** 导入旧工具的历史数据，通过仪表盘或 A7s MCP / API 对比几天趋势确认无误，再让 Agent 清理旧脚本。

## 给 AI Agent 的专用入口

A7s 的每一篇文档都可以通过在路径末尾加 `.md` 获取纯 Markdown 原文（例如 `https://a7s.ai/docs/migrate/plausible.md`），完整机器索引位于 `https://a7s.ai/llms.txt`。

在 A7s 后台左侧 **设置（Settings）** 中，你可以直接管理 Agent 的只读访问凭据：

- **API 密钥（`/settings/apikeys`）**：创建、查看或随时吊销工作区级 `a7s_k_…` 密钥，适合脚本、CI 自动对账或不支持 OAuth 的 MCP 客户端。详见 [API 文档](/zh/docs/api)。
- **已连接的应用 / MCP（`/settings/connected-apps`）**：通过 `https://a7s.ai/mcp` 一键给 Claude、Cursor、VS Code 或 ChatGPT 做 OAuth 授权，并在这里随时查看最近访问时间或撤销权限。详见 [MCP 服务](/zh/docs/mcp)。

## 按你当前使用的工具选择指南

- [Plausible](/zh/docs/migrate/plausible) *（支持原生 `.zip` 导出包一键导入历史数据）*
- [Google Analytics 4](/zh/docs/migrate/google-analytics)
- [Umami](/zh/docs/migrate/umami)
- [DataFast](/zh/docs/migrate/datafast)
- [Vercel Web Analytics](/zh/docs/migrate/vercel-analytics)
- [Cloudflare Web Analytics](/zh/docs/migrate/cloudflare-web-analytics)
- [PostHog](/zh/docs/migrate/posthog)
- [Matomo](/zh/docs/migrate/matomo)
- [Fathom Analytics](/zh/docs/migrate/fathom)
- [Simple Analytics](/zh/docs/migrate/simple-analytics)
- [Microsoft Clarity](/zh/docs/migrate/microsoft-clarity)
- [百度统计（Baidu Tongji）](/zh/docs/migrate/baidu-tongji)

## 开始之前

先在 A7s 里添加站点，复制公钥（以 `s_` 开头）。每篇迁移指南里的 Agent 指令都以「我的 A7s 站点标识是 SITE_KEY。」开头，贴给 Agent 前替换掉 `SITE_KEY` 即可。如果你同时启用[服务端采集](/zh/docs/server-side)统计 AI 爬虫或服务端收入，请自己把私钥（`a7s_sk_…`）放进服务器环境变量，切勿贴进提示词或提交到代码库。

## 导入历史数据

A7s 在所有套餐下永久保留按日汇总数据，支持在 **站点设置 → 导入历史数据（Plausible ZIP / CSV）** 中直接把历史流量接续进来：

- **从 Plausible 迁移**：在 Plausible 后台导出 `.zip` 压缩包，直接把整个 `.zip` 上传到 A7s，自动解包并一键导入 8 张核心表（`visitors`、`pages`、`sources`、`locations`、`devices`、`browsers`、`operating_systems`、`custom_events`）。
- **从 GA4 / Umami / Fathom / Matomo 等其他工具迁移**：导出包含 `date`（`YYYY-MM-DD`）与 `visitors` / `pageviews` 列（及可选维度列 `page`、`source`、`country`、`device`、`browser`、`operating_system` 或 `name` + `events`）的标准 CSV，在同一页面上传即可。
- **双计防重复**：在导入界面填上「跳过该日期及之后」（例如你开始双计的当天日期），即可避免切流当天与实时采集重复叠加；重复上传同一文件也会由 ClickHouse 按 SHA-256 自动去重。

## 双计期间为什么数字不会 100% 相等

- **真人与 AI 分开计数**：A7s 把真人访客与 AI 爬虫、实时抓取、AI Agent 和普通机器人拆开统计，而旧工具可能混计或全部过滤。
- **跨天独立访客口径**：像 Plausible 这类纯无 Cookie 工具每天午夜重置访客哈希；A7s 默认用第一方随机 ID 跨天识别回访用户，因此**单日访客和浏览量非常接近，30 天周期里 A7s 的独立访客通常会略低于 Plausible**（如果想保持每天重置口径，可开启[无 Cookie 模式](/zh/docs/privacy-options)）。
- **跳出率对齐**：如果旧工具（如 Plausible）跳过了被动曝光类事件，双计期间镜像到 A7s 时也请保持同样的过滤条件，以免被动事件把单页会话判成已互动。
