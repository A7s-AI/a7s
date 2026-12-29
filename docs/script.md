---
title: The script tag
description: The script tag, privacy controls, custom events and the a7s() function.
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>
```

The second line is the tag: put it inside `<head>` on every page you want counted. With `defer` the browser renders the page first. The first line, a stub, is optional. It keeps the calls to `a7s()` that your code makes before the script has loaded, and the script sends them after its first page view.

**Do not add an `integrity` attribute to this tag.** It makes the browser compare the file with a fixed hash, so after our next update the browser would refuse the script and your data would stop.

[URL privacy](/docs/privacy-options) · Choose a privacy script to filter URLs on the device before collection. One tag replaces your existing tracker. Keep any consent checks and proxy configuration.

**[Traffic quality](/docs/traffic-quality)** · Use `a7s-quality-privacy.js` to compare visits with and without trusted input. Keep the original pageview. Replace the existing tag on your site.

## What it does

- It sends a page view when a page loads, and again when the path changes through the browser's History API, as single-page apps do. A new query string or `#` on the same path is not a new page (unless you opt in with `data-hash-routing`). A page the browser prerenders counts once someone looks at it.
- It keeps one random identifier in the browser's local storage, so that a visitor who comes back is counted once. [Privacy options](/docs/privacy-options) explains it and how to turn it off.
- If an event cannot be delivered, it sends it again and counts it once. [Privacy options](/docs/privacy-options) explains what it keeps meanwhile.
- It defines `a7s()` for your own events, for payments and for the visitor id.
- It sends nothing from `localhost`, `127.0.0.1` and other local addresses, unless the tag has `data-debug`.

Events can carry a page URL, a referrer, window width, automation signals and a visitor ID. See the filtering rules and examples under [URL privacy](/docs/privacy-options).

## Attributes

| Attribute | Meaning |
| --- | --- |
| `data-site` | The site key. Required. |
| `data-url-privacy` | Privacy scripts only. `standard` keeps approved campaign fields. `strict` removes all query parameters and the referrer. |
| `data-utm-allowlist` | Comma-separated subset of five UTM names. An empty value removes all UTM fields. Ad click markers remain in standard mode. |
| `data-referrer` | `origin` (standard default) or `none`. Strict mode always omits the referrer. |
| `data-mask-paths` | Mask route segments with patterns such as `/orders/:id,/users/:name`. |
| `data-before-send` | Name of a synchronous function on `window`, e.g. `filterA7s`. Return `null` to skip an event. |
| `referrerpolicy` | Use `no-referrer` on the script tag, including with a first-party proxy. |
| `data-cookieless` | Keep nothing in the browser. Use it together with the site's Cookieless setting; see [Privacy options](/docs/privacy-options). |
| `data-debug` | Also send from `localhost`, and log each event in the browser's console. |
| `data-api` | Send events to this address instead, for a proxy on your own domain. See below. |
| `data-outbound-links` | Automatically record clicks on external `http(s)` links as `outbound` with `{ url }`. |
| `data-file-downloads` | Automatically record clicks on common downloadable file links (PDF, ZIP, CSV, DMG, etc.) as `file_download` with `{ url }`. |
| `data-scroll-depth` | Send one visibility-gated `engagement` event (`{ scroll_depth, engagement_time_ms }`) when the visitor leaves or navigates. Excluded from bounce calculations. |
| `data-hash-routing` | Count `#` hash navigation changes as page views (for hash-based SPAs). |
| `data-form-submissions` | Automatically record native `<form>` submissions as `form_submit` with `{ form }` (using `data-a7s-form`, `id`, `name`, or path). |

You can also track clicks directly in HTML without writing JavaScript using `data-a7s-event="signup"` (with optional `data-a7s-prop-<key>="value"` attributes) — or existing `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` classes, where `+` becomes a space.

## The a7s() function

```js
a7s('signup');                                                          // a custom event
a7s('signup', { plan: 'pro' });                                         // with properties
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // a payment
a7s('visitor');                                                         // this browser's visitor id
a7s('visitor', (id) => {});                                             // runs only if the script loads
```

[Custom events](/docs/custom-events) and [Revenue](/docs/revenue) describe these calls.

Without the stub, `a7s` exists only once the script has run. Call it as `window.a7s?.()` after the page's `load` event then, so that nothing fails when a content blocker has stopped the script:

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

In TypeScript, declare it once, for example in `a7s.d.ts`:

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null | undefined;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## Why did my data suddenly stop?

Open your site and look at the browser's console. If it says the A7s script was blocked because of its `integrity` attribute, the tag carries a hash of an older version of the script. Coding agents sometimes add one.

1. Find the A7s tag, in your HTML or in the code that inserts it.
2. Delete only the `integrity="…"` part. Leave everything else as it is.
3. Deploy again. New visits arrive right away.

Visits from the time in between were never sent and cannot be recovered.

If the console shows no such message, check that the tag is still on the page. A redesign or a new template often drops it.

## Your own visits

To keep your own visits out of the numbers, open your site, then the browser's console, and run:

```js
localStorage.setItem('a7s_ignore', 'true');
```

From then on that browser sends nothing for the site. Remove the item to be counted again.

A7s does not have a site-level setting to exclude IP addresses or logged-in users. To leave out your team or logged-in users across devices:

