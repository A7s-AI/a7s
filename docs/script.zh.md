---
title: 脚本标签
description: 脚本标签、网址隐私设置、自定义事件和 a7s() 函数。
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

第二行是脚本标签，放进每个需要统计页面的 `<head>` 里。有了 `defer`，浏览器会先渲染页面。第一行是可选的占位代码：你的代码在脚本加载之前调用的 `a7s()` 会先存起来，脚本加载后在第一次页面浏览之后把它们发出去。

**不要给这个标签加 `integrity` 属性。** 它会让浏览器拿脚本和一个写死的校验值比对；我们的脚本会更新，更新后对不上，浏览器就拒绝加载，访问数据也会停。

[网址隐私保护](/zh/docs/privacy-options) · 选择隐私版脚本，在浏览器里过滤网址后再上报。用新标签替换旧标签，只加载一份。保留现有的用户同意逻辑和代理配置。

**[流量质量](/zh/docs/traffic-quality)** · 使用 `a7s-quality-privacy.js` 对比有无可信交互的访问，同时保留首次浏览。请用生成的代码替换站点上的原标签。

## 它做什么

- 页面加载时发送一次页面浏览；之后每当路径通过浏览器的 History API 改变（单页应用就是这样切换页面的），再发送一次。同一路径下只改查询参数或 `#` 后面的部分不算新页面（除非显式开启 `data-hash-routing`）。浏览器预渲染的页面，要等有人真正看到时才计入。
- 在浏览器的本地存储里保存一个随机标识，让回访的访客只算一次。[隐私选项](/zh/docs/privacy-options)讲了它是什么，以及怎么关掉。
- 事件没能送达时会重新发送，并且只计一次。期间保存什么，见[隐私选项](/zh/docs/privacy-options)。
- 定义 `a7s()`，用来发送自定义事件、上报付款和读取访客标识。
- 在 `localhost`、`127.0.0.1` 等本地地址上不发送任何数据，除非标签带有 `data-debug`。

事件可能包含页面网址、来源网址、窗口宽度、浏览器自动化信号和访客标识。过滤规则和示例见[网址隐私保护](/zh/docs/privacy-options)。

## 属性

| 属性 | 含义 |
| --- | --- |
| `data-site` | 站点标识，必填。 |
| `data-url-privacy` | 仅适用于隐私版脚本。`standard` 保留允许的推广字段，`strict` 移除全部查询参数和来源网址。 |
| `data-utm-allowlist` | 用英文逗号分隔，从五个 UTM 字段中选择。空字符串移除全部 UTM。标准模式仍保留广告点击标记。 |
| `data-referrer` | 可选 `origin`（标准模式默认值）或 `none`。严格模式始终省略来源网址。 |
| `data-mask-paths` | 按规则遮盖路径段，例如 `/orders/:id,/users/:name`。 |
| `data-before-send` | 指定 `window` 上的同步函数名，例如 `filterA7s`。返回 `null` 可跳过事件。 |
| `referrerpolicy` | 请为脚本标签设置 `no-referrer`，使用第一方代理时也一样。 |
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
a7s('visitor', (id) => {});                                             // 仅在脚本加载成功后执行
```

这些调用分别见[自定义事件](/zh/docs/custom-events)和[收入](/zh/docs/revenue)。

如果没有占位代码，脚本执行之后才有 `a7s`。这时请在页面的 `load` 事件之后用 `window.a7s?.()` 调用，这样即使脚本被内容拦截器挡住，也不会报错：

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

TypeScript 项目里声明一次即可，比如写在 `a7s.d.ts` 里：

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null | undefined;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## 为什么突然没有数据了？

打开你的网站，看浏览器控制台。如果提示 A7s 脚本因为 `integrity` 被拦下，说明标签里写死了旧版脚本的校验值，有时是编程 AI 自己加的。

1. 找到 A7s 的标签，它可能在 HTML 里，也可能在插入它的代码里。
2. 只删掉 `integrity="…"` 这一段，其他不动。
3. 重新部署，新的访问马上就能记录。

中断期间的访问没有发出来，补不回来。

如果控制台没有这条提示，看看标签是不是还在页面上。改版或换模板时经常会把它弄丢。

## 排除自己的访问

不想把自己的访问算进去，可以打开你的网站，再打开浏览器控制台，运行：

```js
localStorage.setItem('a7s_ignore', 'true');
```

之后这个浏览器不会再为这个站点发送任何数据。删掉这一项，就会重新被统计。

A7s 没有站点级的「排除 IP」或「排除已登录用户」后台设置。如需跨设备排除团队或已登录用户，可按场景选择：

- **WordPress**：使用 [WordPress 指南](/zh/docs/wordpress) 中经过实测的代码片段，只对未登录访客输出标签并自动跳过预览和订阅源。
- **其他服务端框架**（如 Rails、Django、Laravel 或 Next.js SSR）：在服务端渲染模板时，对已登录用户直接不输出 A7s 脚本标签。
- **浏览器端过滤**：使用 [隐私选项](/zh/docs/privacy-options) 中的 `data-before-send` 对需排除的访问返回 `null`（务必在每个页面都定义该函数）。

更多排除说明与验证方法见[和其他工具的数字对不上](/zh/docs/comparing-numbers)。

## 用自己域名上的代理

大多数网站有更省事的办法：[用你自己的域名加载 A7s](/zh/docs/own-domain)，只要一条 DNS 记录，不需要服务器。不能加 DNS 记录，或者请求必须留在同一个域名下时，再用代理。

有些内容拦截器会挡住直接发往第三方统计域名的请求。你可以把统计脚本和事件上报接口都托管在自己域名下，让标签指向自己的代理路径：

```html
<script defer data-site="SITE_KEY" data-api="/api/event" data-url-privacy="standard" referrerpolicy="no-referrer" src="/js/a7s-privacy.js"></script>
```

### 可信第一方代理模式（推荐）

在 **站点设置 → 第一方代理**（`#proxy-token`）中为当前站点生成独立的代理令牌。明文令牌（`a7s_px_...`）在创建或轮换时**仅展示一次**，请只保存在服务端环境变量或受限权限的密钥文件中，**绝不要写入浏览器前端代码**。

