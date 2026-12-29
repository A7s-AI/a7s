---
title: 隐私选项
description: 在浏览器中过滤网址、遮盖动态路径，并选择访客识别方式。了解发送和保存的数据有何区别。
---

## 在浏览器发送前过滤网址

网址过滤、访客标识存储和用户同意分别控制。原版 `a7s.js` 和 `a7s-quality.js` 即使开启无 Cookie 模式，也可能发送完整的页面网址（含查询参数和片段）及浏览器提供的来源网址。要在发送前过滤，请替换脚本并重新部署。只给原版脚本添加新属性不会生效。

需要分析推广效果时，建议选择 `standard`。不需要推广和来源信息时，可选 `strict`。两者都保留协议、主机、端口和路径，移除井号片段。过滤参数后仍会统计访问。

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

**不要给这个标签加 `integrity` 属性。** 它会让浏览器拿脚本和一个写死的校验值比对；我们的脚本会更新，更新后对不上，浏览器就拒绝加载，访问数据也会停。

`standard` 最多保留五个推广字段（`utm_source`、`utm_medium`、`utm_campaign`、`utm_content`、`utm_term`），来源网址仅保留协议、主机和端口。已识别的广告点击标识只保留存在标记，例如 `gclid=1`。其余查询参数（含 `ref` 和 `source`）都会移除。`strict` 会移除所有查询参数和来源网址，因此直接访问的占比可能上升。

例如，旅游网站可以保留活动名称、去掉搜索词，同时正常统计这次访问。

```text
https://travel.example/tours?utm_campaign=spring&q=lake#map
  standard → https://travel.example/tours?utm_campaign=spring
  strict   → https://travel.example/tours
```

如需完全移除查询参数和来源网址，请切换为 `data-url-privacy="strict"`。单页路由切换、自动事件、自定义事件和收入事件使用相同的过滤规则。如需流量质量检测，请使用 `a7s-quality-privacy.js`，保留其他属性。

仅保留你能控制取值的 UTM 字段。网址路径和允许的字段值里也可能有个人信息。下例只保留两个 UTM 字段，移除来源网址，并遮盖两类路径中的动态部分。

```html
<script defer data-site="SITE_KEY"
  data-url-privacy="standard"
  data-utm-allowlist="utm_source,utm_campaign"
  data-referrer="none"
  data-mask-paths="/orders/:id,/users/:name"
  referrerpolicy="no-referrer"
  src="https://a7s.ai/js/a7s-privacy.js"></script>
```

规则 `/orders/:id` 会把 `/orders/42/items` 变为 `/orders/:id/items`。按完整路径段匹配前缀，区分大小写。最多填写 32 条规则，用英文逗号分隔。每条最长 256 个字符，至少包含一个 `:id` 这样的占位符，末尾不要加斜杠。无效规则可能导致事件无法发送。

如需移除自定义属性或取消某个事件，请在自己的 JavaScript 中定义同步全局函数，确保它**先于统计脚本执行**。在标签上添加 `data-before-send="filterA7s"`，属性值只填函数名，不带括号或点号。如果标签是由你自己的代码插入的（例如等访客同意之后才加载），那里也不要设置 `integrity`。

```js
window.filterA7s = function (event) {
  const path = new URL(event.url).pathname;
  if (path === '/private' || path.startsWith('/private/')) return null;
  if (event.props) delete event.props.search_text;
  return event;
};
```

函数收到的 `name`、`url`、`referrer` 和 `props` 已经过网址过滤。保留事件名，可修改同源绝对网址和属性，然后返回事件。发送前会再次过滤网址。返回 `null` 或 `false` 可取消本次发送。

> **重要提示：** 函数不存在、抛错、返回 Promise 或无效结果时，脚本都会静默跳过本次发送。**切勿仅对已登录用户定义该函数，否则未登录访客将全部跳过发送、导致整站停止统计。** 请在每个页面都定义该函数，对普通访客返回原事件，对需要排除的访问返回 `null`。

## 检查实际请求

打开浏览器的「网络」面板，检查脚本下载和 `/api/event` 请求。分别测试首次访问、单页应用切换路由和自定义事件，查看页面网址（`u`）、来源（`r`）、属性（`p`）和 HTTP 请求头 `Referer`。`referrerpolicy="no-referrer"` 控制脚本下载。隐私版脚本在上报事件时也会省略该请求头，同源代理同样适用。

统计库保存页面主机名、路径、可用的 UTM 字段，以及外部来源的主机名和可用路径。页面网址字段不保存原始查询串。使用原版脚本或服务端上报时，如果没有 `utm_source`，`ref` 或 `source` 的值可用作来源。广告点击参数名也会参与渠道判断。

