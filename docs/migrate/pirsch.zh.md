---
title: Pirsch Analytics
description: 分两阶段把网站统计从 Pirsch Analytics 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Pirsch Analytics 历史数据

从 Pirsch 后台（**Settings → Export**）导出按日 CSV，在 A7s 打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传即可。A7s 自动识别日期、访客、路径与来源，并自动填入防双计切分日期与仅追加行级去重（按 `(日期, 维度, 键值)` 自动跳过已存在记录）。

## 2. Pirsch Analytics 与 A7s 能力对照

Pirsch 从 `api.pirsch.io` 加载 `pa.js`（实测 `3.37 KB` gzip），通过 `pirsch(name, { meta })` 或 `data-pirsch-event` 属性上报事件。

| Pirsch Analytics | A7s |
| --- | --- |
| Pirsch script (`api.pirsch.io/pa.js`, `data-code`) | A7s script (`https://a7s.ai/js/a7s-privacy.js`, `data-site`) |
| `pirsch('Signup', { meta: { plan: 'pro' } })` | `a7s('Signup', { plan: 'pro' })` |
| `data-pirsch-event="CTA"` | `data-a7s-event="CTA"` |
| Server-side `pirsch-sdk` middleware hits | Optional A7s Server-Side API (`/docs/server-side`) + frontend tag |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Pirsch Analytics](/zh/vs/pirsch)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/pirsch.md
请分两阶段把本项目的统计从 Pirsch Analytics 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Pirsch Analytics。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Pirsch Analytics 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在每个 `pirsch(name, { meta })` 旁用 try/catch 补一行 `window.a7s?.(name, meta)`。
- 在带有 `data-pirsch-event` 的元素上同步加上 `data-a7s-event`。
- 第一阶段暂不动服务端 Pirsch SDK，同时列出所有仅服务端上报的路由。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `api.pirsch.io/pa.js`、`pirsch-sdk` 依赖、所有 `pirsch()` 调用、`data-pirsch-*` 属性及相关环境变量。
```
