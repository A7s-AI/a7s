# Contributing to A7s Documentation & Issues

Thank you for helping make **A7s** better! You can contribute by opening an issue or submitting a pull request to improve our documentation.

---

## 1. Reporting Bugs & Requesting Features

Use our [GitHub Issue Templates](https://github.com/A7s-AI/a7s/issues/new/choose):
- **Bug Report**: Something on `a7s.ai`, `/js/a7s.js`, `/api/collect`, or `/mcp` is broken or behaving unexpectedly.
- **Feature Request**: Suggest a new integration, MCP tool, SEO/AI capability, or workflow improvement.
- **Documentation Improvement**: Point out missing instructions, unclear wording, or translation fixes.

> **Security note**: Never paste real secret keys (`a7s_sk_...`), workspace API keys, OAuth tokens, or private share tokens (`#auth=a7s_share_...`) into issues or pull requests.

---

## 2. Editing Documentation (Markdown, Images & Videos)

All documentation files live under [`docs/`](./docs):

- **English (base)**: `docs/<slug>.md` (e.g. `docs/script.md`, `docs/migrate/plausible.md`)
- **Translations**: `docs/<slug>.<locale>.md` where `<locale>` is one of `zh`, `de`, `es`, `pt`, `fr`, `ja`, `ko`, `zh-Hant`, `id`, `vi`, `th`, `hi` (e.g. `docs/script.zh.md`).

Traditional Chinese uses the script tag `zh-Hant`. Keep its files and internal links distinct from Simplified Chinese (`zh`). The [Asia map label files](./i18n/asia/) can be consumed independently of the Markdown pages. New public source files require corresponding routing and locale settings in the private web app before publication.

### Frontmatter

Every `.md` file must begin with YAML frontmatter containing `title` and `description`:

```markdown
---
title: The script tag
description: One tag in the head of your site, and every attribute it takes.
---
```

### Internal Links in Translated Pages

When linking to another page on `a7s.ai` inside a translated file (for example `*.zh.md`), prefix internal paths with that locale (`[迁移指南](/zh/docs/migrate)`) so readers stay in their chosen language.

### Adding Images & Videos (`docs/media/`)

1. Place media assets inside `docs/media/` using lowercase kebab-case filenames (e.g. `docs/media/mcp-claude-code.png` or `docs/media/ask-ai-walkthrough.mp4`).
   - **Supported images**: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.svg`, `.avif`
   - **Supported videos**: `.mp4`, `.webm` (keep videos concise and under 50 MB)
2. Reference media using **relative paths** so previews work both on GitHub and on `a7s.ai`:
   - From top-level `docs/*.md`:
     ```markdown
     ![Ask AI dialog overview](./media/mcp-claude-code.png)

     ![Ask AI 30-second walkthrough](./media/ask-ai-walkthrough.mp4)
     ```
   - From nested `docs/migrate/*.md`:
     ```markdown
     ![GA4 OAuth import step](../media/ga4-import.png)
     ```
   - You may also use an explicit HTML `<video>` tag when you want a custom `poster` image:
     ```html
     <video controls playsinline preload="metadata" poster="./media/walkthrough-poster.png" src="./media/ask-ai-walkthrough.mp4"></video>
     ```

### Local Validation

Run the zero-dependency validator with Node.js 20+:

```sh
node scripts/validate-docs.mjs
```

### How Changes Go Live

Pull requests run `scripts/validate-docs.mjs` automatically via GitHub Actions. After a maintainer reviews and merges your PR, a maintainer manually triggers the production sync & release workflow to publish updated text, images, and videos to `https://a7s.ai/docs`.

---

## 中文贡献简明指南

1. **文档目录**：所有文档均在 `docs/` 下，英文为 `<slug>.md`，简体中文为 `<slug>.zh.md`。注意中文文档里的站内链接请带 `/zh` 前缀（如 `[快速开始](/zh/docs)`）。
2. **添加图片与视频**：
   - 把图片（`.png` / `.jpg` / `.webp` / `.gif` / `.svg` / `.avif`）或视频（`.mp4` / `.webm`，单文件不超过 50 MB）放进 `docs/media/`；
   - 在 `docs/*.zh.md` 里直接写相对路径 `![图注说明](./media/xxx.png)` 或 `![视频说明](./media/xxx.mp4)`（如果在 `docs/migrate/*.zh.md` 子目录中，写 `../media/xxx.png`）；
   - A7s 官网构建时会自动将相对路径解析为线上高清静态资源，并将 `.mp4` / `.webm` 渲染为支持流式拖动播放的圆角视频播放器。
3. **本地自检**：运行 `node scripts/validate-docs.mjs` 即可一键检查 Frontmatter、媒体文件引用和 HTML 安全性。
4. **上线流程**：提交 PR 并合并后，由维护者手动触发文档同步发版工作流正式上线。
