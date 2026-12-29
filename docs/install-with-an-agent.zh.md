---
title: 交给 Agent 安装
description: 一段贴给 Claude Code、Codex 或 Antigravity 的话，让它把 A7s 装进你的项目。
---

把下面的提示词贴给 Claude Code、Codex 或 Antigravity，将两处 `SITE_KEY` 换成站点安装页上的公开标识（`s_…`）。如果已配置无 Cookie 模式或代理，请直接使用安装页生成的标签。即使 Agent 不能联网，也能完成基础安装。

```text
我的 A7s 站点标识是 SITE_KEY。请给这个项目接入 A7s 网站统计。

1. 找到渲染所有页面 <head> 的地方（比如 Next.js 的 app/layout.tsx、Vite 项目的 index.html、服务端渲染网站的基础模板），在 <head> 里按顺序加一次这两行：
   <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
   <script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   不要给这个标签加 integrity 属性：脚本会更新，加了之后浏览器会拒绝加载。
   使用站点配置生成的脚本，保留网址隐私设置、路径遮盖规则、回调函数和来源策略。启用隐私版时，脚本地址和属性都要更换。
   脚本会自己统计页面浏览，单页应用的路由切换也包括在内。不要再加别的页面浏览代码。
   保留现有 CSP、用户同意机制和自定义标签属性。若无法访问文档，只安装并检查标签，列出跳过的步骤。
2. 涉及收款时先读 https://a7s.ai/zh/docs/revenue.md。每笔订单只用一种上报方式。优先用原生连接器，其次用自建 Webhook。两者都没有时才在确认支付成功后用真实金额、币种和订单号上报一次。
3. 结账绝不能等待统计。浏览器中用 try/catch 同步调用 window.a7s?.('visitor')。仅将有效的 32 位小写十六进制 ID 作为 a7s_visitor_id 合入已有元数据。其余情况省略该字段，立即继续支付，绝不等待回调。
4. 纯静态站点跳过。接入爬虫上报前必须先读 https://a7s.ai/zh/docs/server-side.md，将适用的运行时模板合并到现有中间件。拿不到模板就跳过服务端改动并说明原因。
5. 密钥从环境变量 A7S_SECRET_KEY 读取，绝不要写进前端代码或提交到仓库，这个变量我自己来配置。
6. 不要把姓名、邮箱或用户 ID 发给 A7s，也不要删掉项目里其他的统计工具。
7. 完成后，列出你改动的文件，并告诉我怎么确认已经生效。
```

## 一个地址，完成全部接入

完整接入可用在线手册。将 `SITE_KEY` 替换为公开站点标识。若尚未拿到标识，删去 `?site=SITE_KEY` 即可让 Agent 协助查找或添加站点。无 Cookie 站点请在带站点标识的地址后加上 `&cookieless=1`。

```text
Read https://a7s.ai/agent.md?site=SITE_KEY and follow it to set up A7s in this project.
```

手册使用英文，并要求 Agent 用你的语言回复，先征得你同意再添加业务埋点。MCP 可选。工具和权限齐备时，Agent 能添加站点并创建已确认的漏斗。否则会提供链接，供你在 A7s 中确认。原有统计工具保持运行。

## 装完后检查

- 每个页面的 `<head>` 里有且只有一份占位代码和标签。标签加载两次的页面，每次浏览会被数成两次。
- 标签里的站点标识，和 A7s 为这个站点显示的一致。
- 密钥只出现在你的环境变量配置里，没有出现在 Agent 改过的任何文件里。
- 部署后用浏览器打开网站，仪表盘里能看到这次访问。

想自己动手，可以按[快速开始](/zh/docs)来做。

## 正在从零搭建新项目？

如果你还没有现成网站，准备让编程 Agent 从头构建一个新产品，可以直接使用 [MIT 开源的 A7s Builder](https://builder.a7s.ai/zh/?utm_source=a7s_docs&utm_medium=docs&utm_campaign=docs_install_with_agent&utm_content=zh)（[GitHub](https://github.com/A7s-AI/a7s-builder)）。它开箱内置 Cloudflare Workers、D1、R2、支付集成与 A7s 统计闭环，Agent 启动手册见 `https://builder.a7s.ai/start.md` 。
