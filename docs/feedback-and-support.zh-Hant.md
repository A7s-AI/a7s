---
title: 回饋與支援
description: 去哪裡報告 Bug、提出功能建議、改進多語言文件，以及什麼時候該發郵件。
---

A7s 的全套官方文件（覆蓋 8 種語言）與公開問題追蹤託管在 GitHub 公開倉庫：[github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s)。

產品 Bug、功能需求、整合建議和文件改進，直接在 GitHub 提交最快——別人也能搜尋已有討論、附議投票並即時跟進進展。涉及帳號、帳單或安全的私有事項，直接發郵件聯絡我們。

| 你想做的事 | 推薦入口 |
| --- | --- |
| 報告儀表板、指令碼、API 或 MCP 的 Bug | [提交 Bug 報告](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| 提出新功能、新整合或 MCP 工具建議 | [提交功能建議](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| 文件糾錯、補充截圖/影片或改進翻譯 | [提交文件回饋](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) 或直接提 PR |
| 帳號、帳單退款、隱私資料或安全漏洞 | 傳送郵件至 [support@a7s.ai](mailto:support@a7s.ai) |

## 在 GitHub 報告 Bug 與提建議

可以從 [Issue 模板選擇頁](https://github.com/A7s-AI/a7s/issues/new/choose) 開始，也可以先檢索 [已有 Issue](https://github.com/A7s-AI/a7s/issues)。支援直接用 **中文** 或 **English** 填寫。

- **報告 Bug**：從 `a7s.ai` 任意頁面點選 **報告 Bug** 時，表單會自動帶入當前線上版本號；即使直接去 GitHub 新建並留空版本號，倉庫自動化也會從 [`https://a7s.ai/api/version`](https://a7s.ai/api/version) 自動補齊。補充復現步驟、涉及模組，以及瀏覽器或 AI Agent 客戶端資訊，能幫我們更快定位並修復。
- **功能建議**：歡迎直接描述你的使用場景——例如希望新增某個收款渠道、遷移工具、報表維度或 MCP 能力。

## 在 GitHub 改進這套文件

`a7s.ai/zh-Hant/docs` 上的每一篇文件（包括給 AI Agent 直接讀取的 `.md` 純文字介面、截圖與演示影片），都直接同步自 `A7s-AI/a7s` 倉庫的 [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) 目錄。

- 點選任意文件頂部或底部的 **在 GitHub 編輯此頁**，就能直達當前語種對應的 Markdown 原始檔（英文為 `docs/<slug>.md`，簡體中文為 `docs/<slug>.zh.md`）。
- 圖片（`.png`、`.jpg`、`.webp`、`.gif`、`.svg`、`.avif`）和演示影片（`.mp4`、`.webm`，單檔案 50 MB 以內）統一放入 `docs/media/`，使用相對路徑引用，GitHub 與 `a7s.ai` 都能正常展示。
- 提交 Pull Request 前，可在本地執行 `node scripts/validate-docs.mjs` 自檢。完整的格式與多語種規範見 [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md)。

## 更新日誌與線上版本

- **版本更新日誌**：[CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) 記錄每次公開版本的變更。
- **公網版本介面**：[`https://a7s.ai/api/version`](https://a7s.ai/api/version) 無需鑑權即可查詢當前線上部署的版本號。

## 郵件支援與安全提醒

涉及私有資訊或帳號事務，請發郵件至 [support@a7s.ai](mailto:support@a7s.ai)：

- 帳單諮詢、發票及 14 天內首次付款全額退款（見 [方案與限額](/zh-Hant/docs/plans-and-limits)）
- 工作區所有權變更、帳號找回或隱私資料刪除請求
- 安全漏洞披露或任何不宜公開討論的敏感情況

> **安全提醒：**切勿在公開的 GitHub Issue 或 Pull Request 中貼上工作區 API 金鑰（`a7s_sk_...`）、OAuth 令牌、Webhook 簽名金鑰或私有分享令牌（`#auth=a7s_share_...`）。
