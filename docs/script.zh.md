---
title: 脚本标签
description: 不到 2 KB 的 A7s 脚本做什么、支持哪些属性，以及 a7s() 函数说明。
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

第二行是脚本标签（gzip 压缩后不到 2 KB），放进每个需要统计页面的 `<head>` 里。有了 `defer`，浏览器会先渲染页面。第一行是可选的占位代码：你的代码在脚本加载之前调用的 `a7s()` 会先存起来，脚本加载后在第一次页面浏览之后把它们发出去。

## 它做什么

- 页面加载时发送一次页面浏览；之后每当路径通过浏览器的 History API 改变（单页应用就是这样切换页面的），再发送一次。同一路径下只改查询参数或 `#` 后面的部分不算新页面（除非显式开启 `data-hash-routing`）。浏览器预渲染的页面，要等有人真正看到时才计入。
- 在浏览器的本地存储里保存一个随机标识，让回访的访客只算一次。[隐私选项](/zh/docs/privacy-options)讲了它是什么，以及怎么关掉。
- 定义 `a7s()`，用来发送自定义事件、上报付款和读取访客标识。
- 在 `localhost`、`127.0.0.1` 等本地地址上不发送任何数据，除非标签带有 `data-debug`。

每个事件都是一个很小的请求，内容包括页面地址、来源地址、窗口宽度、浏览器是否声明自己处于自动化控制之下，以及访客标识。国家或地区、浏览器、操作系统、设备和访问来源都由我们这边推断。IP 地址不会被保存。

## 属性

| 属性 | 含义 |
| --- | --- |
| `data-site` | 站点标识，必填。 |
| `data-cookieless` | 不在浏览器里保存任何东西。请和站点设置里的无 Cookie 模式一起使用，见[隐私选项](/zh/docs/privacy-options)。 |
| `data-debug` | 在 `localhost` 上也发送，并在浏览器控制台里打印每个事件。 |
| `data-api` | 改为把事件发到这个地址，用于你自己域名上的代理，见下文。 |
| `data-outbound-links` | 自动统计外链（外部 `http(s)` 链接）点击，事件名 `outbound`，附带 `{ url }`。 |
| `data-file-downloads` | 自动统计常见文件下载（PDF、ZIP、CSV、DMG 等）点击，事件名 `file_download`，附带 `{ url }`。 |
| `data-scroll-depth` | 访客离开或切换路由时上报一次 `engagement`（`{ scroll_depth, engagement_time_ms }`），仅统计页面可见时长，不影响跳出率。 |
| `data-hash-routing` | 将 `#` 哈希路由变化也作为页面浏览统计（适合基于 Hash 的单页应用）。 |
| `data-form-submissions` | 自动统计原生 `<form>` 提交，事件名 `form_submit`，附带 `{ form }`（按 `data-a7s-form`、`id`、`name` 或路径取值）。 |

无需写 JavaScript，也可以直接在 HTML 元素上加 `data-a7s-event="signup"`（并可用 `data-a7s-prop-<key>="value"` 附带属性）自动统计点击；同时原生兼容现有的 `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` 类名（`+` 会自动转为空格）。

## a7s() 函数

```js
a7s('signup');                                                          // 自定义事件
a7s('signup', { plan: 'pro' });                                         // 带属性的自定义事件
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // 一笔付款
a7s('visitor');                                                         // 这个浏览器的访客标识
a7s('visitor', (id) => {});                                             // 同上，脚本加载前也能用
```

这些调用分别见[自定义事件](/zh/docs/custom-events)和[收入](/zh/docs/revenue)。

如果没有占位代码，脚本执行之后才有 `a7s`。这时请在页面的 `load` 事件之后用 `window.a7s?.()` 调用，这样即使脚本被内容拦截器挡住，也不会报错：

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

TypeScript 项目里声明一次即可，比如写在 `a7s.d.ts` 里：

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## 排除自己的访问

不想把自己的访问算进去，可以打开你的网站，再打开浏览器控制台，运行：

```js
localStorage.setItem('a7s_ignore', 'true');
```

之后这个浏览器不会再为这个站点发送任何数据。删掉这一项，就会重新被统计。

## 用自己域名上的代理

有些内容拦截器会挡住发往统计服务的请求。加上 `data-api` 后，脚本会把事件发到你自己域名上的一个地址，比如 `data-api="/a7s/event"`。这个地址需要把每个请求转发到 `https://a7s.ai/api/event`：请求体原样不动，并带上浏览器的 `User-Agent` 请求头，A7s 要靠它区分真人和自动化客户端。

这样一来，A7s 看到的是你代理服务器的 IP 地址，而不是每位访客的。这有三个影响：同一地址每分钟向同一站点最多发送 600 个事件的限制，会由你的所有访客共同分摊（如果代理是 Cloudflare Worker，则为每分钟 1,200 个，A7s 对 Worker 的地址按站点分别计算）；每次访问的国家或地区都是空的；无 Cookie 模式无法再区分 User-Agent 相同的访客，会把他们合并成一位。

## 哪些事件会被保留

只有页面属于这个站点（主域名、子域名或站点设置中配置的**别名域名**）时，事件才会被保留。别人把你的标签复制到无关域名上，发来的数据不会被计入。

装了内容拦截器的浏览器可能会挡住脚本，这些访问就统计不到。[服务端采集](/zh/docs/server-side)和 [Cloudflare 集成](/zh/docs/integrations#cloudflare)不受浏览器拦截器影响，可稳定记录 AI 爬虫与服务端事件。
