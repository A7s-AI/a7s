---
title: 反馈与支持
description: 去哪里报告 Bug、提出功能建议、改进多语言文档，以及什么时候该发邮件。
---

A7s 的全套官方文档（覆盖 8 种语言）与公开问题追踪托管在 GitHub 公开仓库：[github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s)。

产品 Bug、功能需求、集成建议和文档改进，直接在 GitHub 提交最快——别人也能搜索已有讨论、附议投票并实时跟进进展。涉及账号、账单或安全的私有事项，直接发邮件联系我们。

| 你想做的事 | 推荐入口 |
| --- | --- |
| 报告仪表盘、脚本、API 或 MCP 的 Bug | [提交 Bug 报告](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| 提出新功能、新集成或 MCP 工具建议 | [提交功能建议](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| 文档纠错、补充截图/视频或改进翻译 | [提交文档反馈](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) 或直接提 PR |
| 账号、账单退款、隐私数据或安全漏洞 | 发送邮件至 [support@a7s.ai](mailto:support@a7s.ai) |

## 在 GitHub 报告 Bug 与提建议

可以从 [Issue 模板选择页](https://github.com/A7s-AI/a7s/issues/new/choose) 开始，也可以先检索 [已有 Issue](https://github.com/A7s-AI/a7s/issues)。支持直接用 **中文** 或 **English** 填写。

- **报告 Bug**：从 `a7s.ai` 任意页面点击 **报告 Bug** 时，表单会自动带入当前线上版本号；即使直接去 GitHub 新建并留空版本号，仓库自动化也会从 [`https://a7s.ai/api/version`](https://a7s.ai/api/version) 自动补齐。补充复现步骤、涉及模块，以及浏览器或 AI Agent 客户端信息，能帮我们更快定位并修复。
- **功能建议**：欢迎直接描述你的使用场景——例如希望新增某个收款渠道、迁移工具、报表维度或 MCP 能力。

## 在 GitHub 改进这套文档

`a7s.ai/zh/docs` 上的每一篇文档（包括给 AI Agent 直接读取的 `.md` 纯文本接口、截图与演示视频），都直接同步自 `A7s-AI/a7s` 仓库的 [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) 目录。

- 点击任意文档顶部或底部的 **在 GitHub 编辑此页**，就能直达当前语种对应的 Markdown 源文件（英文为 `docs/<slug>.md`，简体中文为 `docs/<slug>.zh.md`）。
- 图片（`.png`、`.jpg`、`.webp`、`.gif`、`.svg`、`.avif`）和演示视频（`.mp4`、`.webm`，单文件 50 MB 以内）统一放入 `docs/media/`，使用相对路径引用，GitHub 与 `a7s.ai` 都能正常展示。
- 提交 Pull Request 前，可在本地运行 `node scripts/validate-docs.mjs` 自检。完整的格式与多语种规范见 [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md)。

## 更新日志与线上版本

- **版本更新日志**：[CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) 记录每次公开版本的变更。
- **公网版本接口**：[`https://a7s.ai/api/version`](https://a7s.ai/api/version) 无需鉴权即可查询当前线上部署的版本号。

## 邮件支持与安全提醒

涉及私有信息或账号事务，请发邮件至 [support@a7s.ai](mailto:support@a7s.ai)：

- 账单咨询、发票及 14 天内首次付款全额退款（见 [套餐与限额](/zh/docs/plans-and-limits)）
- 工作区所有权变更、账号找回或隐私数据删除请求
- 安全漏洞披露或任何不宜公开讨论的敏感情况

> **安全提醒：**切勿在公开的 GitHub Issue 或 Pull Request 中粘贴服务端采集密钥（`a7s_sk_...`）、工作区 API 密钥（`a7s_...`）、OAuth 令牌、Webhook 签名密钥或私有分享令牌（`#auth=a7s_share_...`）。
