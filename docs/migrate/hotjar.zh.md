---
title: Hotjar (Contentsquare)
description: 分两阶段把网站统计从 Hotjar (Contentsquare) 零丢数迁移到 A7s 的人机可执行指南（含实测脚本对比、AI 爬虫与原生营收归因）。
---

## 1. 导入 Hotjar (Contentsquare) 历史数据

Hotjar / Contentsquare 以录屏热力图为主，通常不含标准网站历史 PV 导出表。直接并行挂上 A7s 即可立刻开始记录干净流量、AI 爬虫与营收转化。

## 2. Hotjar (Contentsquare) 与 A7s 能力对照

Hotjar / Contentsquare 会加载约 `35–55 KB+` 的重型录屏脚本（`static.hotjar.com` / `t.contentsquare.net`），通过 `hj('event', name)` 上报事件。

| Hotjar (Contentsquare) | A7s |
| --- | --- |
| Hotjar / Contentsquare tag (`~38 KB+` gzip, cookies) | `a7s-privacy.js` (`data-site`) |
| `hj('event', 'pricing_cta')` | `a7s('pricing_cta')` |
| `hj('stateChange', path)` | Automatic on History API route changes |
| `hj('identify', ...)` | Skip PII — zero personal data sent to A7s |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。也可查看完整一手实测的 [A7s 对比 Hotjar (Contentsquare)](/zh/vs/hotjar)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/hotjar.md
请分两阶段把本项目的统计从 Hotjar (Contentsquare) 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Hotjar (Contentsquare)。

阶段 1 — 代码并行安装与事件镜像（暂不删除原 Hotjar (Contentsquare) 代码）：
- 在每个页面的 <head> 里按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自动统计页面浏览与 SPA 路由切换，无需额外手动报 PV。
- 在现有 Hotjar / Contentsquare 脚本旁并行添加 A7s 脚本（暂不删除原标签）。
- 将每个 `hj('event', name)` 镜像为 `window.a7s?.(name)`。
- 跳过 `hj('stateChange')`，且绝不镜像 `hj('identify')` 个人数据。
- 绝不要把邮箱、姓名或其他个人隐私信息发给 A7s。
- 跑完项目类型检查/测试，列出改动文件、已映射事件与未映射事件。

阶段 2（仅等我核对数据并明确开口后执行）：删除 `static.hotjar.com` / `t.contentsquare.net` 标签、`@hotjar/browser` 依赖及所有 `hj()` 调用。
```