- **WordPress:** use the tested snippet in the [WordPress guide](/docs/wordpress) to omit the tag for logged-in users, previews and feeds.
- **Other server-rendered frameworks** (such as Rails, Django, Laravel or Next.js SSR): skip rendering the A7s `<script>` tag in your layout when the current request is authenticated.
- **Client-side filtering:** use `data-before-send` in [Privacy options](/docs/privacy-options) to return `null` for excluded visits (define the function on every page).

See [Comparing with other tools](/docs/comparing-numbers) for full exclusion details and how to verify your setup.

## A proxy on your own domain

For most sites there is an easier way that needs one DNS record and no server: [Load A7s from your own domain](/docs/own-domain). Run a proxy when you cannot add DNS records or when requests must stay on the same host name.

Some content blockers stop requests sent directly to third-party analytics domains. To serve both the script and the event endpoint from your own origin, point the tag at your proxy paths:

```html
<script defer data-site="SITE_KEY" data-api="/api/event" data-url-privacy="standard" referrerpolicy="no-referrer" src="/js/a7s-privacy.js"></script>
```

### Trusted First-Party Proxy (recommended)

Generate a per-site proxy token in **Site Settings → First-Party Proxy** (`#proxy-token`). The plaintext token (`a7s_px_...`) is displayed **once** when created or rotated. Store it only in server-side environment variables or a restricted secret file — never expose it in browser code.

Your proxy forwards `POST /api/event` to `https://a7s.ai/api/event` with the raw body unchanged, the visitor's `User-Agent` header, and the headers below:

| Header | Requirement | Description |
| --- | --- | --- |
| `X-A7s-Proxy-Token` | Required (single value) | Your site's server-side proxy token (`a7s_px_...`). |
| `X-A7s-Client-IP` | Required with valid token (single value) | The real visitor's public unicast IP address. Missing, multi-value, or private/reserved IPs return `400 Bad Request` instead of falling back to the proxy's own IP. |
| `X-A7s-Country` | Optional (single value) | ISO 3166-1 alpha-2 country code (for example `US`, `DE`, `JP`). |
| `X-A7s-Region`, `X-A7s-City` | Optional (single value) | Region and city from your trusted edge. Must be visible ASCII or single UTF-8 percent-encoded with no raw commas. |

- **Accurate local geolocation without third-party IP lookups:** When your proxy sends valid explicit geo headers, A7s uses them first. When geo headers are omitted — or when only `X-A7s-Country` is supplied and region/city need to be filled within the same country — A7s resolves country, region, and city from `X-A7s-Client-IP` using its built-in server-side **DB-IP City Lite** database (CC BY 4.0, [db-ip.com](https://db-ip.com)). A7s never sends visitor IP addresses to external third-party geolocation APIs.
- **Rotation, revocation, and scope:** Rotating or revoking a proxy token takes effect within **at most 60 seconds**. Enabling Trusted First-Party Proxy applies only to **new events** collected afterward and does not rewrite historical data.
- **Backward compatibility for tokenless proxies:** Existing proxies that forward `POST /api/event` without `X-A7s-Proxy-Token` continue to work, but A7s only sees the proxy's own IP address (per-address rate limits are shared across all visitors, visitor geolocation cannot be resolved per visitor, and cookieless mode merges visitors who share the same `User-Agent`). See [Privacy options](/docs/privacy-options) for full data boundaries.

### Production proxy templates

Use one of the production-ready templates below. None of them embed plaintext tokens in code; always supply your token via a restricted secret file or server-side secret.

#### Nginx

Choose **exactly one** IP source in the configuration — Option A (`$remote_addr` for direct internet-facing Nginx) or Option B (`$http_cf_connecting_ip` + `$http_cf_ipcountry` when behind your own Cloudflare Zone with Zone/Hostname-scoped Authenticated Origin Pulls or Cloudflare Tunnel, never global shared AOP). Never emit `X-A7s-Client-IP` twice. Upstream 3xx redirects are intentionally converted to `502` to prevent redirect-based token leakage.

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

Requires `export const runtime = 'nodejs'`. For self-hosted deployments, isolate the Next.js Node listener from direct public internet traffic (for example `127.0.0.1` behind your reverse proxy) and/or enforce `A7S_TRUSTED_PROXY_HOP_SECRET`. Your outer reverse proxy must strip and overwrite `x-trusted-client-ip` as a single value; never fall back to the first entry of `X-Forwarded-For`. Uses a non-blocking bounded 8 KB body reader (`readBoundedBody`).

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

Keep `compatibility_date >= "2026-11-17"` and `compatibility_flags = ["enable_request_signal"]` in `wrangler.toml` so client disconnects cancel upstream requests cleanly. Inject the token with `wrangler secret put A7S_PROXY_TOKEN` and keep Cloudflare Pseudo IPv4 "Overwrite headers" disabled.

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

Keep `supportsCancellation: true` in `vercel.json` and configure `A7S_PROXY_TOKEN` as an encrypted Vercel environment variable. Use this template only when Vercel faces the public internet directly (if fronted by Cloudflare orange cloud, use the Cloudflare Worker template instead). Forwards single-value `x-real-ip` and `x-vercel-ip-country`; A7s fills region and city from DB-IP City Lite.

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

## Which events are kept

An event is kept only when the page belongs to the site: its primary domain, one of its subdomains, or any configured **Alias domain** (set in Site Settings → General). Copies of your tag on unrelated domains count nothing.

Browsers with content blockers may stop the script, and those visits are not counted. [Server-side collection](/docs/server-side) and the [Cloudflare integration](/docs/integrations#cloudflare) are not affected by blockers, and capture automated AI crawlers and verified server events cleanly.