你的代理需要将 `POST /api/event` 的原始请求体原样转发至 `https://a7s.ai/api/event`，保留访客的 `User-Agent` 请求头，并附带以下协议头：

| 请求头 | 要求 | 说明 |
| --- | --- | --- |
| `X-A7s-Proxy-Token` | 必填（单值） | 当前站点的服务端代理令牌（`a7s_px_...`）。 |
| `X-A7s-Client-IP` | 携带合法令牌时必填（单值） | 真实访客的公网单播 IP 地址。若缺失、包含多值（逗号或空白）或为私网/保留 IP，A7s 会直接返回 `400 Bad Request`，绝不会静默回退为代理机房 IP。 |
| `X-A7s-Country` | 可选（单值） | ISO 3166-1 alpha-2 两位国家代码（如 `US`、`DE`、`JP`）。 |
| `X-A7s-Region`、`X-A7s-City` | 可选（单值） | 可信边缘层提供的地区与城市；必须为纯可见 ASCII 或单次 UTF-8 百分号编码（percent-encoded）字符串，且不得包含裸逗号。 |

- **本地精准地理定位，绝不外发访客 IP：** 若代理层提供了有效的显式地理头，A7s 会优先采用；未提供地理头（或仅提供 `X-A7s-Country`、需要在同一国家内补齐地区/城市）时，A7s 会自动在服务端通过本地内置的 **DB-IP City Lite** 数据库（CC BY 4.0，[db-ip.com](https://db-ip.com)）从 `X-A7s-Client-IP` 解析国家、地区与城市，**绝不向外部第三方地理 API 发送访客 IP**。
- **轮换、吊销与生效范围：** 轮换或吊销代理令牌**严格在最多 60 秒内生效**；开启可信第一方代理模式**仅影响开启后的新事件**，不会回写历史数据。
- **旧版无令牌代理向后兼容：** 不携带 `X-A7s-Proxy-Token` 的旧代理仍可继续工作，但此时 A7s 只能看到代理服务器的 IP（单 IP 限流由所有访客共用、无法按访客解析地理位置、无 Cookie 模式会合并 `User-Agent` 相同的访客）。完整隐私与数据边界见[隐私选项](/zh/docs/privacy-options)。

### 生产级代理配置模板

以下提供四套可直接用于生产环境的标准模板。所有模板均不含明文令牌，请始终通过受限密钥文件或服务端密钥环境变量注入。

#### Nginx

请务必在 **Option A**（Nginx 直接面向公网，使用 `$remote_addr`）与 **Option B**（位于你自有 Cloudflare Zone 的专属 Zone/Hostname 级 AOP 或 Cloudflare Tunnel 之后，使用 `$http_cf_connecting_ip` 与 `$http_cf_ipcountry`，严禁使用全局共享 AOP）之间**二选一**，切勿重复设置 `X-A7s-Client-IP`。模板会将上游 3xx 重定向显式拦截为 `502`，防止重定向导致令牌泄露。

```nginx
# /etc/nginx/conf.d/a7s-proxy.conf
# Token file (/etc/nginx/secrets/a7s-proxy-token.conf, root:nginx 0640):
#   set $a7s_proxy_token "a7s_px_your_token_here";
#
# Option B ONLY: in your `server { ... }` block, require Zone/Hostname-scoped AOP
# (NEVER global shared AOP) or isolate origin behind Cloudflare Tunnel:
#   ssl_verify_client on;
#   ssl_client_certificate /etc/nginx/certs/cf-zone-aop-ca.pem;

location @a7s_bad_gateway {
    internal;
    add_header Cache-Control "no-store" always;
    return 502;
}

location = /js/a7s-privacy.js {
    limit_except GET HEAD { deny all; }

    proxy_pass https://a7s.ai/js/a7s-privacy.js;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Accept-Encoding $http_accept_encoding;
    proxy_set_header If-None-Match $http_if_none_match;
    proxy_set_header If-Modified-Since $http_if_modified_since;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}

location = /api/event {
    limit_except POST { deny all; }

    include /etc/nginx/secrets/a7s-proxy-token.conf;
    if ($a7s_proxy_token = "") { return 500; }

    client_max_body_size 8k;
    client_body_buffer_size 8k;
    client_body_timeout 10s; # per-read interval; enforce total request deadline at outer LB

    proxy_pass https://a7s.ai/api/event;
    proxy_http_version 1.1;
    proxy_redirect off;
    proxy_intercept_errors on;
    error_page 301 302 303 307 308 =502 @a7s_bad_gateway;
    proxy_pass_request_headers off;

    proxy_set_header Host a7s.ai;
    proxy_set_header Content-Type $http_content_type;
    proxy_set_header User-Agent $http_user_agent;
    proxy_set_header X-A7s-Proxy-Token $a7s_proxy_token;

    # === Choose EXACTLY ONE option (mutually exclusive — never set X-A7s-Client-IP twice) ===

    # Option A — Direct Nginx (no CDN in front; A7s resolves geo via built-in DB-IP City Lite):
    proxy_set_header X-A7s-Client-IP $remote_addr;

    # Option B — Behind YOUR Cloudflare Zone with Zone/Hostname-scoped AOP or Cloudflare Tunnel
    #            (Pseudo IPv4 Overwrite disabled; Region/City filled by A7s DB-IP City Lite;
    #            NEVER forward raw $http_cf_region or $http_cf_ipcity without ASCII percent-encoding):
    # proxy_set_header X-A7s-Client-IP $http_cf_connecting_ip;
    # proxy_set_header X-A7s-Country   $http_cf_ipcountry;
    proxy_ssl_server_name on;
    proxy_ssl_verify on;
    proxy_ssl_verify_depth 2;
    proxy_ssl_trusted_certificate /etc/ssl/certs/ca-certificates.crt;

    proxy_connect_timeout 3s;
    proxy_send_timeout 5s;
    proxy_read_timeout 5s;
}
```

#### Next.js App Router

必须保留 `export const runtime = 'nodejs'`。自托管部署时，请务必将 Next.js Node 监听端口与公网直连隔离（例如仅监听 `127.0.0.1` 置于反向代理之后），并/或配置 `A7S_TRUSTED_PROXY_HOP_SECRET` 共享密钥。外层反向代理必须无条件清除并覆写单值 `x-trusted-client-ip`，绝不可回退读取 `X-Forwarded-For` 首项。模板内置非阻塞 8 KB 上限请求体读取器（`readBoundedBody`）。

```ts
// app/js/a7s-privacy.js/route.ts
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function proxyScript(req: NextRequest, method: 'GET' | 'HEAD') {
  const headers = new Headers();
  const inm = req.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = req.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 200, headers: out });
    }
    return new NextResponse(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}

export const GET = (req: NextRequest) => proxyScript(req, 'GET');
export const HEAD = (req: NextRequest) => proxyScript(req, 'HEAD');
```

```ts
// app/api/event/route.ts
// Self-hosted hard prerequisites:
// 1. Isolate the Next.js Node listener from direct public internet access (firewall / 127.0.0.1)
//    and/or enforce A7S_TRUSTED_PROXY_HOP_SECRET between your reverse proxy and Next.js.
// 2. Your controlled reverse proxy must unconditionally strip and overwrite x-trusted-client-ip
//    (single value) and optional pre-encoded ASCII x-trusted-client-{country,region,city}.
//    NEVER fall back to the first entry of X-Forwarded-For.
import { type NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);
const VISIBLE_ASCII_NO_COMMA = /^[\x20-\x2B\x2D-\x7E]+$/;
const BAD_PERCENT_SEQ = /%(?![0-9A-Fa-f]{2})/;

const _textEncoder = new TextEncoder();

function constantTimeEqual(a: string, b: string): boolean {
  const bytesA = _textEncoder.encode(a);
  const bytesB = _textEncoder.encode(b);
  const len = Math.max(bytesA.length, bytesB.length);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < len; i++) {
    diff |= (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
  }
  return diff === 0;
}

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readSingleTrustedIp(req: NextRequest): string | null {
  const name = process.env.A7S_TRUSTED_IP_HEADER || 'x-trusted-client-ip';
  const raw = req.headers.get(name)?.trim();
  if (!raw || raw.includes(',') || /\s/.test(raw)) return null;
  return raw;
}

/** Validates single pre-encoded ASCII value from trusted proxy; never re-encodes. */
function readPreEncodedAsciiHeader(
  req: NextRequest,
  name: string
): string | null | 'invalid' {
  const raw = req.headers.get(name);
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!VISIBLE_ASCII_NO_COMMA.test(trimmed) || BAD_PERCENT_SEQ.test(trimmed)) {
    return 'invalid';
  }
  return trimmed;
}

export async function POST(req: NextRequest) {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return NextResponse.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const hopSecret = process.env.A7S_TRUSTED_PROXY_HOP_SECRET?.trim();
  if (hopSecret) {
    const provided = req.headers.get('x-trusted-proxy-secret') ?? '';
    if (!constantTimeEqual(provided, hopSecret)) {
      return NextResponse.json(
        { error: 'Untrusted direct access' },
        { status: 403 }
      );
    }
  }
  const clientIp = readSingleTrustedIp(req);
  if (!clientIp) {
    return NextResponse.json(
      { error: 'Trusted single client IP unavailable' },
      { status: 400 }
    );
  }

  const headers = new Headers({
    'content-type':
      req.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': req.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  if (process.env.A7S_TRUST_EDGE_GEO === 'true') {
    const country = readPreEncodedAsciiHeader(req, 'x-trusted-client-country');
    const region = readPreEncodedAsciiHeader(req, 'x-trusted-client-region');
    const city = readPreEncodedAsciiHeader(req, 'x-trusted-client-city');
    if (country === 'invalid' || region === 'invalid' || city === 'invalid') {
      return NextResponse.json(
        { error: 'Malformed trusted geo header' },
        { status: 400 }
      );
    }
    if (country) headers.set('x-a7s-country', country);
    if (region) headers.set('x-a7s-region', region);
    if (city) headers.set('x-a7s-city', city);
  }

  const bodyRes = await readBoundedBody(req, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') {
      return new NextResponse(null, { status: 499 });
    }
    return new NextResponse(null, { status: bodyRes.status });
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new NextResponse(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (req.signal.aborted) return new NextResponse(null, { status: 499 });
    return new NextResponse(null, { status: 502 });
  }
}
```

#### Cloudflare Worker

请在 `wrangler.toml` 中保持 `compatibility_date >= "2026-11-17"` 与 `compatibility_flags = ["enable_request_signal"]`，确保客户端断开时立即取消上游请求。通过 `wrangler secret put A7S_PROXY_TOKEN` 注入令牌，并保持 Cloudflare Pseudo IPv4 的 "Overwrite headers" 处于关闭状态。

```toml
# wrangler.toml — Cloudflare Worker first-party proxy for A7s
# Inject your site proxy token via:
#   wrangler secret put A7S_PROXY_TOKEN

name = "a7s-first-party-proxy"
main = "worker.ts"
compatibility_date = "2026-11-17"
compatibility_flags = ["enable_request_signal"]

# Bind routes to your own domain, for example:
# routes = [
#   { pattern = "example.com/js/a7s-privacy.js", zone_name = "example.com" },
#   { pattern = "example.com/api/event", zone_name = "example.com" }
# ]
```

```ts
// worker.ts
// Deploy prerequisites:
// 1. Keep compatibility_date >= "2026-11-17" and compatibility_flags = ["enable_request_signal"]
//    in wrangler.toml so client disconnect cancellation propagates via request.signal.
// 2. Inject secret via: wrangler secret put A7S_PROXY_TOKEN
// 3. Keep Cloudflare Pseudo IPv4 "Overwrite headers" disabled; do not front other Zone Workers.

interface Env {
  A7S_PROXY_TOKEN?: string;
}

const UPSTREAM_ORIGIN = 'https://a7s.ai';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

function readCfString(
  cf: Record<string, unknown> | undefined,
  key: string
): string | null {
  const val = cf?.[key];
  return typeof val === 'string' && val.trim() ? val.trim() : null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/js/a7s-privacy.js') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405 });
      }
      const headers = new Headers();
      const inm = request.headers.get('if-none-match');
      if (inm) headers.set('if-none-match', inm);
      const ims = request.headers.get('if-modified-since');
      if (ims) headers.set('if-modified-since', ims);
      try {
        const res = await fetch(`${UPSTREAM_ORIGIN}/js/a7s-privacy.js`, {
          method: request.method,
          headers,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (res.status !== 200 && res.status !== 304) {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({
          'content-type': 'text/javascript; charset=utf-8',
          'cache-control':
            res.headers.get('cache-control') ??
            'public, max-age=86400, stale-while-revalidate=604800',
          'x-content-type-options': 'nosniff',
        });
        const etag = res.headers.get('etag');
        if (etag) out.set('etag', etag);
        if (res.status === 304 || request.method === 'HEAD') {
          void res.body?.cancel().catch(() => {});
          return new Response(null, { status: res.status, headers: out });
        }
        return new Response(res.body, { status: 200, headers: out });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    if (url.pathname === '/api/event') {
      if (request.method !== 'POST') return new Response(null, { status: 405 });
      const token = env.A7S_PROXY_TOKEN?.trim();
      if (!token) {
        return Response.json(
          { error: 'Proxy token not configured' },
          { status: 500 }
        );
      }
      const clientIp = request.headers.get('cf-connecting-ip')?.trim();
      if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
        return Response.json(
          { error: 'Single CF-Connecting-IP unavailable' },
          { status: 400 }
        );
      }

      const bodyRes = await readBoundedBody(request, {
        maxBytes: 8 * 1024,
        timeoutMs: 10_000,
      });
      if (!bodyRes.ok) {
        if (bodyRes.reason === 'aborted') {
          return new Response(null, { status: 499 });
        }
        return new Response(null, { status: bodyRes.status });
      }

      const headers = new Headers({
        'content-type':
          request.headers.get('content-type') || 'text/plain; charset=utf-8',
        'user-agent': request.headers.get('user-agent') || '',
        'x-a7s-proxy-token': token,
        'x-a7s-client-ip': clientIp,
      });

      const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
      const country = readCfString(cf, 'country');
      const region = readCfString(cf, 'region');
      const city = readCfString(cf, 'city');
      if (country && !country.includes(',')) {
        headers.set('x-a7s-country', country);
      }
      if (region) headers.set('x-a7s-region', encodeURIComponent(region));
      if (city) headers.set('x-a7s-city', encodeURIComponent(city));

      try {
        const upstream = await fetch(`${UPSTREAM_ORIGIN}/api/event`, {
          method: 'POST',
          headers,
          body: bodyRes.bytes as unknown as BodyInit,
          redirect: 'manual',
          signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
        });
        if (!FORWARDED_STATUSES.has(upstream.status)) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: 502 });
        }
        const out = new Headers({ 'cache-control': 'no-store' });
        const retryAfter = upstream.headers.get('retry-after');
        if (retryAfter) out.set('retry-after', retryAfter);
        if (
          upstream.status === 202 ||
          upstream.status === 408 ||
          upstream.status === 413
        ) {
          void upstream.body?.cancel().catch(() => {});
          return new Response(null, { status: upstream.status, headers: out });
        }
        out.set('content-type', 'application/json; charset=utf-8');
        return new Response(await upstream.text(), {
          status: upstream.status,
          headers: out,
        });
      } catch {
        if (request.signal.aborted) return new Response(null, { status: 499 });
        return new Response(null, { status: 502 });
      }
    }

    return fetch(request);
  },
};
```

#### Vercel

请在 `vercel.json` 中保留 `supportsCancellation: true`，并在 Vercel 环境变量中以加密方式配置 `A7S_PROXY_TOKEN`。本模板仅适用于直接面向公网的 Vercel 部署（若前端套了 Cloudflare 橙云代理，请改用上方的 Cloudflare Worker 模板）。仅转发单值 `x-real-ip` 与 `x-vercel-ip-country`，省/市由 A7s 内置 DB-IP City Lite 自动补齐。

```json
{
  "functions": {
    "api/event.ts": {
      "supportsCancellation": true,
      "maxDuration": 15
    },
    "api/js/a7s.ts": {
      "supportsCancellation": true,
      "maxDuration": 10
    }
  },
  "rewrites": [
    {
      "source": "/js/a7s-privacy.js",
      "destination": "/api/js/a7s"
    }
  ]
}
```

```ts
// api/js/a7s.ts (standalone Vercel Web API Function — GET / HEAD)
const UPSTREAM_SCRIPT = 'https://a7s.ai/js/a7s-privacy.js';

async function handleScript(
  request: Request,
  method: 'GET' | 'HEAD'
): Promise<Response> {
  const headers = new Headers();
  const inm = request.headers.get('if-none-match');
  if (inm) headers.set('if-none-match', inm);
  const ims = request.headers.get('if-modified-since');
  if (ims) headers.set('if-modified-since', ims);

  try {
    const upstream = await fetch(UPSTREAM_SCRIPT, {
      method,
      headers,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (upstream.status === 304) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 304 });
    }
    if (upstream.status !== 200) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({
      'content-type': 'text/javascript; charset=utf-8',
      'cache-control':
        upstream.headers.get('cache-control') ??
        'public, max-age=86400, stale-while-revalidate=604800',
      'x-content-type-options': 'nosniff',
    });
    const etag = upstream.headers.get('etag');
    if (etag) out.set('etag', etag);
    if (method === 'HEAD') {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 200, headers: out });
    }
    return new Response(await upstream.arrayBuffer(), {
      status: 200,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}

export const GET = (request: Request) => handleScript(request, 'GET');
export const HEAD = (request: Request) => handleScript(request, 'HEAD');
```

```ts
// api/event.ts (standalone Vercel Web API Function — POST)
// Deploy prerequisites:
// 1. Only for Vercel deployments directly facing the public internet (if behind Cloudflare orange
//    cloud, use the Cloudflare Worker template instead).
// 2. Reads single-value x-real-ip ONLY (NEVER split(',').[0]).
// 3. Forwards x-vercel-ip-country ONLY; A7s built-in DB-IP City Lite fills English region/city.
const UPSTREAM_EVENT = 'https://a7s.ai/api/event';
const FORWARDED_STATUSES = new Set([202, 400, 401, 408, 413, 429, 503]);

type BoundedBodyResult =
  | { ok: true; bytes: Uint8Array }
  | { ok: false; reason: 'too_large'; status: 413 }
  | { ok: false; reason: 'timeout'; status: 408 }
  | { ok: false; reason: 'aborted' }
  | { ok: false; reason: 'read_error'; status: 400 };

async function readBoundedBody(
  request: Request,
  opts: { maxBytes?: number; timeoutMs?: number } = {}
): Promise<BoundedBodyResult> {
  const maxBytes = opts.maxBytes ?? 8 * 1024;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null && rawLen.trim() !== '') {
    const declared = Number(rawLen);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, reason: 'too_large', status: 413 };
    }
  }
  if (request.signal.aborted) return { ok: false, reason: 'aborted' };
  if (!request.body) return { ok: true, bytes: new Uint8Array(0) };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  let settledReason: 'timeout' | 'aborted' | null = null;
  let rejectWait!: (err: Error) => void;
  const waitSignal = new Promise<never>((_, reject) => {
    rejectWait = reject;
  });
  void waitSignal.catch(() => {});

  const onAbort = () => {
    if (!settledReason) settledReason = 'aborted';
    rejectWait(new Error('client_aborted'));
  };
  const timer = setTimeout(() => {
    if (!settledReason) settledReason = 'timeout';
    rejectWait(new Error('body_timeout'));
  }, timeoutMs);
  request.signal.addEventListener('abort', onAbort, { once: true });

  const detachAndCancelNonBlocking = () => {
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    // Fire-and-forget cancellation: NEVER await reader.cancel() before replying.
    try {
      void Promise.resolve(reader.cancel()).catch(() => {});
    } catch {
      // ignore synchronous cancel failure
    }
    try {
      reader.releaseLock();
    } catch {
      // ignore if still locked while async cancel finishes
    }
  };

  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), waitSignal]);
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        detachAndCancelNonBlocking();
        return { ok: false, reason: 'too_large', status: 413 };
      }
      chunks.push(value);
    }
    clearTimeout(timer);
    request.signal.removeEventListener('abort', onAbort);
    try {
      reader.releaseLock();
    } catch {
      // ignore
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return { ok: true, bytes: merged };
  } catch {
    detachAndCancelNonBlocking();
    if (settledReason === 'timeout') {
      return { ok: false, reason: 'timeout', status: 408 };
    }
    if (settledReason === 'aborted' || request.signal.aborted) {
      return { ok: false, reason: 'aborted' };
    }
    return { ok: false, reason: 'read_error', status: 400 };
  }
}

export async function POST(request: Request): Promise<Response> {
  const token = process.env.A7S_PROXY_TOKEN?.trim();
  if (!token) {
    return Response.json(
      { error: 'Proxy token not configured' },
      { status: 500 }
    );
  }
  const clientIp = request.headers.get('x-real-ip')?.trim();
  if (!clientIp || clientIp.includes(',') || /\s/.test(clientIp)) {
    return Response.json(
      { error: 'Single Vercel client IP unavailable' },
      { status: 400 }
    );
  }

  const bodyRes = await readBoundedBody(request, {
    maxBytes: 8 * 1024,
    timeoutMs: 10_000,
  });
  if (!bodyRes.ok) {
    if (bodyRes.reason === 'aborted') return new Response(null, { status: 499 });
    return new Response(null, { status: bodyRes.status });
  }

  const headers = new Headers({
    'content-type':
      request.headers.get('content-type') || 'text/plain; charset=utf-8',
    'user-agent': request.headers.get('user-agent') || '',
    'x-a7s-proxy-token': token,
    'x-a7s-client-ip': clientIp,
  });

  const country = request.headers.get('x-vercel-ip-country')?.trim();
  if (country && !country.includes(',') && !/\s/.test(country)) {
    headers.set('x-a7s-country', country);
  }

  try {
    const upstream = await fetch(UPSTREAM_EVENT, {
      method: 'POST',
      headers,
      body: bodyRes.bytes as unknown as BodyInit,
      redirect: 'manual',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(5_000)]),
    });
    if (!FORWARDED_STATUSES.has(upstream.status)) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: 502 });
    }
    const out = new Headers({ 'cache-control': 'no-store' });
    const retryAfter = upstream.headers.get('retry-after');
    if (retryAfter) out.set('retry-after', retryAfter);
    if (
      upstream.status === 202 ||
      upstream.status === 408 ||
      upstream.status === 413
    ) {
      void upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: upstream.status, headers: out });
    }
    out.set('content-type', 'application/json; charset=utf-8');
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: out,
    });
  } catch {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return new Response(null, { status: 502 });
  }
}
```

## 哪些事件会被保留

只有页面属于这个站点（主域名、子域名或站点设置中配置的**别名域名**）时，事件才会被保留。别人把你的标签复制到无关域名上，发来的数据不会被计入。

装了内容拦截器的浏览器可能会挡住脚本，这些访问就统计不到。[服务端采集](/zh/docs/server-side)和 [Cloudflare 集成](/zh/docs/integrations#cloudflare)不受浏览器拦截器影响，可稳定记录 AI 爬虫与服务端事件。