请勿在事件名、属性或网址中填写个人信息。敏感路径要明确配置遮盖规则。手动上报的服务端事件和代理日志需另行清理。保留现有的用户同意机制。修改只影响今后的请求。

## 默认：一个随机的访客标识

默认情况下，脚本会在浏览器的本地存储里保存一个随机标识，名称是 `a7s_vid`，这样明天回来的访客会被认作同一位访客。这个标识在浏览器里生成，不包含任何关于这个人的信息。A7s 只保存它与站点一起做单向哈希后的结果，所以同一个浏览器在两个站点上的标识互不相干。

回访访客、跨天的访问，以及把付款记到首个来源上，都靠它才算得准。`a7s('visitor')` 会返回这个标识，你的服务端[上报付款](/zh/docs/revenue)时就能指明付款人。

## 无 Cookie 模式

有些网站需要做到浏览器里什么都不存。这时：

1. 给标签加上 `data-cookieless`：

   ```html
   <script defer data-cookieless data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
   ```

2. 在站点设置里打开**无 Cookie 模式**，这样还带着旧标签的页面发来的标识也会被忽略。

之后脚本不再存储任何东西。访客由一个哈希值来识别，它由一个每天 UTC 0 点更换的随机值、站点、IP 地址和 User-Agent 算出。旧的随机值会被丢弃，所以同一个人前后两天无法被关联，这个哈希也无法反推出 IP 地址。

代价是：隔天回来的访客会被算成新访客；隔天才付的款，会记在付款当天的那次访问上。`a7s('visitor')` 会返回 `null`，所以服务端上报付款时，要改为传付款人的 IP 地址和 User-Agent，而且只能在同一天内匹配上。

如果你通过携带 `X-A7s-Proxy-Token` 与 `X-A7s-Client-IP` 的[可信第一方代理](/zh/docs/script)发送事件，无 Cookie 模式会恢复基于真实访客 IP 的当日加盐哈希去重。只有不携带 `X-A7s-Proxy-Token` 的旧版无令牌代理，才会让每次访问都只带上代理服务器的地址，从而将 User-Agent 相同的访客合并。

## 没能送达的事件

请求失败或我们的服务器返回错误时，脚本会重新发送：先隔几秒，之后间隔逐渐拉长；如果访客已经离开，就在他下次打开你的网站时发送。在此之前，事件暂存在本地存储里，名称是 `a7s_q_` 加站点 Key，最多 30 条，最长 24 小时。暂存的内容已经过网址过滤、路径遮盖和你的事件钩子处理。每个事件带一个随机编号，重复送达也只计一次，并按实际发生的时间统计。

使用 `data-cookieless` 时不会写入浏览器，事件只在打开的页面里等待。设置 `a7s_ignore` 也会删除等待中的事件。

## 可信第一方代理的隐私与数据边界

- **本地地理定位，绝不向外部第三方 API 发送访客 IP：** 若代理层提供了有效的显式地理头（`X-A7s-Country`、`X-A7s-Region`、`X-A7s-City`），A7s 会优先采用；未提供或需要在同一国家内补齐省/市时，A7s 仅使用服务端本地内置的 **DB-IP City Lite** 数据库（CC BY 4.0，[db-ip.com](https://db-ip.com)）解析 `X-A7s-Client-IP`，**绝不向任何外部第三方地理 API 发送访客 IP**。
- **不落盘原始 IP 与单向 HMAC 哈希限流：** 在代理模式下，A7s 应用限流桶对访客 IP（IPv4 或 IPv6 `/64` 归桶）使用单向 HMAC 哈希，不在分析事件、收入记录或应用日志中落盘原始访客 IP。需要诚实说明的是，上游 CDN 或你自建反向代理自身的访问日志保留与脱敏策略仍由你方自行控制。
- **代理令牌仅存单向哈希：** 站点代理令牌在生成或轮换时仅展示一次，A7s 数据库只保存其单向哈希与短前缀，绝不保存明文令牌。

## A7s 从不保存的内容

- IP 地址。它只在处理请求的过程中使用，不会写入统计数据库。
- 完整的 User-Agent 文本。只保存从中识别出的浏览器、操作系统和设备。
- 任何能把一个人在不同网站之间关联起来的信息。

## 用户同意

A7s 不显示同意弹窗。你的网站是否需要征得访客同意，取决于适用于它的法律，以及它还用了哪些其他工具。本页和我们的[隐私政策](/zh/privacy)准确说明了 A7s 存储哪些内容，供你判断；在无 Cookie 模式下，脚本不在浏览器里存储任何东西。

## 数据存放在哪里

统计数据存放在位于美国的服务器上。
