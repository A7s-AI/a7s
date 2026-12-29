---
title: Fathom Analytics
description: 一段话，让 Agent 把网站从 Fathom Analytics 迁到 A7s，包含自定义事件与金额。
---

## 1. 一键导入 Fathom 历史 CSV 数据

从 Fathom 后台导出按日 CSV（总流量、页面、来源、设备、浏览器或国家/地区），在 A7s 打开 **站点设置 → 导入历史数据**（`/zh/dashboard/sites/<siteId>/settings#import-history`）直接上传即可。A7s 原生识别 Fathom 的列名（`uniques`、`pageviews`、`pathname`、`referrer_hostname` 与英文国家全名），自动提取干净路径并自动填入防双计切分日期，并按 `(日期, 维度, 键值)` 以仅追加模式自动跳过已存在记录。

## 2. Fathom 与 A7s 能力对照

Fathom 从 `cdn.usefathom.com`（或自定义域名）加载脚本，通过 `fathom.trackEvent(name, { _value })` 上报事件（`_value` 通常以“分”为单位）。

| Fathom Analytics | A7s |
| --- | --- |
| Fathom 脚本标签 | A7s 脚本标签 |
| `fathom.trackEvent('Signup')` | `a7s('Signup')` |
| `fathom.trackEvent('Purchase', { _value: 2900 })` | `a7s('revenue', { amount: 29, currency: 'USD', orderId })` |
| `fathom.trackPageview()` | 自动监听 History API 路由切换 |

如需不在浏览器保存任何数据，见[隐私选项](/zh/docs/privacy-options)。 也可查看完整的 [A7s 对比 Fathom Analytics](/zh/vs/fathom)。

## 3. 贴给 Agent 直接执行的迁移指令

```text
我的 A7s 站点标识是 SITE_KEY，历史导入页是 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history。
参考文档（纯 Markdown）：https://a7s.ai/zh/docs/migrate/fathom.md
请分两阶段把本项目的统计从 Fathom Analytics 迁到 A7s。现在只完成第一阶段并跑完检查，然后停下来汇报，不要删除 Fathom。

阶段 1A — 导入 Fathom 历史 CSV（如具备浏览器工具或本地导出文件）：
- 打开 https://a7s.ai/zh/dashboard/sites/SITE_ID/settings#import-history，核对自动填入的「跳过该日期及之后」切分日期，直接上传 Fathom CSV 并点击「开始导入」（遇到登录、2FA 或验证码立刻暂停让我亲自完成）。

阶段 1B — 代码并行双计（暂不删除原 Fathom 代码）：
- 在每个页面的 <head> 里、Fathom Analytics 脚本旁边，按顺序加一次这两行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
  不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
  脚本会自己统计页面浏览，路由切换也包括在内。不要加页面浏览的调用。
- 在每个不含金额的 fathom.trackEvent(name) 旁补一行 window.a7s?.(name)。
- 当 fathom.trackEvent(name, { _value }) 代表真实付款（注意 Fathom 单位通常为分）时，补一行 window.a7s?.('revenue', { amount: _value / 100, currency, orderId })，币种和订单号取真实值（缺失请告知我，不要编造）。
- 跳过 fathom.trackPageview()，A7s 会自动统计单页路由切换。
- 不要把邮箱、姓名或其他个人信息发给 A7s。
- 最后列出你映射了哪些事件、哪些没能映射。

第二步，等我开口再做：删除 Fathom 脚本、fathom-client 依赖导入、所有 fathom.*() 调用及相关环境变量。
```
