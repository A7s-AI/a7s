---
title: Piwik PRO
description: 分两阶段把网站统计从 Piwik PRO 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Piwik PRO 历史数据

从 Piwik PRO 导出按日 CSV 报表，上传至 A7s **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`），原生兼容英文逗号与欧洲分号分隔符。

## 2. Piwik PRO 与 A7s 能力对照

Piwik PRO 从 `*.containers.piwik.pro` 加载标签管理器+同意管理器+统计容器，通过 `_paq.push(['trackEvent', ...])` 上报交互。

| Piwik PRO | A7s |
| --- | --- |
| Piwik PRO container + Consent Manager (`18–35 KB+`) | `a7s-privacy.js` (`data-site`) |
| `_paq.push(['trackEvent', cat, action, name])` | `a7s(action, { category: cat, label: name })` |
| `_paq.push(['trackPageView'])` | Automatic on page load & History API route changes |
| Action-metered CMP banner loads | Eliminated completely with cookieless A7s |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Piwik PRO](/zh/vs/piwik-pro)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/piwik-pro.md
请分两阶段把本项目的统计从 Piwik PRO 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Piwik PRO。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Piwik PRO 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在 Piwik PRO 容器脚本旁并行加入 A7s 脚本（暂不移除旧容器）。
- 将每个 `_paq.push(['trackEvent', category, action, name])` 镜像为 `window.a7s?.(action, { category, label: name })`。
- 跳过 `trackPageView` 与包含个人信息的 `setUserId`。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `*.containers.piwik.pro` 容器脚本、Piwik PRO 同意弹窗脚本与所有 `_paq.push()` 调用。
```
