---
title: 交给 Agent 安装
description: 一段贴给 Claude Code、Codex 或 Cursor 的话，让它把 A7s 装进你的项目。
---

让编程 Agent 来装，往往比你自己去找该改哪个布局文件还快。把下面这段话贴给 Claude Code、Codex、Cursor，或者任何在你的代码仓库里干活的 Agent。贴之前，先把第一行的 `SITE_KEY` 换成你的站点标识，添加站点时 A7s 会显示它。

```text
我的 A7s 站点标识是 SITE_KEY。请给这个项目接入 A7s 网站统计。

1. 找到渲染所有页面 <head> 的地方（比如 Next.js 的 app/layout.tsx、Vite 项目的 index.html、服务端渲染网站的基础模板），在 <head> 里按顺序加一次这两行：
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
   脚本会自己统计页面浏览，单页应用的路由切换也包括在内。不要再加别的页面浏览代码。
2. 如果项目里的结账最后回到自己的成功页或感谢页，在那里每个订单上报一次：
   window.a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ORDER_ID' })
   金额用真实金额，单位是元而不是分；币种用 ISO 代码；orderId 用订单号。
3. 如果付款是在服务端确认的（支付回调），在结账开始时用 window.a7s('visitor', (id) => ...) 取到访客标识，把它带进结账流程（比如写进支付的 metadata），然后在支付回调里按 https://a7s.ai/zh/docs/revenue 的说明上报每笔付款、续费和退款，订单号保持一致。
4. 如果网站有自己的服务端或边缘代码（Next.js 的 middleware 或 proxy、Express、Hono、Cloudflare Worker），按 https://a7s.ai/zh/docs/server-side 的说明上报自动化客户端的请求。
5. 密钥从环境变量 A7S_SECRET_KEY 读取，绝不要写进前端代码或提交到仓库，这个变量我自己来配置。
6. 不要把姓名、邮箱或用户 ID 发给 A7s，也不要删掉项目里其他的统计工具。
7. 完成后，列出你改动的文件，并告诉我怎么确认已经生效。
```

## 一个地址，完成全部接入

上面的提示词只做到脚本标签和收入。其余的事，把这份手册连同你的站点标识一起交给 Agent：

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

`https://a7s.ai/agent.md` 是写给编程 Agent 的。它会带着 Agent 依次完成：脚本标签、服务端上报 AI 爬虫、为产品里的关键行为埋点（Agent 先给方案，等你确认后再动手）、收入、漏斗（每个漏斗给你一个链接，在 A7s 里点一下确认即可）、从原来的统计工具导入历史数据，以及接入 MCP。A7s 里每个站点的安装页复制出来的提示词，已经指向这份手册。

## 装完后检查

- 每个页面的 `<head>` 里有且只有一份占位代码和标签。标签加载两次的页面，每次浏览会被数成两次。
- 标签里的站点标识，和 A7s 为这个站点显示的一致。
- 密钥只出现在你的环境变量配置里，没有出现在 Agent 改过的任何文件里。
- 部署后用浏览器打开网站，仪表盘里能看到这次访问。

想自己动手，可以按[快速开始](/zh/docs)来做。
